/**
 * "What should I do today?" — the single question the dashboard must answer.
 *
 * The planner turns the learner's state into an ordered list of activities that
 * fits their daily goal, always ending with review of what they got wrong.
 */

import {
  lessonPath,
  lessonsByLevel,
  conversationsByLevel,
  vocabById,
  allExercises,
  exerciseById,
  packs,
  exercisesByTag,
  exercisesBySkill,
} from '../content/index.js'
import { reviewQueue, dueCards, parseCardId, cardId } from './srs.js'
import { weakTags, weakSkills, currentLevel, levelProgress } from './adaptive.js'
import { dayNumber, todayKey } from '../lib/storage.js'
import { shuffle } from '../lib/text.js'

/**
 * The next lesson the learner has not finished.
 *
 * Strictly the earliest unfinished lesson in path order. Deliberately *not*
 * "the most recently opened one": peeking at a later lesson marks it started,
 * and the dashboard should still send you back to where the path actually is
 * rather than skipping everything in between.
 *
 * Someone who starts at A2 or B1 is not sent through the levels below it.
 */
export function nextLesson(lessonState, startLevel = 'A1') {
  const from = Math.max(0, lessonPath.findIndex((l) => l.level === startLevel))
  return lessonPath.slice(from).find((l) => lessonState?.[l.id]?.status !== 'done') || null
}

export function lastCompletedLesson(lessonState) {
  let best = null
  let bestAt = 0
  for (const l of lessonPath) {
    const st = lessonState?.[l.id]
    if (st?.status === 'done' && (st.completedAt || 0) > bestAt) {
      best = l
      bestAt = st.completedAt || 0
    }
  }
  return best
}

/**
 * Today's plan.
 * @returns {{items: Array, totalMin: number, doneCount: number}}
 */
export function dailyPlan(state) {
  const today = dayNumber()
  const items = []
  const lesson = nextLesson(state.lessons, state.profile?.level)
  const level = currentLevel(lessonsByLevel, state.lessons, state.profile?.level)
  const due = dueReview(state, today).length
  const doneToday = state.days?.[todayKey()] || { xp: 0, minutes: 0, answers: 0 }

  // 1. Review first — spaced repetition works best before new material.
  if (due > 0) {
    items.push({
      key: 'review',
      icon: '🔄',
      title: `Review ${due} item${due === 1 ? '' : 's'}`,
      sub: 'Words and mistakes that are due today',
      minutes: Math.min(8, Math.max(2, Math.round(due * 0.35))),
      href: '#/review',
      tone: 'warn',
    })
  }

  // 2. The lesson itself.
  if (lesson) {
    const st = state.lessons?.[lesson.id]
    items.push({
      key: 'lesson',
      icon: lesson.icon || '📘',
      title: st?.status === 'started' ? `Continue: ${lesson.title}` : lesson.title,
      sub: `${lesson.level} · Lesson ${lesson.order} · ${lesson.summary}`,
      minutes: lesson.minutes || 15,
      href: `#/lesson/${lesson.id}`,
      tone: 'accent',
      primary: true,
    })
  }

  // 3. A handful of new words from a topic pack, until today's are done.
  const words = suggestWords(state)
  if (words && newWordsToday(state, today) < NEW_WORDS) {
    items.push({
      key: 'words',
      icon: words.pack.icon,
      title: `${words.words.length} new word${words.words.length === 1 ? '' : 's'}: ${words.pack.title}`,
      sub: words.words.slice(0, 4).map((w) => w.de).join(', ') + (words.words.length > 4 ? ' …' : ''),
      minutes: 4,
      href: `#/vocab?pack=${words.pack.id}`,
      tone: 'accent',
    })
  }

  // 4. Targeted practice on the weakest area.
  const weakT = weakTags(state.tagStats, { limit: 1 })[0]
  const weakS = weakSkills(state.skills, { limit: 1 })[0]
  if (weakT && exercisesByTag(weakT.tag).length >= 4) {
    items.push({
      key: 'weak',
      icon: '🎯',
      title: `Fix your weak spot: ${weakT.label}`,
      sub: `${Math.round(weakT.acc * 100)}% correct so far — 6 targeted questions`,
      minutes: 4,
      href: `#/drill/tag/${weakT.tag}`,
      tone: 'bad',
    })
  } else if (weakS && exercisesBySkill(weakS.skill).length >= 4) {
    items.push({
      key: 'weak',
      icon: '🎯',
      title: `Fix your weak spot: ${weakS.label}`,
      sub: `${Math.round(weakS.acc * 100)}% correct so far`,
      minutes: 4,
      href: `#/drill/skill/${weakS.skill}`,
      tone: 'bad',
    })
  }

  // 5. A conversation — the point of the whole app.
  const convo = pickConversation(state, level)
  if (convo) {
    items.push({
      key: 'conversation',
      icon: '🗣',
      title: `Speak: ${convo.title}`,
      sub: convo.setting,
      minutes: 5,
      href: `#/chat/${convo.id}`,
      tone: 'ok',
    })
  }

  // 6. Article trainer — the eternal German problem.
  items.push({
    key: 'articles',
    icon: '🎲',
    title: 'Article trainer',
    sub: 'der, die or das — 10 quick rounds',
    minutes: 3,
    href: '#/articles',
    tone: 'accent',
  })

  const totalMin = items.reduce((n, i) => n + i.minutes, 0)
  return { items, totalMin, doneToday, level, due }
}

