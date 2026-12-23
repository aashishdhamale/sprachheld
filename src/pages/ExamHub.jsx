/**
 * Exam prep — Goethe-Zertifikat A1 (Start Deutsch 1), A2 and B1 mock exams:
 * the format at a glance, every Modelltest with its best section scores,
 * and the way in to a full timed exam or one section as practice.
 *
 * A1 and A2 add the four sections up to one total; B1 is modular, so it
 * shows each module's own result instead.
 */

import { useState } from 'react'
import { lessonsByLevel, levelsIn } from '../content/index.js'
import { exams } from '../content/exams.js'
import { useProgress } from '../store/progress.jsx'
import { href } from '../lib/router.js'
import { currentLevel } from '../engine/adaptive.js'
import {
  FORMATS, PASS_MARK, bestBySection, latestFull, verdict, sectionPointsOf, sectionPassed,
} from '../engine/exam.js'
import { Bar, Pill, Section, Empty } from '../ui/primitives.jsx'

const FORMAT_BY_LEVEL = { A1: 'goethe-a1', A2: 'goethe-a2', B1: 'goethe-b1' }

export default function ExamHub() {
  const { state } = useProgress()
  const levels = levelsIn(exams)
  const learnerLevel = currentLevel(lessonsByLevel, state.lessons, state.profile?.level)
  const [level, setLevel] = useState(levels.includes(learnerLevel) ? learnerLevel : levels[0] || 'A1')
  const fmt = FORMATS[FORMAT_BY_LEVEL[level]]
  const SP = sectionPointsOf(fmt)
  const list = exams.filter((e) => e.level === level)
  const attempts = (state.exams || []).filter((a) => a.level === level)
  const totalMinutes = fmt.order.reduce((m, s) => m + fmt.sections[s].minutes, 0)

  return (
    <div className="stack-lg">
      <header className="page-head">
        <h1 className="page-title">🎓 Exam prep</h1>
        <p className="page-sub">
          Mock exams in the format of the Goethe-Zertifikat A1, A2 and B1 — the same sections, the same
          task types, the same timing and audio rules. Take a whole exam under real conditions, or practise
          one section at a time.
        </p>
      </header>

      <div className="row-wrap">
        {levels.map((l) => (
          <button key={l} className={`chip ${level === l ? 'on' : ''}`} aria-pressed={level === l} onClick={() => setLevel(l)}>
            {FORMATS[FORMAT_BY_LEVEL[l]].name}
            {l === 'A1' ? ' · Start Deutsch 1' : ''}
          </button>
        ))}
      </div>

      <div className="card stack">
        <div className="between">
          <div className="bold">{fmt.name}</div>
          <span className="tiny dim">
            ≈ {totalMinutes} min · {fmt.passPerSection ? `${fmt.passPerSection}/${SP} in each module` : `${PASS_MARK}/100 to pass`}
          </span>
        </div>
        <div className="grid grid-2">
          {fmt.order.map((s, i) => {
            const sp = fmt.sections[s]
            return (
              <div key={s} className="card sunk pad-sm stack-sm">
                <div className="between">
                  <span className="bold small">
                    {i + 1}. {sp.icon} {sp.title}
                  </span>
                  <span className="tiny dim">{sp.minutes} min</span>
                </div>
                <div className="tiny muted">
                  {sp.en} · {sp.parts.length} parts · {SP} points
                </div>
              </div>
            )
          })}
        </div>
        <div className="tiny dim">
          {fmt.passPerSection
            ? 'B1 is modular: each module is marked and passed on its own, and in the real exam you can resit single modules. '
            : ''}
          Listening and reading are marked automatically. For writing and speaking you compare your answer
          with the task points and a model answer and rate yourself — with optional AI feedback on your
          writing. All questions are original practice material, not official Goethe-Institut papers.
        </div>
      </div>

      {!list.length ? (
        <Empty icon="🎓" title="No mock exams for this level yet" />
      ) : (
        <Section title="Modelltests">
          <div className="stack">
            {list.map((ex) => (
              <ExamCard key={ex.id} exam={ex} fmt={fmt} attempts={state.exams} minutes={totalMinutes} />
            ))}
          </div>
        </Section>
      )}

      {attempts.length > 0 && (
        <Section title="Recent attempts">
          <div className="card stack-sm">
            {attempts.slice(0, 6).map((a) => {
              const ex = exams.find((e) => e.id === a.examId)
              const secs = Object.entries(a.sections || {})
              const modulesPassed = secs.filter(([, v]) => sectionPassed(fmt, v.points)).length
              return (
                <div key={a.id} className="between small" style={{ gap: 8 }}>
                  <span className="grow" style={{ minWidth: 0 }}>
                    <span className="bold">{ex?.title || a.examId}</span>{' '}
                    <span className="dim">
                      · {a.complete ? 'full exam' : secs.map(([s]) => fmt.sections[s]?.title || s).join(', ')}
                    </span>
                  </span>
                  <span className="nowrap">
                    {a.complete && fmt.passPerSection ? (
                      <Pill tone={a.passed ? 'ok' : 'bad'}>
                        {modulesPassed}/{fmt.order.length} Module
                      </Pill>
                    ) : a.complete ? (
                      <Pill tone={a.total >= PASS_MARK ? 'ok' : 'bad'}>{a.total}/100</Pill>
                    ) : (
                      secs.map(([, v]) => `${v.points}/${SP}`).join(' · ')
                    )}
                  </span>
                  <span className="tiny dim nowrap">{new Date(a.at).toLocaleDateString()}</span>
                </div>
              )
            })}
          </div>
        </Section>
      )}
    </div>
  )
}

function ExamCard({ exam, fmt, attempts, minutes }) {
  const SP = sectionPointsOf(fmt)
  const best = bestBySection(attempts, exam.id)
  const full = latestFull(attempts, exam.id)
  const modular = !!fmt.passPerSection
  const v = full && !modular ? verdict(full.total) : null
  const fullModules = full ? Object.values(full.sections || {}).filter((s) => sectionPassed(fmt, s.points)).length : 0
  return (
    <div className="card stack">
      <div className="between">
        <div>
          <div className="bold">{exam.title}</div>
          <div className="tiny dim">{full ? `Last full exam: ${new Date(full.at).toLocaleDateString()}` : 'Not taken as a full exam yet'}</div>
        </div>
        {full && modular && (
          <Pill tone={full.passed ? 'ok' : 'bad'}>
            {fullModules}/{fmt.order.length} Module bestanden
          </Pill>
        )}
        {full && !modular && (
          <Pill tone={v.tone}>
            {full.total}/100 · {v.label}
          </Pill>
        )}
      </div>

      <div className="grid grid-2">
        {fmt.order.map((s) => {
          const sp = fmt.sections[s]
          const b = best[s]
          return (
            <a
              key={s}
              href={href(`/exam/${exam.id}?mode=practice&section=${s}`)}
              className="card card-link pad-sm stack-sm"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
              <div className="between small">
                <span className="bold">
                  {sp.icon} {sp.title}
                </span>
                <span className="tiny dim">{b ? `best ${b.points}/${SP}` : 'practise →'}</span>
              </div>
              <Bar value={b ? b.points / SP : 0} size="sm" tone={b && sectionPassed(fmt, b.points) ? 'ok' : 'warn'} />
            </a>
          )
        })}
      </div>

      <a className="btn btn-primary btn-block" href={href(`/exam/${exam.id}?mode=exam`)}>
        Full mock exam · timed · ≈ {minutes} min
      </a>
    </div>
  )
}
