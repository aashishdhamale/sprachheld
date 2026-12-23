#!/usr/bin/env node
/**
 * The app itself, not just its content: every route is really rendered, for a
 * learner who has not started and for ones who said they start at A2 or B1.
 * Plus the state rules that only show up when store, planner and pages meet —
 * the start level is honoured, a "due" badge never promises more than the
 * review contains, and chats send the API a history it accepts.
 *
 *   node scripts/check-app.mjs
 */

import { createServer } from 'vite'
import { createElement as h } from 'react'
import { renderToReadableStream } from 'react-dom/server.edge'

let failed = 0
let passed = 0
const ok = (label, cond, detail = '') => {
  if (cond) passed++
  else {
    failed++
    console.log(`  ✗ ${label}${detail ? `\n      ${detail}` : ''}`)
  }
}

/* ── Just enough browser ── */
const store = new Map()
globalThis.localStorage = {
  getItem: (k) => store.get(k) ?? null,
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
}
globalThis.window = { location: { hash: '#/' }, addEventListener() {}, removeEventListener() {} }

const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  appType: 'custom',
  logLevel: 'error',
  optimizeDeps: { noDiscovery: true },
})
const load = (p) => vite.ssrLoadModule(p)

const [planner, adaptive, srs, ai, content, exams, progress, sync, app, router, merge] = await Promise.all(
  ['/src/engine/planner.js', '/src/engine/adaptive.js', '/src/engine/srs.js', '/src/engine/ai.js', '/src/content/index.js',
    '/src/content/exams.js', '/src/store/progress.jsx', '/src/store/sync.jsx', '/src/App.jsx', '/src/lib/router.js', '/src/engine/merge.js'].map(load),
)

/* ── Start level ── */
const { lessonsByLevel, lessonPath } = content
for (const [start, first] of [['A1', 'a1.l01'], ['A2', 'a2.l11'], ['B1', 'b1.l19']]) {
  ok(`start ${start}: first lesson`, planner.nextLesson({}, start)?.id === first, planner.nextLesson({}, start)?.id)
  ok(`start ${start}: level`, adaptive.currentLevel(lessonsByLevel, {}, start) === start)
  ok(`start ${start}: unlocked`, adaptive.levelUnlocked(start, lessonsByLevel, {}, start))
  const plan = planner.dailyPlan({ profile: { level: start }, lessons: {}, srs: {} })
  ok(`start ${start}: today's plan leads with it`, plan.items.find((i) => i.key === 'lesson')?.href === `#/lesson/${first}`)
  ok(`start ${start}: overview level`, planner.overview({ profile: { level: start }, lessons: {}, srs: {} }).level === start)
}
ok('start A1 keeps B1 locked', !adaptive.levelUnlocked('B1', lessonsByLevel, {}, 'A1'))
ok('no start level behaves like A1', planner.nextLesson({})?.id === 'a1.l01')
const allDone = Object.fromEntries(lessonPath.map((l) => [l.id, { status: 'done' }]))
ok('everything done → no next lesson', planner.nextLesson(allDone, 'A2') === null)

/* ── Due badges ── */
const word = content.nouns[0].id
const exercise = content.allExercises[0].id
const cards = { [`x:art.${word}`]: srs.newCard(), [`v:${word}`]: srs.newCard(), [`x:${exercise}`]: srs.newCard(), 'x:no.longer.there': srs.newCard() }
ok('badge equals what the review holds', planner.dueReview({ srs: cards }).length === 2 && planner.buildReview({ srs: cards }).total === 2)
const crowd = Object.fromEntries(Array.from({ length: 40 }, (_, i) => [`x:gone.${i}`, { ...srs.newCard(), due: 0 }]))
ok('stale cards cannot crowd out real ones', planner.buildReview({ srs: { ...crowd, ...cards } }, { limit: 5 }).total === 2)
ok('ghost cards are swept', Object.keys(srs.dropGhostCards(cards)).length === 3)
const merged = merge.mergeStates({ srs: {} }, { srs: cards })
ok('sync does not bring ghost cards back', !Object.keys(merged.srs).some(srs.isGhostCard))
ok('…and still settles', merge.syncFingerprint(merge.mergeStates(merged, { srs: cards })) === merge.syncFingerprint(merged))

/* ── Word packs ── */
const { packs } = content
ok('every pack has words', packs.length === 24 && packs.every((p) => p.words.length >= 9), packs.map((p) => `${p.id} ${p.words.length}`).join(' '))
const fresh = (level, extra = {}) => ({ profile: { level }, lessons: {}, srs: {}, vocab: {}, ...extra })
for (const level of ['A1', 'A2', 'B1']) {
  const s = planner.suggestWords(fresh(level))
  ok(`${level} learner gets eight ${level} words`, s?.words.length === 8 && s.words.every((w) => w.level === level))
  ok(`${level}: the plan offers them`, planner.dailyPlan(fresh(level)).items.some((i) => i.key === 'words'))
}
for (const p of packs) ok(`${p.id}: an A1 learner is never stuck`, planner.newWords(fresh('A1'), p, 8, true).length === 8 || p.words.length < 8 || p.words.length === planner.newWords(fresh('A1'), p, 999, true).length)
ok('harder words come after one’s own level', planner.newWords(fresh('A1'), packs.find((p) => p.id === 'verbs'), 999, true).at(-1).level === 'B1')
const verbs = packs.find((p) => p.id === 'verbs')
const met = (words) => Object.fromEntries(words.map((w) => [`v:${w.id}`, srs.newCard()]))
ok('nothing above the learner’s level', planner.newWords(fresh('A1'), verbs, 999).every((w) => w.level === 'A1'))
ok('known words are not new', !planner.newWords(fresh('A1', { vocab: { [verbs.words[0].id]: { known: true } } }), verbs).includes(verbs.words[0]))
ok('after today’s words the plan stops asking', !planner.dailyPlan(fresh('A1', { srs: met(verbs.words.slice(0, 8)) })).items.some((i) => i.key === 'words'))
const yesterday = Object.fromEntries(Object.entries(met(verbs.words.slice(0, 8))).map(([k, c]) => [k, { ...c, seen: c.seen - 1 }]))
ok('tomorrow it continues the same pack', planner.suggestWords(fresh('A1', { srs: yesterday })).words[0] === verbs.words[8])
{
  const c = srs.schedule(undefined, 0)
  const sum = srs.summarize({ 'v:x': c })
  ok('a word answered wrong counts as started', sum.neu === 0 && sum.learning === 1)
}
ok('all words met → no suggestion', planner.suggestWords(fresh('A1', { srs: met(packs.flatMap((p) => p.words)) })) === null)
for (const p of packs) {
  const bad = p.words.filter((w) => {
    const o = planner.quizOptions(w, p.words)
    return o.length !== 4 || new Set(o.map((x) => x.id)).size !== 4 || !o.includes(w)
  })
  ok(`${p.id}: every word makes a four-way question`, !bad.length, bad.map((w) => w.de).join(', '))
}

