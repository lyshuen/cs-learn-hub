import { ArrowRight, Search, Shuffle } from 'lucide-react'
import { useRef, useState } from 'react'
import { Icon } from '../art/Icon'
import { areas as allAreas, type Concept } from '../curriculum/catalogue'
import { courses } from '../curriculum/fullCourses'
import { findLessons, questionFor } from '../curriculum/questions'
import type { Book } from '../progress/book'
import { lessonState } from '../progress/navigation'
import { useCourse } from './Course'
import { toolHref } from './courseRoute'
import { lessonAction } from './lessonAction'
import { LessonLink } from './Path'
import '../ui/explore.css'

export type Browse = { source?: string; subject: string; show: string; query: string }

const toolIcons: Record<string, string> = {
  '#/lab': 'pixels',
  '#/letters': 'codes',
  '#/patterns': 'c-branch',
  '#/studio': 'studio',
  '#/cs50p/workshop': 'p-project',
}

export function Explore({
  book,
  area,
  browse,
  remember,
}: {
  book: Book
  area?: string
  browse?: Browse
  remember: (next: Browse) => void
}) {
  const { knownConcepts, byId, course } = useCourse()
  const areas = allAreas.filter((area) => area.course === course)
  const { name, layout, tools, labels, first } = courses[course]
  const values =
    browse && browse.source === area
      ? browse
      : { source: area, subject: areas.find((a) => a.id === area)?.id ?? '', show: '', query: '' }
  const { query, show, subject } = values
  function filter(changes: Partial<Browse>) {
    remember({ ...values, ...changes })
    setIndex(undefined)
  }
  const [index, setIndex] = useState<number>()
  const input = useRef<HTMLInputElement>(null)
  const results = findLessons(knownConcepts, byId, book, { query, area: subject, show })
  const idea = index !== undefined ? results[index] : undefined
  const suggested = idea && lessonState(book, idea.id)
  const filtered = !!(query || subject || show)
  function clear() {
    filter({ subject: '', query: '', show: '' })
    input.current?.focus()
  }
  function pick() {
    if (!results.length) return
    setIndex(
      index === undefined ? Math.floor(Math.random() * results.length) : (index + 1) % results.length,
    )
  }
  return (
    <div className={`page discover${layout === 'compact' ? '' : ' grouped-path'}`}>
      <div className="explore-intro">
        <div>
          <h1>Explore {name}</h1>
          <p className="lead">{labels?.explore ?? 'Start with any question. You can always go back.'}</p>
        </div>
        {!!tools?.length && (
          <nav aria-label="Try your own idea" className="creative">
            {tools.map((tool) => {
              const href = toolHref(course, tool)
              const icon = toolIcons[href] ?? (course === 'cs50p' ? 'p-files' : first)
              return (
                <a key={tool.id} href={href}>
                  <Icon id={icon} />
                  {tool.label}
                </a>
              )
            })}
          </nav>
        )}
      </div>
      <search aria-label="Lessons">
        <label className="find">
          <span className="sr-only">Find lessons</span>
          <Search size={19} aria-hidden />
          <input
            ref={input}
            type="search"
            placeholder="Search lessons or ideas"
            value={query}
            maxLength={100}
            onChange={(e) => filter({ query: e.target.value })}
          />
        </label>
        <select
          aria-label="Subject"
          value={subject}
          onChange={(e) => filter({ subject: e.target.value })}
        >
          <option value="">All subjects</option>
          {areas.map((a) => (
            <option key={a.id} value={a.id}>
              {a.title}
            </option>
          ))}
        </select>
        <select
          aria-label="Show lessons"
          value={show}
          onChange={(e) => filter({ show: e.target.value })}
        >
          <option value="">All lessons</option>
          <option value="short">5–6 min</option>
          <option value="new">Unstarted</option>
          <option value="started">In progress</option>
          <option value="complete">Complete</option>
        </select>
        <button
          className="secondary pick-question"
          type="button"
          disabled={!results.length}
          onClick={pick}
        >
          <Shuffle size={18} aria-hidden />
          Pick a question
        </button>
      </search>
      <div className="found">
        <p role="status">
          {results.length
            ? `${results.length} ${results.length === 1 ? 'lesson' : 'lessons'}`
            : 'No lessons match. Try a different word or subject.'}
        </p>
        {filtered && (
          <button type="button" onClick={clear}>
            Clear filters
          </button>
        )}
      </div>
      <div aria-live="polite" aria-atomic="true">
        {idea && (
          <section className="invitation" aria-label="Suggested question">
            <Icon id={idea.id} />
            <div>
              <strong>
                {idea.title} · {byId.get(idea.id)?.minutes} min
              </strong>
              <h2>{questionFor(idea.id)}</h2>
              <p>{idea.outcome}.</p>
            </div>
            <a href={`#/learn/${idea.id}`} className="primary">
              {suggested && lessonAction(suggested, 'Try it')}
              <ArrowRight size={18} aria-hidden />
            </a>
          </section>
        )}
      </div>
      <LessonGroups results={results} book={book} />
    </div>
  )
}

export function LessonGroups({
  results,
  book,
  current,
}: {
  results: Concept[]
  book: Book
  current?: string
}) {
  const { course } = useCourse()
  return (
    <>
      {allAreas
        .filter((a) => a.course === course)
        .map((a) => {
          const topics = results.filter((t) => t.area === a.id)
          return (
            topics.length > 0 && (
              <section key={a.id} aria-labelledby={`area-${a.id}`}>
                <div className="path-head">
                  <h2 id={`area-${a.id}`}>
                    {courses[course].layout !== 'compact' && a.label !== a.title && (
                      <small>{a.label}</small>
                    )}
                    {a.title}
                  </h2>
                  {a.url && (
                    <a href={a.url}>
                      {courses[course].name} source<span className="sr-only"> for {a.title}</span>
                    </a>
                  )}
                </div>
                <div className="path">
                  {topics.map((topic) => (
                    <LessonLink
                      book={book}
                      topic={topic}
                      key={topic.id}
                      current={current}
                      question={current ? undefined : questionFor(topic.id)}
                    />
                  ))}
                </div>
              </section>
            )
          )
        })}
    </>
  )
}
