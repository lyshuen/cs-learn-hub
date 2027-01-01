import { type MouseEvent, useEffect, useLayoutEffect, useRef } from 'react'
import { Glyph } from '../art/Glyph'
import { Icon } from '../art/Icon'
import { courses } from '../curriculum/courses'
import type { Lesson } from '../engine/types'
import type { Action, Book } from '../progress/book'
import { Puzzle, Scene } from '../ui/Puzzle'
import { SignalLab } from '../ui/Switches'
import { useCourse } from './Course'
import { Achievement, followsHere, ReviewLink } from './LessonEvidence'
import { Path } from './Path'
import { Practice } from './Practice'
import type { Session } from './useBook'

const roleNames = { explore: 'Try it', guide: 'Practise', challenge: 'On your own', review: 'Review' }

export function LessonPage({
  lesson,
  book,
  dispatch,
  session,
  opening,
  mode = 'learn',
}: {
  opening?: boolean
  mode?: 'learn' | 'preview' | 'review' | 'copy'
  session?: Session
  lesson: Lesson
  book: Book
  dispatch: (action: Action) => void
}) {
  const {
    course,
    after,
    areas,
    panels,
    knownConcepts: concepts,
    actions: { currentRun },
  } = useCourse()
  const { prefix, name } = courses[course]
  const reviewing = mode === 'review'
  const kind = reviewing ? 'review' : 'learn'
  const run = currentRun(book, lesson, kind)
  const follow = (href: string, choice: string) => ({
    href,
    onClick: (event: MouseEvent<HTMLAnchorElement>) => {
      if (followsHere(event)) session?.select(lesson, kind, choice, href)
    },
  })
  const concept = concepts.find((c) => c.id === lesson.id)
  const area = areas.find((a) => a.course === course && a.id === concept?.area)
  const available = reviewing ? lesson.reviews : lesson.steps
  const index = available.findIndex((s) => s.id === run.taskId)
  const task = available[index]
  const Form = task.activity.kind === 'plugin' && panels ? panels.PluginForm : 'form'
  const solved = !!run.feedback?.ok
  const change = (answer: string) => dispatch({ type: 'edit', answer })
  const title = useRef<HTMLHeadingElement>(null)
  const feedback = useRef<HTMLDivElement>(null)
  const showFeedback = useRef<'hint' | 'check' | null>(null)
  // Move focus as the submitted answer renders. Waiting for another frame
  // can steal it back from the learner's next edit.
  useLayoutEffect(() => {
    const intent = showFeedback.current
    showFeedback.current = null
    if (!intent || (intent === 'check' && !run.feedback)) return
    feedback.current?.scrollIntoView({ block: 'nearest' })
    if (intent === 'check') feedback.current?.focus({ preventScroll: true })
  }, [run])
  const previous = useRef(run.taskId)
  useEffect(() => {
    if (previous.current !== run.taskId || run.complete) {
      previous.current = run.taskId
      title.current?.focus({ preventScroll: true })
      window.scrollTo(0, 0)
    }
  }, [run.taskId, run.complete])
  const last = reviewing || index === lesson.steps.length - 1
  const act = (action: Action) => {
    if (action.type === 'checked') showFeedback.current = 'check'
    if (action.type === 'hint' || action.type === 'check') showFeedback.current = action.type
    dispatch(action)
  }
  const next = after(lesson.id)
  const workshop = session && solved ? panels?.solutionLink(course, lesson.id, task, book) : undefined
  const puzzle = {
    workshop,
    checked: run.tries > 0,
    showingFeedback: !!run.feedback,
    task,
    answer: run.answer,
    change,
    solved,
    help: run.help,
  }
  if (run.complete) {
    // Before the catalogue arrives, only the six opening experiments are available.
    const { action, finalTool } = panels?.summaryLinks(course, lesson.id, !next, workshop) ?? {
      action:
        lesson.id === 'codes'
          ? { href: '#/letters', label: 'Inside a letter', choice: 'letters' }
          : { href: '#/lab', label: 'Make a postcard', choice: 'postcard' },
      finalTool: undefined,
    }
    return (
      <>
        <section className="summary">
          <Icon id={lesson.id} />
          <h1 ref={title} tabIndex={-1}>
            {concept?.title}
          </h1>
          <p className="lead">{lesson.takeaway}</p>
          <Achievement lesson={lesson} book={book} mode={kind} />
          <details>
            <summary>Go a little deeper</summary>
            <p>{lesson.deeper}</p>
            {area?.url && <a href={area.url}>Explore this idea in {name}</a>}
          </details>
          {lesson.independent && (
            <details>
              <summary>Try on your own · {lesson.independent.title}</summary>
              <p>{lesson.independent.prompt}</p>
              <p>
                Keep a private example, an unexpected input and an explanation of what changed. This
                optional build is self-reviewed.
              </p>
            </details>
          )}
          <h2>{lesson.bridge}</h2>
          <div className="actions">
            {next && (
              <a className="primary" {...follow(`#/learn/${next.id}`, next.id)}>
                {book.runs[next.id]?.complete ? `Revisit notes · ${next.title}` : next.title}
                <Glyph name="ArrowRight" size={18} />
              </a>
            )}
            {session && (
              <ReviewLink
                session={session}
                lesson={lesson}
                origin={kind}
                style={!next && !action ? 'primary' : 'secondary'}
              />
            )}
            {finalTool && finalTool.href !== action?.href && (
              <a className="secondary" {...follow(finalTool.href, finalTool.choice)}>
                {finalTool.label}
              </a>
            )}
            {action && (
              <a className={next ? 'secondary' : 'primary'} {...follow(action.href, action.choice)}>
                {action.label}
              </a>
            )}
            <a className="exit" {...follow(`${prefix}/pause`, 'stop')}>
              Stop here
            </a>
          </div>
          <div className="summary-tools">
            {mode === 'learn' && (
              <button
                type="button"
                className="bare"
                onClick={() => {
                  session?.select(lesson, kind, 'replay')
                  act({ type: 'replay' })
                }}
              >
                Replay lesson
              </button>
            )}
            <a className="bare" href={`${prefix}/review`}>
              Review history
            </a>
          </div>
        </section>
        {mode === 'learn' && <Path current={lesson.id} book={book} />}
      </>
    )
  }
  return (
    <>
      {!opening && mode !== 'copy' && (
        <div className="trail">
          <a href={reviewing ? `${prefix}/review` : `${prefix}/explore/${area?.id}`}>
            {reviewing ? 'Review' : area?.title}
          </a>
          <Glyph name="ChevronRight" size={16} />
          <strong>{concept?.title}</strong>
          <div className="time">
            <Glyph name="Clock3" size={17} />
            {reviewing ? 2 : lesson.minutes} min
          </div>
        </div>
      )}
      <section
        aria-labelledby="task"
        className={`experience lesson-view${opening ? ' hub-first' : ''}${['bits', 'codes', 'pixels'].includes(lesson.id) ? ' illustrated' : ''}`}
      >
        <div className="controls question">
          {' '}
          <div className="stage">
            {opening && <span>CS50x · Binary numbers · {lesson.minutes} min</span>}
            <span className="meter" aria-hidden>
              {(reviewing ? [task] : lesson.steps).map((s, i) => (
                <i key={s.id} data-active={index >= i} />
              ))}
            </span>
            <span>{mode === 'copy' ? 'Practice copy' : roleNames[task.role]}</span>
            <span className="sr-only">
              {reviewing ? 'Review' : `Step ${index + 1} of ${lesson.steps.length}`}
            </span>
          </div>
          <h1 id="task" ref={title} tabIndex={-1}>
            {task.title}
          </h1>
          <p className="prompt">{task.prompt}</p>
          {lesson.practice && task.role === 'guide' && index === 1 && (
            <p className="practice-cue">{lesson.practice.cue}</p>
          )}
          {lesson.practice && task.role === 'challenge' && !solved && (
            <Practice key={lesson.id} item={lesson.practice} />
          )}
        </div>
        <Scene {...puzzle} />
        <Form
          key={task.activity.kind === 'plugin' ? task.id : undefined}
          className="controls answers"
          aria-labelledby="task"
          onKeyDown={(e) => {
            if (
              task.activity.kind === 'maker' &&
              task.activity.mode === 'build' &&
              e.key === 'Enter' &&
              !e.nativeEvent.isComposing &&
              e.target instanceof HTMLInputElement
            )
              e.preventDefault()
          }}
          onSubmit={(e) => {
            e.preventDefault()
            if (!solved && task.activity.kind !== 'plugin') act({ type: 'check' })
          }}
        >
          <Puzzle {...puzzle} />
          <div ref={feedback} tabIndex={-1} className="response" aria-live="polite">
            {run.feedback && (
              <div className={solved ? 'success note' : 'notice note'}>
                <strong>
                  {solved ? (
                    <>
                      <Glyph name="Check" size={19} />
                      {task.insight}
                    </>
                  ) : (
                    <>
                      <Glyph name="Undo2" size={18} />
                      Try a change
                    </>
                  )}
                </strong>
                <p>{run.feedback.message}</p>
              </div>
            )}
            {run.help > 0 && !solved && (
              <div className="note hint">
                <strong>
                  <Glyph name="Lightbulb" size={18} />
                  {['', 'Hint', 'Guided step', 'Worked solution'][run.help]}
                </strong>
                <p>{task.hints[run.help - 1]}</p>
              </div>
            )}
          </div>
          {solved && task.activity.kind === 'switches' && typeof task.activity.target !== 'number' && (
            <SignalLab
              key={task.id}
              start={task.activity.start}
              target={task.activity.target}
              answer={run.answer}
            />
          )}
          <div className="actions">
            {solved ? (
              <button key="next" className="primary" type="button" onClick={() => act({ type: 'next' })}>
                {mode === 'preview' || mode === 'copy'
                  ? 'Try again'
                  : reviewing
                    ? 'Finish review'
                    : last
                      ? 'Finish lesson'
                      : 'Continue'}{' '}
                <Glyph name="ArrowRight" size={19} />
              </button>
            ) : (
              <>
                {task.activity.kind === 'plugin' ? (
                  panels && (
                    <panels.PluginSubmit key={task.id} task={task} run={run} act={act} book={book} />
                  )
                ) : (
                  <button key="check" type="submit" className="primary">
                    {task.id === 'beacon' ? (
                      <Glyph name="SendHorizontal" size={19} />
                    ) : (
                      <Glyph name="Check" size={19} />
                    )}
                    {task.action}
                  </button>
                )}
                {run.help < 3 && (
                  <button type="button" className="secondary" onClick={() => act({ type: 'hint' })}>
                    <Glyph name="Lightbulb" size={19} />
                    {['Hint', 'Guide me', 'Show solution'][run.help]}
                  </button>
                )}
              </>
            )}
          </div>
        </Form>
      </section>
      {opening && (
        <section className="hub-shortcuts">
          <h2>Explore CS Learn Hub</h2>
          <div>
            <a href="#/courses">
              <Glyph name="BookOpen" />
              Browse courses<small>Find a course by topic or level</small>
            </a>
            <a href="#/roadmaps">
              <Glyph name="Compass" />
              Choose a roadmap<small>Follow a goal from start to finish</small>
            </a>
            <a href="#/dashboard">
              <Glyph name="History" />
              My dashboard<small>Resume lessons and review work</small>
            </a>
          </div>
        </section>
      )}
      {mode === 'learn' && concept && (
        <details className="lesson-notes">
          <summary>About this lesson</summary>
          <p>{concept.outcome}.</p>
          {concept.requires.length > 0 && (
            <p>
              Helpful ideas to try first
              {concept.requires.map((id, i) => (
                <span key={id}>
                  {i === 0 ? ' · ' : ', '}
                  <a href={`#/learn/${id}`}>{concepts.find((c) => c.id === id)?.title}</a>
                </span>
              ))}
              .
            </p>
          )}
          {area?.url && (
            <a href={area.url}>
              More on {area?.title} in {name}
            </a>
          )}
        </details>
      )}
      {mode === 'learn' && <Path current={lesson.id} book={book} />}
    </>
  )
}