/* ── What the AI tutor is sent ── */
const api = ai.toApiMessages([
  { role: 'bot', de: 'Hallo!' },
  { role: 'me', de: 'Ich bin aus Indien komme.' },
  { role: 'correction', issues: [{}] },
  { role: 'bot', de: 'Schön!' },
  { role: 'me', de: 'Danke.' },
])
ok('every message has text', api.every((m) => typeof m.content === 'string' && m.content))
ok('history opens and closes with the learner', api[0].role === 'user' && api.at(-1).role === 'user')
ok('corrections are not sent', api.length === 5, JSON.stringify(api))
ok('a retired model falls back to the default', ai.modelOf({ aiModel: 'claude-gone' }) === ai.DEFAULT_MODEL)

/* ── Every route renders ── */
const fill = { ':levelId': 'b1', ':id': null, ':tag': 'dativ', ':skill': 'grammar' }
const idFor = {
  lesson: lessonPath.map((l) => l.id),
  chat: content.conversations.map((c) => c.id),
  readingOne: content.readings.map((r) => r.id),
  grammarOne: content.grammar.map((g) => g.id),
}
const urls = []
for (const r of router.ROUTES) {
  if (r.name === 'examRun') {
    for (const e of exams.exams) {
      urls.push(`/exam/${e.id}?mode=exam`)
      for (const s of Object.keys(e.sections)) urls.push(`/exam/${e.id}?mode=practice&section=${s}`)
    }
  } else if (r.pattern.includes(':id')) for (const id of idFor[r.name]) urls.push(r.pattern.replace(':id', id))
  else urls.push(r.pattern.replace(/:\w+/g, (m) => fill[m]))
}
urls.push(...packs.map((p) => `/vocab?pack=${p.id}`))

async function render(url, profile, extra = {}) {
  store.set('sprachheld.v1', JSON.stringify({ profile: { name: 'Alex', onboarded: true, ...profile }, ...extra }))
  window.location.hash = '#' + url
  let error = null
  const tree = h(progress.ProgressProvider, null, h(sync.SyncProvider, null, h(app.default)))
  try {
    const stream = await renderToReadableStream(tree, { onError: (e) => { error ??= e } })
    await stream.allReady
    const html = await new Response(stream).text()
    return { html, error }
  } catch (e) {
    return { html: '', error: error || e }
  }
}

// Every link on every page must lead somewhere: link → first page it was seen on.
const links = new Map()
const NO_PAGE = 'There is no page at'
const collect = (url, html) => {
  for (const [, raw] of html.matchAll(/href="#([^"]*)"/g)) {
    const to = raw.replace(/&amp;/g, '&')
    if (!links.has(to)) links.set(to, url)
  }
}
for (const url of urls) {
  const { html, error } = await render(url, { level: 'A1' })
  ok(`renders ${url}`, !error && html.length > 200 && !html.includes(NO_PAGE), error?.message || 'page not found')
  collect(url, html)
}
for (const p of packs) {
  const { html } = await render(`/vocab?pack=${p.id}`, { level: 'B1' })
  ok(`pack ${p.id} opens a session`, html.includes('Show answer'))
}
ok('an unknown address says so', (await render('/nowhere', { level: 'A1' })).html.includes(NO_PAGE))
const texts = { A2: 'Travel and booking', B1: 'Meetings and workplace talk' }
for (const level of ['A2', 'B1']) {
  for (const url of ['/', '/learn', '/practice', '/exam', '/review', '/settings', '/progress']) {
    const { html, error } = await render(url, { level }, { srs: cards })
    ok(`renders ${url} for a ${level} start`, !error, error?.message)
    collect(url, html)
    if (url === '/' || url === '/learn') ok(`${url} offers the first ${level} lesson`, html.includes(texts[level]))
  }
}
{
  const { html, error } = await render('/', { onboarded: false })
  ok('onboarding renders', !error && html.includes('Sprachheld'), error?.message)
}

for (const [to, from] of links) ok(`link ${to}`, router.parse(to).name !== 'notfound', `dead link on ${from}`)
ok('links were found', links.size > 100, String(links.size))

await vite.close()
console.log()
if (failed) {
  console.log(`  ✗ ${failed} app check(s) failed, ${passed} passed`)
  process.exit(1)
}
console.log(`  ✓ all ${passed} app checks passed · ${urls.length} routes rendered · ${links.size} links followed`)
process.exit(0)
