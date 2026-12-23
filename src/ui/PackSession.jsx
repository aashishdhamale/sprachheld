/**
 * Learn a few new words from a topic pack: meet each one on a flashcard, then
 * a quick check that asks for the German. Words answered wrong come round again
 * until they are right. Everything lands in the normal spaced repetition.
 */

import { useMemo, useRef, useState } from 'react'
import { useProgress } from '../store/progress.jsx'
import { href } from '../lib/router.js'
import { GRADE, cardId, strength } from '../engine/srs.js'
import { newWords, quizOptions, NEW_WORDS } from '../engine/planner.js'
import { Flashcard, withArticle } from './VocabCard.jsx'
import { Bar, Speak } from './primitives.jsx'

/** New words first; once a pack has none left, its shakiest ones. */
function pickWords(state, pack, ahead) {
  const fresh = newWords(state, pack, NEW_WORDS, ahead)
  if (fresh.length) return fresh
  return pack.words
    .filter((w) => state.srs[cardId.vocab(w.id)])
    .sort((a, b) => strength(state.srs[cardId.vocab(a.id)]) - strength(state.srs[cardId.vocab(b.id)]))
    .slice(0, NEW_WORDS)
}

export default function PackSession({ pack }) {
  const { state, dispatch } = useProgress()
  const [round, setRound] = useState(0)
  const [ahead, setAhead] = useState(false)
  // Fixed for the round: grading a word must not reshuffle the session.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const words = useMemo(() => pickWords(state, pack, ahead), [pack, round])
  const [i, setI] = useState(0)
  const [queue, setQueue] = useState(null)
  const [first, setFirst] = useState({})
  const startedAt = useRef(Date.now())

  const total = words.length
  const start = (withHarder) => {
    startedAt.current = Date.now()
    setAhead(withHarder)
    setRound(round + 1)
    setI(0)
    setQueue(null)
    setFirst({})
  }
  // Words above the learner's level are offered, never pushed.
  const harder = newWords(state, pack, NEW_WORDS, true)
  const harderButton = harder.length > 0 && (
    <button className="btn btn-lg" onClick={() => start(true)}>
      {harder.length} harder word{harder.length === 1 ? '' : 's'} ({harder[0].level}) →
    </button>
  )
  const back = (
    <a className="btn btn-ghost btn-sm" href={href('/vocab')}>
      ✕ Exit
    </a>
  )

  if (!total) {
    return (
      <div className="celebrate stack">
        <div className="celebrate-emoji">{pack.icon}</div>
        <h2>{pack.title}</h2>
        <p className="muted">
          {harder.length
            ? 'These words belong to a level you have not reached yet. You can still learn them now.'
            : 'You marked every word here as known.'}
        </p>
        {harderButton}
        <a className="btn btn-primary btn-lg" href={href('/vocab')}>
          Back to vocabulary
        </a>
      </div>
    )
  }

  /* 1. Meet the words */
  if (i < total) {
    return (
      <div className="stack">
        <div className="between">
          {back}
          <span className="small bold">
            {pack.icon} {pack.title}
          </span>
          <span className="tiny dim">
            {i + 1} / {total}
          </span>
        </div>
        <Bar value={i / (total * 2)} size="sm" />
        <Flashcard key={words[i].id} vocab={words[i]} onGrade={() => setI(i + 1)} />
      </div>
    )
  }

  /* 2. Quick check */
  const open = queue ?? words
  if (open.length) {
    const word = open[0]
    return (
      <div className="stack">
        <div className="between">
          {back}
          <span className="small bold">Quick check</span>
          <span className="tiny dim">{open.length} to go</span>
        </div>
        <Bar value={(total * 2 - open.length) / (total * 2)} size="sm" />
        <Check
          key={`${word.id}:${open.length}:${first[word.id] ?? ''}`}
          word={word}
          pool={pack.words}
          onDone={(ok) => {
            if (first[word.id] == null) {
              setFirst({ ...first, [word.id]: ok })
              dispatch({ type: 'answer', skill: 'vocabulary', correct: ok, xp: ok ? 1 : 0 })
              if (!ok) dispatch({ type: 'srs', kind: 'v', id: word.id, grade: GRADE.AGAIN })
            }
            const rest = open.slice(1)
            setQueue(ok ? rest : [...rest, word])
            if (ok && !rest.length)
              dispatch({ type: 'time', minutes: Math.max(1, Math.round((Date.now() - startedAt.current) / 60000)) })
          }}
        />
      </div>
    )
  }

  /* 3. Done */
  const right = Object.values(first).filter(Boolean).length
  const more = newWords(state, pack, NEW_WORDS, ahead).length
  return (
    <div className="celebrate stack">
      <div className="celebrate-emoji">{pack.icon}</div>
      <h2>
        {right} of {total} right first time
      </h2>
      <p className="muted">They come back in your review, just before you would forget them.</p>
      {more > 0 && (
        <button
          className="btn btn-primary btn-lg"
          onClick={() => start(ahead)}
        >
          {more} more word{more === 1 ? '' : 's'} →
        </button>
      )}
      {!more && harderButton}
      <a className={`btn btn-lg ${more ? '' : 'btn-primary'}`} href={href('/vocab')}>
        Back to vocabulary
      </a>
    </div>
  )
}

function Check({ word, pool, onDone }) {
  const [picked, setPicked] = useState(null)
  const options = useMemo(() => quizOptions(word, pool), [word, pool])
  const ok = picked === word.id

  return (
    <div className="stack">
      <div className="card center stack-sm">
        <span className="tiny dim">What is this in German?</span>
        <span className="big bold">{word.en}</span>
      </div>
      <div className="opts">
        {options.map((o) => (
          <button
            key={o.id}
            className={`opt ${picked ? (o.id === word.id ? 'correct' : o.id === picked ? 'wrong' : 'faded') : ''}`}
            disabled={!!picked}
            onClick={() => setPicked(o.id)}
          >
            <span className="grow de">{withArticle(o)}</span>
          </button>
        ))}
      </div>
      {picked && (
        <>
          <div className={`note ${ok ? '' : 'warn'}`} role="status">
            <div className="row" style={{ gap: 8 }}>
              <span className="grow">
                {ok ? '✓ Richtig! ' : 'Not quite: '}
                <span className="de bold">{withArticle(word)}</span> — <span className="de">{word.example}</span>
              </span>
              <Speak text={word.example} />
            </div>
          </div>
          <button className="btn btn-primary btn-lg btn-block" autoFocus onClick={() => onDone(ok)}>
            Weiter →
          </button>
        </>
      )}
    </div>
  )
}