/* ── New words from the topic packs ──────────────────────────────────────── */

export const NEW_WORDS = 8

const isNewWord = (state, w) => !state.srs?.[cardId.vocab(w.id)] && !state.vocab?.[w.id]?.known

/**
 * The next new words of one pack. Levels the learner has worked through since
 * they started come first, in order; anything below their start level comes
 * last, because they said they know it; nothing above their level unless they
 * ask for it (`ahead`).
 */
export function newWords(state, pack, limit = NEW_WORDS, ahead = false) {
  const all = ['A1', 'A2', 'B1']
  const start = Math.max(0, all.indexOf(state.profile?.level))
  const now = all.indexOf(currentLevel(lessonsByLevel, state.lessons, state.profile?.level))
  const order = [...all.slice(start, now + 1), ...all.slice(0, start).reverse(), ...(ahead ? all.slice(now + 1) : [])]
  return pack.words
    .filter((w) => order.includes(w.level) && isNewWord(state, w))
    .sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level))
    .slice(0, limit)
}

/** The word and three others from its pack that cannot also be right. */
export function quizOptions(word, pool) {
  // Two words can share a translation (Laden / Geschäft: "shop") — never offer both.
  const senses = (w) => w.en.toLowerCase().split(/[,;]\s*/)
  const mine = senses(word)
  const others = pool.filter((w) => w.id !== word.id && !senses(w).some((s) => mine.includes(s)))
  const near = shuffle(others.filter((w) => w.level === word.level))
  const far = shuffle(others.filter((w) => w.level !== word.level))
  return shuffle([word, ...[...near, ...far].slice(0, 3)])
}

/** The pack to continue: one already begun, otherwise the first with new words. */
export function suggestWords(state) {
  const open = packs.map((pack) => ({ pack, words: newWords(state, pack) })).filter((p) => p.words.length)
  if (!open.length) return null
  // Same level before a half-finished pack: finishing A1 food matters less than A2 verbs.
  const level = open[0].words[0].level
  const same = open.filter((p) => p.words[0].level === level)
  return same.find((p) => p.pack.words.some((w) => w.level === level && !isNewWord(state, w))) || same[0]
}

/**
 * How many pack words were met today. One that slipped back to the start counts
 * as well: on a day with many of those, fewer new words is right.
 */
export function newWordsToday(state, today = dayNumber()) {
  let n = 0
  for (const p of packs)
    for (const w of p.words) {
      const c = state.srs?.[cardId.vocab(w.id)]
      if (c && c.seen === today && c.reps <= 1) n++
    }
  return n
}

/** A scenario the learner has not done recently, at or just below their level. */
export function pickConversation(state, level) {
  const order = ['A1', 'A2', 'B1']
  const i = order.indexOf(level)
  const pool = [...(conversationsByLevel[level] || []), ...(conversationsByLevel[order[i - 1]] || [])]
  if (!pool.length) return null
  const unseen = pool.filter((c) => !state.scenariosDone?.[c.id])
  if (unseen.length) return unseen[0]
  return pool.reduce((oldest, c) => {
    const a = state.scenariosDone?.[c.id]?.at || 0
    const b = state.scenariosDone?.[oldest.id]?.at || 0
    return a < b ? c : oldest
  }, pool[0])
}

/* ── Review session assembly ─────────────────────────────────────────────── */

