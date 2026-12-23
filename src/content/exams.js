/**
 * The mock exams, apart from the main registry: they are large and only the
 * exam pages need them, so they load with those pages instead of on first
 * visit. Dropping a file into ./exams/ is still all it takes to add one.
 */

const files = import.meta.glob('./exams/*.js', { eager: true })

export const exams = Object.keys(files)
  .sort()
  .map((path) => files[path].default)

export const examById = new Map(exams.map((e) => [e.id, e]))
