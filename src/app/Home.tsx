import { lessonAction } from './lessonAction'
import { ArrowRight, Compass } from 'lucide-react'
import { Harbour } from '../art/Harbour'
import { Ferry } from '../art/Ferry'
import { useLayoutEffect, useState } from 'react'
import { courses } from '../curriculum/fullCourses'
import { toolHref } from './courseRoute'
import { LessonGroups } from './Explore'
import '../ui/pythonHome.css'
import { latestDraft, useCourse } from './Course'
import { evidence } from '../progress/evidence'
import { recommendation } from '../progress/book'
import { Path } from './Path'
import { ReviewLink } from './LessonEvidence'
import type { Session } from './useBook'

function FerrySign() {
  const [name, rename] = useState('Tern')
  useLayoutEffect(() => {
    // This experiment is per visit, just like the CS50x sign editor.
    const reset = () => rename('Tern')
    const restore = (event: PageTransitionEvent) => {
      if (event.persisted) reset()
    }
    window.addEventListener('hashchange', reset)
    window.addEventListener('pageshow', restore)
    return () => {
      window.removeEventListener('hashchange', reset)
      window.removeEventListener('pageshow', restore)
    }
  }, [])
  return (
    <div className="scene ferry-sign">
      <svg
        className="ferry-sky"
        aria-hidden="true"
        viewBox="0 0 240 64"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="crispEdges"
      >
        <title>Evening sky</title>
        <path
          fill="#a994e0"
          d="M0 31h12v-3h9v-3h19v2h6v3h11v3H0zM35 36h37v1H35zM177 18h8v-3h7v-2h18v2h8v3h22v2h-63zM165 22h26v1h-26z"
        />
        <path
          fill="#ffdebd"
          d="M27 12h1v2h2v1h-2v2h-1v-2h-2v-1h2zM75 10h1v1h-1zM99 30h1v1h-1zM158 12h2v2h-2zM201 34h1v2h2v1h-2v2h-1v-2h-2v-1h2zM83 47h2v1h-2zM220 8h1v1h-1zM45 44h1v1h-1z"
        />
        <path
          fill="#3d3977"
          d="M128 37h5v2h2v2h2v-2h2v-2h5v2h-4v2h-2v2h-4v-2h-2v-2h-4zM151 30h4v2h3v-2h4v2h-3v2h-5v-2h-3zM151 47h3v1h2v1h1v-1h2v-1h3v2h-3v1h-2v1h-2v-1h-2v-1h-2z"
        />
      </svg>
      <Ferry name={name} fits />
      <div className="ferry-editor">
        <p>Give the ferry a name</p>
        <div className="ferry-code">
          <code>boat = </code>
          <span>"</span>
          <input
            aria-label="Ferry name"
            autoComplete="off"
            spellCheck={false}
            maxLength={12}
            value={name}
            onFocus={(event) => event.target.select()}
            onChange={(event) => rename(event.target.value.replace(/["\\]/g, ''))}
          />
          <span>"</span>
        </div>
        <span className="sr-only" aria-live="polite">
          {name ? `The ferry now reads ${name}.` : 'The ferry sign is blank.'}
        </span>
      </div>
    </div>
  )
}

export function Home({ session }: { session: Session }) {
  const { byId, knownConcepts, lessons, course } = useCourse()
  const { name, title, intro, labels, layout, scene, artwork, tools, completion, prefix, first } =
    courses[course]
  const outline = layout !== 'compact'
  const workshop = tools?.find((t) => !t.href || t.href.startsWith('#/'))
  const { book } = session
  const now = Date.now()
  const partial = latestDraft(book, byId)
  const topics = lessons.map((l) => ({ lesson: l, data: evidence(book, l, now) }))
  const completed = topics.filter((t) => t.data.complete).length
  const unfinished = topics.find((item) => !item.data.complete)
  const previousPath = topics.filter((_, i) => !knownConcepts[i].added)
  const added = topics.filter((t, i) => knownConcepts[i].added && !t.data.complete)
  const extended = added.length > 0 && previousPath.every((t) => t.data.complete)
  const target = partial?.conceptId ?? (completed ? undefined : first)
  const current = topics.find((item) => item.lesson.id === target) ?? unfinished
  const lesson = current?.lesson ?? lessons.at(-1) ?? lessons[0]
  const reviewing = partial && book.reviews?.[lesson.id] === partial
  const task =
    (reviewing ? lesson.reviews : lesson.steps).find((t) => t.id === partial?.taskId) ?? lesson.steps[0]
  const index = knownConcepts.findIndex((c) => c.id === lesson.id)
  const previous = byId.get(knownConcepts[index - 1]?.id)
  const starting = !!current && !partial && !completed && !current.data.restartLesson
  const project = book.plugins?.findLast(
    (draft) =>
      draft.course === course && session.pluginDraft(course, draft.tool, draft.version) !== undefined,
  )
  const savedTool = project && tools?.find((t) => t.id === project.tool && !t.href)
  const reason = partial
    ? partial.started === 0
      ? 'This question has changed. Your earlier draft is in your backup. The new version is ready to try.'
      : partial.feedback?.ok
        ? 'You found a solution. Your explanation and next step are waiting here.'
        : partial.feedback
          ? 'Your last attempt is saved, along with what to try next.'
          : partial.help
            ? 'Your hint and work are right where you left them.'
            : 'You started this experiment. Pick up with your changes intact.'
    : unfinished?.data.restartLesson
      ? 'You can restart at the first activity and keep your earlier attempts in Review.'
      : unfinished
        ? (!starting && previous?.bridge) || intro || knownConcepts[index]?.outcome || task.prompt
        : (labels?.completionPrompt ?? 'You’ve finished every lesson. Pick a topic to practice again.')
  const review = topics.filter(
    ({ data, lesson: l }) =>
      (data.complete || data.needsPractice || data.reviewInProgress) && (!reviewing || lesson !== l),
  )
  const suggested =
    review.find((e) => e.data.reviewInProgress) ??
    review.find((e) => e.data.due) ??
    review.find((e) => e.data.needsPractice && e.data.freshAvailable) ??
    review.find((e) => e.data.freshAvailable) ??
    review[0]
  return (
    <div className="page home">
      <section className={scene || artwork ? 'experience' : 'experience text-intro'}>
        {artwork ? (
          <div className="scene course-art">
            <img src={artwork} alt="" />
          </div>
        ) : scene === 'ferry' ? (
          <FerrySign />
        ) : scene === 'harbour' ? (
          <div className="scene">
            <Harbour signal={6} sent={false} />
          </div>
        ) : null}
        <div className="controls">
          <p className="stage">
            {!(starting && title === name) && `${name} · `}
            {starting && labels?.duration
              ? labels.duration
              : partial
                ? 'Continue learning'
                : unfinished
                  ? 'Up next'
                  : 'Course complete'}
          </p>
          <h1>{starting && title ? title : current ? task.title : (labels?.completionTitle ?? name)}</h1>
          <p className="lead">{reason}</p>
          <div className="actions">
            {reviewing ? (
              <ReviewLink
                session={session}
                lesson={lesson}
                requested={partial?.started === 0 ? task : undefined}
                style="primary"
              />
            ) : (
              <a
                className="primary"
                href={current ? `#/learn/${lesson.id}` : (completion?.href ?? `${prefix}/review`)}
              >
                {current ? lessonAction(current.data) : (completion?.label ?? 'Review course')}{' '}
                <ArrowRight size={18} aria-hidden />
              </a>
            )}
            <a href={`${prefix}/explore`} className="secondary">
              <Compass size={18} aria-hidden />
              {outline ? 'All lessons' : 'Explore'}
            </a>
          </div>
        </div>
      </section>
      {extended && (
        <div className="suggestion">
          <div>
            <h2>Original path complete</h2>
            <p>
              Your {previousPath.length} completed lessons are saved. You have {added.length} new{' '}
              {added.length === 1 ? 'lesson' : 'lessons'} to explore.
            </p>
          </div>
          <a className="secondary" href={`#/learn/${added[0].lesson.id}`}>
            Explore new lessons
          </a>
        </div>
      )}
      {savedTool && (
        <div className="suggestion">
          <h2>{savedTool.label}</h2>
          <a className="secondary" href={toolHref(course, savedTool)}>
            Resume workshop
          </a>
        </div>
      )}
      {completion?.href === '#/cs50p/workshop/project' && book.python?.project && current && (
        <div className="suggestion">
          <div>
            <h2>Your final project</h2>
            <p>Continue editing your Python files, tests and notes.</p>
          </div>
          <a className="secondary" href={completion.href}>
            Resume project
          </a>
        </div>
      )}
      {completion?.href === '#/studio' && !!book.projects?.length && current && (
        <div className="suggestion">
          <div>
            <h2>Pocket studio</h2>
            <p>Return to your creations or try a different idea.</p>
          </div>
          <a className="secondary" href={completion.href}>
            {completion.label}
          </a>
        </div>
      )}
      {suggested && (
        <div className="suggestion">
          <div>
            <h2>{knownConcepts.find((c) => c.id === suggested.lesson.id)?.title}</h2>
            <p>
              {suggested.data.reviewInProgress
                ? 'You have a review in progress.'
                : !suggested.data.freshAvailable
                  ? 'Revisit a familiar problem. Can you explain why your solution works?'
                  : suggested.data.due
                    ? 'Some time has passed. Try remembering the idea without looking back.'
                    : suggested.data.needsPractice
                      ? (recommendation(book, suggested.lesson).reason ??
                        'You used feedback here. Try applying the idea on a different problem.')
                      : 'A different problem can show you what you remember.'}
            </p>
          </div>
          <ReviewLink lesson={suggested.lesson} session={session} />
        </div>
      )}
      {outline ? (
        <div className="grouped-path course-outline">
          <div className="outline-heading">
            <div>
              <h2>Your learning path</h2>
              {completed > 0 && (
                <p>
                  {completed} of {topics.length} {topics.length === 1 ? 'lesson' : 'lessons'} complete
                </p>
              )}
            </div>
            {workshop && (
              <a href={toolHref(course, workshop)}>
                {workshop.label} <ArrowRight size={17} aria-hidden />
              </a>
            )}
          </div>
          <LessonGroups results={knownConcepts} current={lesson.id} book={book} />
        </div>
      ) : (
        <Path current={lesson.id} book={book} />
      )}
    </div>
  )
}
