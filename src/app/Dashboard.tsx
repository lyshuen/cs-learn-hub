import { useState } from 'react'
import { paths } from '../curriculum'
import { courses } from '../curriculum/fullCourses'
import { evidence } from '../progress/evidence'
import { toolHref } from './courseRoute'
import { Badge, Discover, Roadmaps, Track, Welcome } from './Hub'
import { catalogue, progress } from './hubData'
import { ReviewLink } from './LessonEvidence'
import type { Session } from './useBook'

export function HubPage({ page, id, session }: { page: string; id?: string; session: Session }) {
  if (page === 'dashboard') return <Dashboard session={session} />
  if (page === 'courses') return <Discover full book={session.book} />
  if (page === 'roadmaps') return <Roadmaps book={session.book} id={id} />
  return <Welcome book={session.book} />
}
function Dashboard({ session }: { session: Session }) {
  const { book } = session
  const [filter, set] = useState('')
  const now = Date.now()
  const entries = catalogue
    .map((id) => {
      const path = paths[id]
      const state = progress(id, book)
      const items = path.lessons.flatMap((lesson, i) => {
        if (
          !book.runs[lesson.id] &&
          !book.reviews?.[lesson.id] &&
          !book.stops?.some((s) => s.conceptId === lesson.id) &&
          !book.attempts.some((a) => a.conceptId === lesson.id)
        )
          return []
        return [{ id, lesson, title: path.knownConcepts[i].title, ...evidence(book, lesson, now) }]
      })
      const latest = Math.max(
        0,
        ...items.flatMap((t) => [
          t.run?.updated ?? 0,
          t.activeReview?.updated ?? 0,
          ...t.attempts.map((a) => a.at),
        ]),
      )
      return { id, ...state, items, latest }
    })
    .filter((e) => e.started || e.items.length)
    .sort((a, b) => b.latest - a.latest)
  const selected = entries.filter((e) => !filter || e.id === filter)
  const items = selected.flatMap((e) => e.items)
  const reviews = items.filter(
    (t) => t.reviewInProgress || t.due || (t.needsPractice && t.freshAvailable),
  )
  const upcoming = items
    .flatMap((t) => {
      if (!t.complete || !t.freshAvailable || reviews.includes(t)) return []
      const window = t.windows.find((w) => w.state === 'later')
      return window ? [{ ...t, at: window.open }] : []
    })
    .sort((a, b) => a.at - b.at)
  const drafts = items
    .filter((t) => t.run && !t.run.complete)
    .sort((a, b) => (b.run?.updated ?? 0) - (a.run?.updated ?? 0))
  const projects = new Map<string, string>()
  for (const d of book.plugins ?? []) {
    if (!catalogue.includes(d.course) || session.pluginDraft(d.course, d.tool, d.version) === undefined)
      continue
    const tool = courses[d.course].tools?.find((t) => t.id === d.tool)
    if (tool) projects.set(toolHref(d.course, tool), courses[d.course].name + ' · ' + tool.label)
  }
  if (catalogue.includes('cs50p'))
    for (const key of Object.keys(book.python ?? {})) {
      const [lesson, task] = key.split('/')
      const l = paths.cs50p.byId.get(lesson)
      const title = l && [...l.steps, ...l.reviews].find((t) => t.id === task)?.title
      if (title || /^[a-z0-9-]+$/.test(key))
        projects.set('#/cs50p/workshop/' + key, 'Python · ' + (title ?? lesson))
    }
  if (book.projects?.length) projects.set('#/studio', 'Pocket studio')
  if (book.postcard) projects.set('#/lab', 'Pixel postcard')
  if (book.pattern) projects.set('#/patterns', 'Draw with code')
  const current = selected[0]
  const total = selected.reduce((n, t) => n + t.completed, 0)
  return (
    <section className="hub-box">
      <div className="hub-line hub-title">
        <h1>My learning</h1>
        <a href="#/data">Manage local data</a>
      </div>
      <p>
        {session.warning
          ? 'Changes are in memory for this visit.'
          : 'Progress is saved in this browser. Export a backup before changing devices.'}
      </p>
      {entries.length > 0 && (
        <div className="hub-line hub-filters">
          <select
            aria-label="Filter learning by course"
            value={filter}
            onChange={(e) => set(e.target.value)}
          >
            <option value="">All my courses</option>
            {entries.map((e) => (
              <option key={e.id} value={e.id}>
                {courses[e.id].name}
              </option>
            ))}
          </select>
          <strong>
            {total} lessons complete · {drafts.length} open · {reviews.length} to review
          </strong>
        </div>
      )}
      <div className="hub-split">
        <div>
          <section className="hub-aside">
            {current ? (
              <>
                <h2>{current.next ? 'Continue learning' : 'Course complete'}</h2>
                <p>
                  {courses[current.id].name} ·{' '}
                  {paths[current.id].knownConcepts.find((t) => t.id === current.next)?.title ??
                    courses[current.id].labels?.completionTitle}
                </p>
                <a
                  className="primary"
                  href={
                    current.next ? current.href : (courses[current.id].completion?.href ?? current.href)
                  }
                >
                  {current.next ? (current.reviewing ? 'Resume review' : 'Open lesson') : 'Open project'}
                </a>
              </>
            ) : (
              <>
                <h2>Choose your first lesson</h2>
                <p>Try a short experiment or follow a roadmap toward a goal.</p>
                <a className="primary" href="#/courses">
                  Browse courses
                </a>
              </>
            )}
          </section>
          <section className="hub-list">
            <h2>My courses</h2>
            {selected.map((e) => (
              <div key={e.id}>
                <Badge id={e.id} />
                <div>
                  <a href={courses[e.id].home}>{courses[e.id].name}</a>
                  <Track id={e.id} book={book} />
                </div>
              </div>
            ))}
            <a href="#/roadmaps">Explore roadmaps</a>
          </section>
        </div>
        <div>
          <section className="hub-list">
            <h2>Unfinished lessons</h2>
            {!drafts.length && <p>Lessons you leave partway through will appear here.</p>}
            {drafts.map((t) => (
              <div key={t.lesson.id}>
                <a href={'#/learn/' + t.lesson.id}>{t.title}</a>
                <span>{courses[t.id].name}</span>
              </div>
            ))}
          </section>
          <section className="hub-list">
            <h2>Review queue</h2>
            {!reviews.length && (
              <p>{total ? 'You’re caught up for now.' : 'Finish a lesson to schedule practice.'}</p>
            )}
            {reviews.map((t) => (
              <div key={t.lesson.id}>
                <div>
                  {t.title}
                  <small>
                    {courses[t.id].name} ·{' '}
                    {t.reviewInProgress ? 'In progress' : t.due ? 'Due now' : 'Needs practice'}
                  </small>
                </div>
                <ReviewLink session={session} lesson={t.lesson} style="hub-review" />
              </div>
            ))}
            {upcoming.length > 0 && (
              <details>
                <summary>Upcoming reviews ({upcoming.length})</summary>
                {upcoming.map((t) => (
                  <p key={t.lesson.id}>
                    {t.title} ·{' '}
                    {new Date(t.at).toLocaleString(undefined, {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </p>
                ))}
              </details>
            )}
          </section>
          <section className="hub-list">
            <h2>Saved projects across courses</h2>
            {!projects.size && <p>Save a workshop draft to reopen it here.</p>}
            {[...projects].map(([href, title]) => (
              <div key={href}>
                <a href={href}>{title}</a>
              </div>
            ))}
          </section>
        </div>
      </div>
    </section>
  )
}