/**
 * Build today's review: due vocabulary cards + exercises the learner got wrong.
 * @returns {{vocab: Array, exercises: Array, total: number}}
 */
export function buildReview(state, { limit = 20 } = {}) {
  const today = dayNumber()
  const q = reviewQueue(state.srs, { limit: Infinity, today }).filter(isReviewable).slice(0, limit)
  const vocab = []
  const exercises = []
  for (const cid of q) {
    const { kind, id } = parseCardId(cid)
    if (kind === 'v') vocab.push(vocabById.get(id))
    else exercises.push(exerciseById.get(id))
  }
  return { vocab, exercises, total: vocab.length + exercises.length }
}

/** Does this card still point at something the review screen can show? */
export function isReviewable(cid) {
  const { kind, id } = parseCardId(cid)
  if (kind === 'v') return vocabById.has(id)
  if (kind === 'x') return exerciseById.has(id)
  return false
}

/**
 * The cards a review session would really contain. Every "n due" badge counts
 * these, so it can never promise items that the review then does not have.
 */
export function dueReview(state, today = dayNumber()) {
  return dueCards(state.srs, today).filter((d) => isReviewable(d.cid))
}

/**
 * Filler exercises for a lesson's "review" step: the learner's own past
 * mistakes first, then anything from earlier lessons.
 */
export function reviewExercisesFor(state, lesson, count = 3) {
  const out = []
  const seen = new Set()
  const idx = lessonPath.findIndex((l) => l.id === lesson.id)

  // 1. Their own recent mistakes.
  for (const m of state.mistakes || []) {
    if (out.length >= count) break
    if (!m.exId || seen.has(m.exId)) continue
    const ex = allExercises.find((e) => e.id === m.exId)
    if (!ex || ex.ownerId === lesson.id) continue
    seen.add(m.exId)
    out.push(ex)
  }

  // 2. Exercises from earlier lessons.
  if (out.length < count && idx > 0) {
    const earlier = lessonPath.slice(Math.max(0, idx - 4), idx).map((l) => l.id)
    const pool = allExercises.filter((e) => earlier.includes(e.ownerId) && !seen.has(e.id))
    for (const ex of pool) {
      if (out.length >= count) break
      seen.add(ex.id)
      out.push(ex)
    }
  }

  // 3. Anything at the same level, as a last resort.
  if (out.length < count) {
    const pool = allExercises.filter((e) => e.level === lesson.level && !seen.has(e.id) && e.ownerId !== lesson.id)
    for (const ex of pool) {
      if (out.length >= count) break
      seen.add(ex.id)
      out.push(ex)
    }
  }
  return out.slice(0, count)
}

/* ── Streak & goal ───────────────────────────────────────────────────────── */

export function goalProgress(state) {
  const t = state.days?.[todayKey()] || { minutes: 0, xp: 0, answers: 0 }
  const goal = state.profile?.dailyGoalMin || 15
  // Minutes are only recorded on completion, so count answers too.
  const effective = Math.max(t.minutes, Math.round(t.answers * 0.25))
  return {
    minutes: effective,
    goal,
    pct: Math.min(1, effective / goal),
    met: effective >= goal,
    xp: t.xp,
    answers: t.answers,
  }
}

/** The one-line recommendation shown under the greeting. */
export function recommendation(state) {
  const plan = dailyPlan(state)
  const g = goalProgress(state)
  if (g.met) return { text: 'Daily goal reached — anything else today is a bonus. 🎉', tone: 'ok' }
  const first = plan.items.find((i) => i.primary) || plan.items[0]
  if (!first) return { text: 'Start with Lesson 1 — Greetings and introductions.', tone: 'accent' }
  return { text: first.title, href: first.href, tone: first.tone }
}

/* ── Overall progress figures for the dashboard ──────────────────────────── */

export function overview(state) {
  const levels = ['A1', 'A2', 'B1'].map((lv) => ({
    level: lv,
    pct: levelProgress(lessonsByLevel[lv] || [], state.lessons),
    total: (lessonsByLevel[lv] || []).length,
    done: (lessonsByLevel[lv] || []).filter((l) => state.lessons?.[l.id]?.status === 'done').length,
  }))
  const lessonsDone = levels.reduce((n, l) => n + l.done, 0)
  const lessonsTotal = levels.reduce((n, l) => n + l.total, 0)
  return { levels, lessonsDone, lessonsTotal, level: currentLevel(lessonsByLevel, state.lessons, state.profile?.level) }
}
