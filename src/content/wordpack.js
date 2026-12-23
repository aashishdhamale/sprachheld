/**
 * Word packs: topic vocabulary outside the lessons, one word per line.
 *
 *   nouns   der Teppich | die Teppiche | carpet, rug | Der Teppich ist neu. | The carpet is new.
 *   verbs   an·rufen | rufst ruft | hat angerufen | rief an | to call | Ich rufe … an. | I’ll call …
 *   others  groß | big, tall | Das Haus ist groß. | The house is big.
 *
 * A plural of "-" means there is none in everyday use. Verbs give the du- and
 * er-form; the rest follows from the infinitive. Irregular ones give all six.
 * "# A1" starts a level. The result is the same entry the lesson files write
 * out by hand — see SCHEMA.md.
 */

const REFLEXIVE = { ich: 'mich', du: 'dich', er: 'sich', wir: 'uns', ihr: 'euch', sie: 'sich' }
const PERSONS = ['ich', 'du', 'er', 'wir', 'ihr', 'sie']

/** Id slug: äöüß spelled out, everything else that is not a letter or digit → "-". */
export function slug(word) {
  return word
    .toLowerCase()
    .replace(/·/g, '')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/é/g, 'e')
    .replace(/[^a-z0-9]+/g, '-')
}

/** All six present-tense forms from the infinitive plus what the line gives. */
export function presentForms(infinitive, given) {
  const reflexive = infinitive.startsWith('sich ')
  const [word, ...rest] = infinitive.replace(/^sich /, '').split(' ')
  const [prefix, base] = word.includes('·') ? word.split('·') : ['', word]
  const stem = base.replace(/e?n$/, '')
  const f = given.split(' ')
  const needsE = /[dt]$/.test(stem) || (/[mn]$/.test(stem) && !/([aeiouäöülmnr]|[^c]h)[mn]$/.test(stem)) // öffnet, rechnet — but wohnt, lernt
  const six =
    f.length === 6
      ? f
      : [`${stem}e`, f[0], f[1], base, stem + (needsE ? 'et' : 't'), base]
  return Object.fromEntries(
    PERSONS.map((p, i) => [p, [six[i], reflexive && REFLEXIVE[p], ...rest, prefix].filter(Boolean).join(' ')]),
  )
}

const DIFFICULTY = { A1: 1, A2: 2, B1: 3 }

export function pack({ id, topic, pos = 'noun' }, text) {
  let level = 'A1'
  const out = []
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    if (line.startsWith('#')) {
      level = line.slice(1).trim()
      continue
    }
    const c = line.split('|').map((x) => x.trim())
    const base = { pos, level, topic, difficulty: DIFFICULTY[level], pack: id }
    if (pos === 'noun') {
      const [head, plural, en, example, exampleEn] = c
      const [article, ...word] = head.split(' ')
      const de = word.join(' ')
      out.push({ id: `v.${level.toLowerCase()}.wb.${slug(de)}`, de, en, article, plural: plural === '-' ? null : plural, example, exampleEn, ...base })
    } else if (pos === 'verb') {
      const [inf, forms, perfect, praeteritum, en, example, exampleEn] = c
      const de = inf.replace('·', '')
      const v = { id: `v.${level.toLowerCase()}.wb.${slug(de)}`, de, en, example, exampleEn, forms: presentForms(inf, forms), perfect, praeteritum, ...base }
      if (inf.includes('·')) v.separable = true
      out.push(v)
    } else {
      const [de, en, example, exampleEn] = c
      // Capitals would collide with nouns of the same spelling: arm / der Arm.
      out.push({ id: `v.${level.toLowerCase()}.wb.${slug(de)}-${pos}`, de, en, example, exampleEn, ...base })
    }
  }
  return out
}
