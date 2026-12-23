# Sprachheld

An interactive German tutor — by making you *use* German, not read about it.

**A1, A2 and B1 are complete** — 26 lessons, from absolute beginner to confident
intermediate. See [Levels](#levels).

No account, no server, no tracking. Everything lives in your browser.

**Live:** https://aashishdhamale.github.io/sprachheld/ — every push to `main` runs
`npm run check` and, if it passes, redeploys (see `.github/workflows/deploy.yml`).

To run it locally:

```bash
npm install
npm run dev      # http://localhost:5173
```

---

## What it does

| | |
| --- | --- |
| **Dashboard** | One question answered every morning: *what should I do today?* Daily plan, streak, weak areas, what's due for review. |
| **Lessons** | 26 lessons across A1, A2 and B1, each one `Learn → Practice → Apply → Review`. |
| **Conversations** | Branching German dialogues that correct your mistakes as you type, and explain why. |
| **Article trainer** | `der / die / das`, weighted so the nouns you keep missing come back most often. |
| **Sentence builder** | Tap words into order until German word order is muscle memory. |
| **Vocabulary** | 1,184 words with audio, plurals, verb forms and an example each, on a spaced-repetition schedule. 24 topic packs (food, transport, core verbs …) teach the everyday words the lessons don't cover, eight at a time. |
| **Grammar** | 46 short topics — a brief explanation, then immediate practice. |
| **Reading / Listening** | Level-appropriate texts (tap any word for its meaning) and audio scenes with adjustable speed. |
| **Numbers & time** | Zahlen, Uhrzeit, Preise, Datum, Telefonnummern — hear *Viertel vor acht* and type 7:45, or see 3,99 € and write it out. Generated, so it never runs out; adapts as you go. |
| **Exam prep** | Mock exams in the format of the **Goethe-Zertifikat A1 (Start Deutsch 1)**, **A2** and **B1** — two full Modelltests per level, all four sections, real timing and audio play limits. Take a whole exam or practise one section. |
| **Progress** | Per-skill accuracy, weak grammar topics, recurring mistakes, memory strength. |
| **Sync** | Optional: keep phone and laptop in step through a secret Gist in your own GitHub account. |

### The teaching model

The app tracks a rolling accuracy per skill and per grammar topic. That drives three things:

- **Adaptive difficulty** — three right in a row raises the difficulty band; two wrong lowers it and adds scaffolding.
- **Weak-area routing** — the dashboard recommends a targeted drill for whatever you are worst at.
- **Spaced repetition** — every wrong answer becomes a card scheduled to come back; every word you meet enters the same queue.

Anything you get wrong inside a lesson is re-queued before the lesson ends, so you never leave having only failed at something.

---

## Audio

Speech uses the **Web Speech API** — no audio files, no network, works offline.

For proper pronunciation you need a German voice installed. On Windows:
*Settings → Time & Language → Language & region → Add a language → Deutsch*,
including the speech pack. Then reload. Settings shows which voice is in use.

Speaking exercises use speech **recognition**, available in Chrome and Edge. Where
it isn't, they fall back to type-and-check.

---

## Mock exams

`src/engine/exam.js` defines each exam's **format** — sections, order, timing, and for
every part the task type, item count and how often audio may be played.
`src/content/exams/` holds the **items** only, and `check-exams.mjs` proves each file
matches its format exactly.

| | A1 · Start Deutsch 1 | A2 | B1 |
| --- | --- | --- | --- |
| Order | Hören → Lesen → Schreiben → Sprechen | Lesen → Hören → Schreiben → Sprechen | Lesen → Hören → Schreiben → Sprechen |
| Hören | 6 a/b/c (2×) · 4 richtig/falsch (1×) · 5 a/b/c (2×) | 5 a/b/c (2×) · 5 matching (1×) · 5 a/b/c (1×) · 5 ja/nein (2×) | 5 texts with 2 tasks each (2×) · 5 a/b/c (1×) · 7 richtig/falsch (1×) · 8 who says what (2×) |
| Lesen | 5 richtig/falsch · 5 ad a/b · 5 signs richtig/falsch | 5 article · 5 directory · 5 e-mail · 5 ads matching (one x) | 6 blog richtig/falsch · 6 press a/b/c · 7 ads matching (one x) · 7 opinions ja/nein · 4 rules a/b/c |
| Schreiben | form (5 gaps) · message ≈ 30 words | message 20–30 words · formal e-mail 30–40 words | informal e-mail ≈ 80 words · opinion ≈ 80 words · formal message ≈ 40 words |
| Sprechen | introduce yourself · word cards · requests | question cards · talk about yourself · plan together | plan together · present a topic (5 slides) · feedback and questions |

A1 and A2: each section is scored out of 25, as in the real exam, and 60 of 100 passes.
B1 is modular: each of the four modules has 100 points and is passed on its own with 60.

Listening,
reading and the form are marked automatically. Messages and speaking are self-assessed
against the task points and a model answer; the error checker marks the classic mistakes,
and with an API key the AI tutor gives examiner-style feedback on writing.

All questions are original practice material written for this app — not official
Goethe-Institut papers.

---

## Sync between devices (optional)

**Settings → Sync between devices.** Create a GitHub token with only the **gist** scope,
paste it on each device, and progress syncs through a secret Gist in your account — no
other server. It syncs on open, when the app returns to the foreground, and shortly after
you stop practising.

Every sync is *pull → merge → push*. `src/engine/merge.js` merges field by field so work
from both devices survives and nothing counts twice: per-day counters take the larger
value, review cards keep the most recent copy, lessons keep the best score, attempts and
mistakes are unioned, and the streak is recomputed. Profile and settings stay per device.
The token lives in its own storage key; it and the Anthropic key are never uploaded.

---

## The AI tutor (optional)

Everything above works with no key and no network. If you add your own Anthropic
API key in **Settings**, two extras unlock:

- conversations driven by a live tutor instead of the scripted engine
- **Free conversation** — open-ended chat about anything

The tutor is locked to your CEFR level, your current lesson, the vocabulary you
have actually met and your known weak areas, so it can't drift into B2 vocabulary
during an A1 lesson. Structured content is never AI-generated.

> The key is stored in this browser's `localStorage` and sent directly to
> `api.anthropic.com` from the page. Fine for a personal tool on your own machine;
> don't do it on a shared computer.

---

## Architecture

```
src/
  content/        pure data — no logic, no JSX
    levels.js       A1 / A2 / B1
    modules.js      lesson grouping
    vocab/          one file per lesson, plus the topic packs (wb-*.js)
    grammar/        46 topics
    lessons/        the lessons themselves
    conversations/  branching scenarios
    readings/  listenings/
    exams/          Goethe-format mock exams
    SCHEMA.md       the contract every content file follows
    CURRICULUM.md   the fixed id registry
  engine/         the teaching brain (framework-free, testable)
    srs.js          spaced repetition (SM-2 variant)
    adaptive.js     difficulty bands, weak-area detection
    grader.js       grades all 11 exercise kinds
    checker.js      rule-based German error checker
    conversation.js branching dialogue engine
    planner.js      "what should I do today?"
    numbers.js      generated numbers / time / price / date drills
    exam.js         Goethe A1, A2 & B1 formats and scoring
    merge.js        two-device progress merge for sync
    ai.js           optional Anthropic adapter
  ui/             reusable components (Exercise, Chat, VocabCard, …)
  pages/          one file per route
  lib/            router, storage, speech, text comparison
  store/          one reducer, one localStorage key
```

**Content is completely separate from logic.** Files in `src/content/` are picked
up automatically by `import.meta.glob` — adding a lesson means dropping in five
files and listing its id in `modules.js`. No UI code changes.

Dependencies: React and Vite. That's the entire list.

---

## Adding content

1. Read `src/content/SCHEMA.md` — it defines every shape and all 11 exercise kinds.
2. Create the five files for your lesson:
   ```
   src/content/vocab/a2-l27.js
   src/content/lessons/a2-l27.js
   src/content/conversations/a2-l27.js
   src/content/readings/a2-l27.js
   src/content/listenings/a2-l27.js
   ```
3. Add the lesson id to the right module in `src/content/modules.js`.
4. Run the checks.

Ids are namespaced per lesson (`v.a2.l27.miete`) so two people can write lessons
in parallel without colliding.

---

## Checks

```bash
npm run validate   # content against SCHEMA.md — ids, references, shapes, level gates
npm test           # the checks below
npm run check      # validate + test + build
```

| Script | What it protects |
| --- | --- |
| `test-engine.mjs` | The error checker catches the classic mistakes and stays silent on correct German; grading is forgiving about case, punctuation and umlaut spelling; SRS intervals behave; a conversation can always be driven to its end. |
| `check-answerable.mjs` | **Every** exercise accepts its own model answer. Catches an `order` exercise whose tokens can't spell the answer, or a `blank` whose answer isn't among its options — bugs where a learner answers perfectly and is told they're wrong. |
| `check-false-positives.mjs` | Runs the error checker over every German sentence in the content. All of it is correct German, so anything flagged is a false positive. Budget: 1%. It also checks `everyday-german.txt` — ordinary sentences the app does not contain — with no tolerance at all, and a list of real mistakes, every one of which must be caught. |
| `check-numbers.mjs` | Number words, ordinals, clock readings, prices and dates are correct German, the parsers accept every sensible format, and 5,000 generated items each accept their own answer. |
| `check-exams.mjs` | Every mock exam matches its format, every answer key is valid, model texts hit the word range and cover every point, and the checker stays silent on all exam German. |
| `check-sync.mjs` | Merging two diverged devices loses nothing, double-counts nothing, and settles — merging again, or in the other order, changes nothing. |
| `check-app.mjs` | Every route really renders, for learners starting at A1, A2 and B1; every link on every page leads somewhere; the chosen start level is honoured everywhere; and "n due" always equals what the review contains. |

`check-false-positives.mjs` matters most. A tutor that marks correct German as wrong destroys
trust faster than one that misses a mistake, so the checker is written to
under-report: it only fires on errors it can identify with high confidence.

---

## Levels

**A1 — 10 lessons.** Greetings, personal information, numbers and time, family,
daily routine, food and restaurants, shopping, home, hobbies and weather,
transport and directions. Present tense, articles, accusative, negation, modals,
separable verbs.

**A2 — 8 lessons.** Travel and booking, appointments and the doctor, work and the
office, housing and renting, banking and public offices, invitations, telling
stories about the past, problems and solutions. Dative, Perfekt, reflexives,
subordinate clauses, comparatives, imperative.

**B1 — 8 lessons.** Meetings and workplace talk, formal and informal e-mails,
opinions and discussion, technology and the news, environment and society,
education and job interviews, health and relationships, travel experiences and
the future. Sentence structure and connectors, register, zu + infinitive,
Konjunktiv II, passive, relative clauses, adjective endings, verbs with fixed
prepositions, Präteritum, Futur I, Plusquamperfekt.

A level unlocks when the previous one is 80% complete.

---

## Your data

Everything is one `localStorage` key. **Settings → Export progress** gives you a
JSON backup of your streak, scores and the entire spaced-repetition schedule;
**Import** restores it on another machine.
