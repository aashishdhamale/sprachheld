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
urls.push('/nowhere')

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

for (const url of urls) {
  const { html, error } = await render(url, { level: 'A1' })
  ok(`renders ${url}`, !error && html.length > 200, error?.message)
}
const texts = { A2: 'Travel and booking', B1: 'Meetings and workplace talk' }
for (const level of ['A2', 'B1']) {
  for (const url of ['/', '/learn', '/practice', '/exam', '/review', '/settings', '/progress']) {
    const { html, error } = await render(url, { level }, { srs: cards })
    ok(`renders ${url} for a ${level} start`, !error, error?.message)
    if (url === '/' || url === '/learn') ok(`${url} offers the first ${level} lesson`, html.includes(texts[level]))
  }
}
{
  const { html, error } = await render('/', { onboarded: false })
  ok('onboarding renders', !error && html.includes('Sprachheld'), error?.message)
}

await vite.close()
console.log()
if (failed) {
  console.log(`  ✗ ${failed} app check(s) failed, ${passed} passed`)
  process.exit(1)
}
console.log(`  ✓ all ${passed} app checks passed · ${urls.length} routes rendered`)
process.exit(0)
