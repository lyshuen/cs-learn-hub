import { lessonAction } from './lessonAction'
import '../ui/feedback.css'
import { ArrowRight, Search } from 'lucide-react'
import { useRef } from 'react'
import { Icon } from '../art/Icon'
import { courses } from '../curriculum/fullCourses'
import { findLessons } from '../curriculum/questions'
import { type ReviewFilters, type ReviewRecord, recordFor, reviewChoices } from '../progress/history'
import { savedTries } from '../progress/revisit'
import { AttemptDetails } from '../ui/AttemptDetails'
import { useCourse } from './Course'
import { courseRoute } from './courseRoute'
import { ReviewLink } from './LessonEvidence'
import { Revisit } from './Revisit'
import type { Session } from './useBook'

const age = (days: number) =>
  days === 1
    ? 'about a day'
    : days === 7
      ? 'about a week'
      : days === 30
        ? 'about a month'
        : `about ${days} days`

function invitation({ data, restartLesson, next, replays, reason }: ReviewRecord) {
  if (data.reviewInProgress) return 'Your unfinished attempt is here, just as you left it.'
  if (restartLesson && !data.complete)
    return 'You can restart at the first activity and keep your history.'
  if (!data.freshAvailable)
    return 'You’ve tried every review here. Replay a familiar problem to experiment with another approach.'
  if (next && replays.has(next))
    return 'Try another approach to a familiar problem. Your first attempt stays in your history.'
  if (data.due)
    return `It’s been ${age(data.daysSinceFinish)} since you finished. See what comes back on a different problem.`
  if (data.needsPractice) return reason ? undefined : 'Try the same idea on a new problem.'
  if (data.complete || !data.run) return 'Try this idea in a different situation.'
  return 'Pick up the experiment before trying a new situation.'
}

function RecordRow({
  session,
  entry,
  query,
}: {
  session: Session
  entry: ReviewRecord & { title: string }
  query: string
}) {
  const { data, history, lesson, next, reason, replays, title, restartLesson } = entry
  const { reviewInProgress, complete, transfer, recovery } = data
  const recoveredTask =
    recovery &&
    [...lesson.steps, ...lesson.reviews].find(
      (t) => t.id === recovery.taskId && t.version === recovery.version,
    )
  const recoveryText = recoveredTask
    ? `After feedback, you solved “${recoveredTask.title}” without help.`
    : 'You later solved a different task without help.'
  const replay = !!next && replays.has(next)
  const prompt = invitation(entry)
  const lessonFirst = data.run ? !data.run.complete : restartLesson && !complete
  const copies = savedTries(lesson, data.attempts)
  const previous = copies.find((c) => c.task.title.toLowerCase().includes(query)) ?? copies[0]
  const recall = data.windows.findLast((w) => w.state === 'independent')
  return (
    <article className="review-card">
      <div className="review-top">
        <Icon id={lesson.id} />
        <div>
          <h2>{title}</h2>
          {prompt && <p>{prompt}</p>}
        </div>
      </div>
      <div className="proof">
        <p>
          {transfer === 'independent'
            ? recovery === data.challenge
              ? recoveryText
              : 'You solved the transfer task independently.'
            : transfer === 'supported'
              ? data.challenge?.ok
                ? 'You used help on the first challenge.'
                : 'Your first answer to the challenge needed a change.'
              : transfer === 'unknown'
                ? 'You tried the final challenge. Its first result is missing.'
                : transfer === 'reached'
                  ? 'You reached the independent challenge.'
                  : complete
                    ? 'You finished this lesson.'
                    : 'You started exploring this idea.'}
        </p>
        {recovery && recovery !== data.challenge && recovery !== recall?.attempt && (
          <p>{recoveryText}</p>
        )}
        {recall && (
          <p>
            Recalled independently after {age(recall.days)}
            {recoveredTask && recovery === recall.attempt ? ` on “${recoveredTask.title}”` : ''}.
          </p>
        )}
      </div>
      <AttemptDetails key={query} history={history} copies={copies} query={query} />
      {next && (
        <p className="next-problem">
          {reviewInProgress ? 'In progress' : replay ? 'Replay' : 'Next problem'} · <b>{next.title}</b>
          {reason && <span>{reason}</span>}
        </p>
      )}
      <div className="actions">
        {lessonFirst && (
          <a className="primary" href={`#/learn/${lesson.id}`}>
            {lessonAction(data)} <ArrowRight size={17} aria-hidden />
          </a>
        )}
        {next && (
          <ReviewLink
            session={session}
            lesson={lesson}
            requested={reviewInProgress ? undefined : next}
            style={lessonFirst ? 'secondary' : 'primary'}
          />
        )}
        {!lessonFirst && (
          <a className="exit" href={`#/learn/${lesson.id}`}>
            {lessonAction(data, 'Try the lesson')}
          </a>
        )}
      </div>
      {previous && (
        <a className="saved-work" href={previous.href}>
          Open saved work<span className="sr-only"> in {title}</span>
        </a>
      )}
      {next && !reviewInProgress && lesson.reviews.length > 1 && (
        <details className="choose-review">
          <summary>
            Choose another problem<span className="sr-only"> in {title}</span>
          </summary>
          <ul>
            {lesson.reviews
              .filter((t) => t !== next)
              .map((task) => (
                <li key={task.id}>
                  <button
                    type="button"
                    onClick={() => {
                      session.openReview(lesson, task.id)
                      location.hash = `#/practice/${lesson.id}`
                    }}
                  >
                    <b>{task.title}</b>
                    <span>{replays.has(task) ? 'Replay' : 'New'}</span>
                    <ArrowRight aria-hidden size={17} />
                  </button>
                </li>
              ))}
          </ul>
        </details>
      )}
    </article>
  )
}

