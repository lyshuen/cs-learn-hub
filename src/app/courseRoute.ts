import { type CourseId, courses, hasUnlisted, lessonCourse, lessonOwner } from '../curriculum/courses'
import type { Book } from '../progress/book'
import { latestRun, returning } from '../progress/navigation'

const pages = [
  'hub',
  'dashboard',
  'roadmaps',
  'courses',
  'home',
  'explore',
  'learn',
  'practice',
  'author',
  'review',
  'data',
  'pause',
  'about',
  'tools',
  'lab',
  'letters',
  'patterns',
  'studio',
  'workshop',
]

// Keep lesson links independent of the course prefix. A removed course must not
// fall through to the opening experiment or look like a registered course.
export function courseRoute(hash: string, last?: string) {
  const [, root, ...parts] = hash.replace(/\/+$/, '').split('/')
  const prefixed = !!root && Object.hasOwn(courses, root)
  const page = prefixed ? parts.shift() || 'home' : root
  const [id, taskId] = parts
  const keyed = ['learn', 'practice', 'author', 'review'].includes(page) && !!id
  let course: CourseId = prefixed ? root : 'cs50x'
  if (!page) course = lessonCourse(last)
  else if (keyed) course = lessonOwner(id) ?? (prefixed ? root : lessonCourse(id))
  // Existing tools and old, unprefixed bookmarks predate course folders.
  else if (['lab', 'letters', 'patterns', 'studio'].includes(page)) course = 'cs50x'
  else if (page === 'workshop' || (!prefixed && page === 'explore' && /^p(\d|-project)$/.test(id)))
    course = 'cs50p'
  if (page && !pages.includes(page)) return { course, page: 'missing', id, taskId }
  return { course, page, id, taskId }
}

export const toolHref = (course: CourseId, tool: { id: string; href?: string }) =>
  tool.href ?? `#/${course}/tools/${tool.id}`

type Catalogue = { has(id: string): boolean }

// The generated ownership index can identify retired work even before the
// lesson download. Keep those records in backups, but skip them for navigation.
function lastActivity(book: Book, available?: Catalogue, course?: CourseId) {
  const accepts = (id: string) => {
    const owner = lessonOwner(id)
    return !!owner && (!course || owner === course) && (!available || available.has(id))
  }
  if (book.last && accepts(book.last)) return { last: book.last, mode: book.lastMode }
  const run = latestRun(book, (r) => accepts(r.conceptId))
  if (run)
    return { last: run.conceptId, mode: run === book.reviews?.[run.conceptId] ? 'review' : 'learn' }
}

export function firstVisit(book: Book, available?: Catalogue) {
  const point = lastActivity(book, available)
  const course = lessonCourse(point?.last)
  // A saved lesson absent from the opening index may still be available by link.
  const lookup =
    hasUnlisted &&
    !available &&
    (book.last
      ? !lessonOwner(book.last)
      : [...Object.keys(book.runs), ...Object.keys(book.reviews ?? {})].some((id) => !lessonOwner(id)))
  return {
    lookup,
    last: point?.last ?? courses[course].first,
    mode: point?.mode,
    saved: !!point,
    home: returning(book, Date.now(), course),
  }
}

export function resumeLink(course: CourseId, book: Book, available?: Catalogue) {
  const point = lastActivity(book, available, course)
  return `#/${point?.mode === 'review' ? 'practice' : 'learn'}/${point?.last ?? courses[course].first}`
}

export function restoredLink(book: Book, available?: Catalogue) {
  const point = lastActivity(book, available)
  if (point) return `#/${point.mode === 'review' ? 'practice' : 'learn'}/${point.last}`
  const program = Object.keys(book.python ?? {})[0]
  if (program) return `#/cs50p/workshop/${program}`
  if (book.projects?.length) return '#/studio'
  if (book.pattern) return '#/patterns'
  if (book.postcard) return '#/lab'
  const known = (item: { conceptId: string }) =>
    !!lessonOwner(item.conceptId) && (!available || available.has(item.conceptId))
  const topic =
    book.attempts.findLast(known)?.conceptId ??
    book.stops?.findLast(known)?.conceptId ??
    book.priorUse?.findLast(known)?.conceptId
  if (topic) return `${courses[lessonCourse(topic)].prefix}/review`
}
