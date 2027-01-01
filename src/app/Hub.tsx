import { useState } from 'react'
import { Glyph } from '../art/Glyph'
import { Harbour } from '../art/Harbour'
import { courses } from '../curriculum/fullCourses'
import type { Book } from '../progress/book'
import { catalogue, info, progress, routes } from './hubData'
import '../ui/hub.css'

const pixels: Record<string, string> = {
  Binary: 'M2 2h16v11H2zM5 6h1v3H5zm4 0h2v3H9zm5 0h1v3h-1zM9 13h2v3h5v1H4v-1h5z',
  Code: 'M7 2h7v7H5v4H2V7h5zM9 5h1v1H9zM13 17H6v-6h9V7h3v6h-5zm-3-3h1v1h-1z',
  Database: 'M3 4h2V3h10v1h2v3H3zM3 9h14v3H3zm10 1h2v1h-2zM3 14h14v2h-2v1H5v-1H3zm10 1h2v1h-2z',
  Globe: 'M3 3h14v14H3zM4 7v9h12V7zm1-2h1v1H5zm3 0h1v1H8zm2 4h2v1h2v1h1v2h-3v2h-2z',
  Bot: 'M9 1h2v4h5v2h2v7h-2v2H4v-2H2V7h2V5h5zM5 8v5h10V8zm2 1h1v3H7zm5 0h1v3h-1z',
  Shield:
    'M9 2h2v1h3v1h3v8h-2v3h-2v2h-2v1H9v-1H7v-2H5v-3H3V4h3V3h3zM6 9v2h2v2h2v-2h2V9h2V7h-2v2h-2v2H8V9z',
  Chart: 'M2 17v-6h3v6zm6 0V7h3v10zm6 0V3h3v14z',
  Star: 'M9 1h2v4h2v2h6v2h-2v2h-2v6h-3v-2H8v2H5v-6H3V9H1V7h6V5h2zM7 9h1v3H7zm5 0h1v3h-1z',
  Game: 'M4 4h12v2h2v3h1v7h-4v-2H5v2H1V9h1V6h2zm1 3v2H3v2h2v2h2v-2h2V9H7V7zm8 3h2v2h-2zm2-3h2v2h-2z',
}
export function Badge({ id }: { id: string }) {
  const { glyph, colour } = info(id)
  return (
    <span className="hub-badge" style={{ background: colour }}>
      <svg aria-hidden="true" viewBox="0 0 20 20" width="34" height="34" shapeRendering="crispEdges">
        <path fill="currentColor" fillRule="evenodd" d={pixels[glyph]} />
      </svg>
    </span>
  )
}
export function Track({ id, book }: { id: string; book: Book }) {
  const { completed, total } = progress(id, book)
  return (
    <span className="hub-progress">
      <progress value={completed} max={total} aria-label={courses[id].name + ' lessons completed'} />
      {completed} of {total} complete
    </span>
  )
}
function Card({ id, book, full }: { id: string; book: Book; full: boolean }) {
  const Heading = full ? 'h2' : 'h3'
  const c = courses[id],
    g = info(id),
    p = progress(id, book)
  return (
    <article className="hub-card">
      <div className="hub-line">
        <Badge id={id} />
        <strong>{c.name}</strong>
        <span>{g.level}</span>
      </div>
      <Heading>
        <a href={c.home}>{g.title}</a>
      </Heading>
      <p>{g.preview}</p>
      <details>
        <summary>Before you start</summary>
        <p>{g.prep}</p>
      </details>
      {p.started && <Track id={id} book={book} />}
      <div className="hub-bottom">
        <span>
          <Glyph name="BookOpen" size={17} />
          {p.total} lessons
        </span>
        <a href={p.started ? p.href : c.home}>
          {p.started && p.next ? 'Continue' : 'View course'} <Glyph name="ChevronRight" size={16} />
        </a>
      </div>
    </article>
  )
}
export function Discover({ book, full = false }: { book: Book; full?: boolean }) {
  const [q, search] = useState(''),
    [subject, choose] = useState('All'),
    [level, filter] = useState('')
  const subjects = ['All', ...new Set(catalogue.map((k) => info(k).subject))]
  const results = catalogue.filter((id) => {
    const g = info(id)
    const text = [id, courses[id].name, courses[id].title, g.title, g.preview, g.subject, g.level]
      .join(' ')
      .toLowerCase()
    return (
      (!level || g.level === level) &&
      (subject === 'All' || g.subject === subject) &&
      q
        .toLowerCase()
        .trim()
        .split(/\s+/)
        .every((word) => text.includes(word))
    )
  })
  const Title = full ? 'h1' : 'h2'
  return (
    <section className="hub-box">
      <div className="hub-line hub-title">
        <Title>{full ? 'All courses' : 'Choose a course'}</Title>
        <label className="hub-search">
          <Glyph name="Compass" size={20} />
          <input
            type="search"
            aria-label="Search courses"
            placeholder="Search courses"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
      </div>
      <div className="hub-line hub-filters">
        {subjects.map((v) => (
          <button type="button" key={v} aria-pressed={v === subject} onClick={() => choose(v)}>
            {v}
          </button>
        ))}
        <select aria-label="Experience level" value={level} onChange={(e) => filter(e.target.value)}>
          <option value="">All levels</option>
          {[...new Set(catalogue.map((id) => info(id).level))].map((v) => (
            <option key={v}>{v}</option>
          ))}
        </select>
      </div>
      <p className="sr-only" role="status">
        {results.length} courses found
      </p>
      <div className="hub-grid">
        {results.map((id) => (
          <Card full={full} key={id} id={id} book={book} />
        ))}
      </div>
      {!results.length && (
        <div className="hub-empty">
          No courses match these filters.{' '}
          <button
            type="button"
            onClick={() => {
              search('')
              choose('All')
              filter('')
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </section>
  )
}
export function Welcome({ book }: { book: Book }) {
  const started = catalogue.some((id) => progress(id, book).started)
  return (
    <>
      <section className="hub-cover">
        <div>
          <h1>Learn computer science by doing.</h1>
          <p>
            Free interactive courses, from your first line of code to your own game. No account needed.
          </p>
          <div className="hub-line">
            <a className="primary" href={started ? '#/dashboard' : '#/learn/bits'}>
              {started ? 'Continue learning' : 'Try a first lesson'}
            </a>
            <a href="#/roadmaps">Find your path</a>
          </div>
        </div>
        <div>
          <Harbour signal={13} sent={true} />
        </div>
      </section>
      <Discover book={book} />
    </>
  )
}
export function Roadmaps({ book, id }: { book: Book; id?: string }) {
  const route = routes.find((r) => r.id === id) ?? routes[0]
  if (!route) return <a href="#/courses">Browse courses</a>
  const next = route.steps.find(([key]) => progress(key, book).completed < progress(key, book).total)
  return (
    <section className="hub-box">
      <h1>Learning roadmaps</h1>
      <p>
        Choose a goal. Start anywhere and skip what you already know. Your course progress counts across
        paths.
      </p>
      <nav className="hub-filters hub-line" aria-label="Learning goals">
        {routes.map((r) => (
          <a href={'#/roadmaps/' + r.id} key={r.id} aria-current={r === route ? 'page' : undefined}>
            {r.title}
          </a>
        ))}
      </nav>
      <div className="hub-split">
        <section className="hub-aside">
          <h2>{route.title}</h2>
          <p>{route.intro}</p>
          <p>
            {route.steps.length} courses ·{' '}
            {route.steps.reduce((n, [k]) => n + progress(k, book).total, 0)} lessons
          </p>
          {next ? (
            <a className="primary" href={progress(next[0], book).href}>
              Next up · {courses[next[0]].name}
            </a>
          ) : (
            <strong>Path complete</strong>
          )}
        </section>
        <ol className="hub-road">
          {route.steps.map(([key, why], i) => (
            <li key={key}>
              <span>{i + 1}</span>
              <div>
                <h3>
                  <a href={courses[key].home}>{info(key).title}</a>
                </h3>
                <p>{why}</p>
                <Track book={book} id={key} />
              </div>
              <Badge id={key} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
