/**
 * Word lookup for the error checker: "Tisch" → vocab entry.
 *
 * Nouns can also be found in lower case, so a missing capital is recognised —
 * unless that spelling is a word of its own (der Arm / arm, der Weg / weg).
 */
export function buildLexicon(vocab) {
  const m = new Map()
  for (const v of vocab) if (v.de && v.pos !== 'noun') m.set(v.de, v)
  for (const v of vocab) {
    if (!v.de || v.pos !== 'noun') continue
    m.set(v.de, v)
    const low = v.de.toLowerCase()
    if (!m.has(low)) m.set(low, v)
  }
  return m
}