const initial: ReviewFilters = { query: '', focus: '' }
export function Review({
  hash,
  session,
  filters = initial,
  remember,
}: {
  hash: string
  session: Session
  filters?: ReviewFilters
  remember: (value: ReviewFilters) => void
}) {
  const { knownConcepts, byId, course } = useCourse()
  const { first, name, labels } = courses[course]
  const input = useRef<HTMLInputElement>(null)
  if (courseRoute(hash).id) return <Revisit key={hash} hash={hash} book={session.book} />
  const now = Date.now()
  const entries = knownConcepts
    .flatMap((c) => {
      const lesson = byId.get(c.id)
      const record = lesson && recordFor(session.book, lesson, now, filters.focus)
      return record ? [{ ...record, title: c.title }] : []
    })
    .sort((a, b) => a.priority - b.priority || b.at - a.at)
  const query = filters.query.toLowerCase().trim()
  const ids = new Set(findLessons(knownConcepts, byId, session.book, { query }).map((c) => c.id))
  const visible = entries.filter(
    (row) =>
      row.filters[filters.focus] &&
      (ids.has(row.lesson.id) || row.titles.some((title) => title.toLowerCase().includes(query))),
  )
  const filtered = !!(filters.query || filters.focus)
  function clear() {
    remember(initial)
    input.current?.focus()
  }
  return (
    <section className="page review-page">
      <h1>Review {name}</h1>
      <p className="lead">
        Take another look at a tricky moment or try a new problem. A break never removes your progress.
      </p>
      {entries.length > 0 ? (
        <>
          {(entries.length > 1 || filtered) && (
            <search className="review-filters" aria-label="Review topics">
              <label className="find">
                <Search aria-hidden size={19} />
                <span className="sr-only">Find a topic or task</span>
                <input
                  type="search"
                  ref={input}
                  placeholder="Find a topic or task"
                  value={filters.query}
                  maxLength={100}
                  onChange={(e) => remember({ ...filters, query: e.target.value })}
                />
              </label>
              <select
                aria-label="Review focus"
                value={filters.focus}
                onChange={(e) =>
                  remember({ ...filters, focus: e.target.value as ReviewFilters['focus'] })
                }
              >
                {reviewChoices.map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <div>
                <span role="status">
                  {visible.length
                    ? `Showing ${visible.length} of ${entries.length} topics`
                    : 'No topics match these filters.'}
                </span>
                {filtered && (
                  <button className="bare" onClick={clear} type="button">
                    Clear filters
                  </button>
                )}
              </div>
            </search>
          )}
          {visible.length > 0 && (
            <div className="review-list">
              {visible.map((entry) => (
                <RecordRow key={entry.lesson.id} entry={entry} session={session} query={query} />
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="review-card empty">
          <Icon id={first} />
          <h2>
            {labels?.reviewTitle ??
              `Start with ${knownConcepts.find((c) => c.id === first)?.title ?? name}`}
          </h2>
          <p>
            Your first experiment gives you something to come back to. Hints and retries are always
            available.
          </p>
          <a className="primary" href={`#/learn/${first}`}>
            {labels?.reviewAction ?? 'Start lesson'} <ArrowRight size={18} aria-hidden />
          </a>
        </div>
      )}
    </section>
  )
}
