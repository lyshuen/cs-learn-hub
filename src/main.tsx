import {
  type CSSProperties,
  lazy,
  StrictMode,
  Suspense,
  useEffect,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
} from 'react'
import { createRoot } from 'react-dom/client'
import { Course, MoreLessons, useCourse } from './app/Course'
import { CoursePicker } from './app/CoursePicker'
import { courseRoute, resumeLink } from './app/courseRoute'
import { Data } from './app/Data'
import type { Browse } from './app/Explore'
import './ui/hub.css'
import { followsHere } from './app/LessonEvidence'
import { LessonPage } from './app/LessonPage'
import { Postcard } from './app/Postcard'
import { useBook } from './app/useBook'
import { Glyph } from './art/Glyph'
import { type CourseId, courses, hasUnlisted } from './curriculum/courses'
import { foundations } from './curriculum/foundations'
import type { ReviewFilters } from './progress/history'
import { returning } from './progress/navigation'
import './ui/theme.css'
import './ui/representations.css'
import './ui/review.css'
import './ui/contrast.css'

function PreviewUnavailable() {
  const { course, resume } = useCourse()
  return (
    <section className="summary">
      <h1>Author preview is unavailable</h1>
      <p className="lead">
        We couldn’t load the preview tools. You can still use the lessons in this tab.
      </p>
      <div className="actions">
        <a className="primary" href={resume}>
          Return to learning
        </a>
        <a className="secondary" href={`${courses[course].prefix}/data`}>
          Back up your work
        </a>
      </div>
    </section>
  )
}
export function HubNav({ page }: { page: string }) {
  return (
    <nav className="hub-nav" aria-label="Learning hub">
      {[
        ['hub', 'Home'],
        ['courses', 'Courses'],
        ['roadmaps', 'Roadmaps'],
        ['dashboard', 'My learning'],
      ].map(([id, label]) => (
        <a key={id} href={'#/' + id} aria-current={id === page ? 'page' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  )
}
const Author = lazy(() => import('./app/Author').catch(() => ({ default: PreviewUnavailable })))
const About = lazy(() =>
  import('./app/About').catch(() => ({
    default: function AboutUnavailable() {
      const { resume } = useCourse()
      return (
        <section className="summary">
          <h1>About CS Learn Hub</h1>
          <p className="lead">
            This is an independent practice site. Reconnect and reload for full credits.
          </p>
          <a className="primary" href={resume}>
            Return to learning
          </a>
        </section>
      )
    },
  })),
)

function subscribeRoute(changed: () => void) {
  const route = () => {
    changed()
    window.scrollTo(0, 0)
    document.querySelector('main')?.focus({ preventScroll: true })
  }
  window.addEventListener('hashchange', route)
  return () => window.removeEventListener('hashchange', route)
}
const currentRoute = () => location.hash
const pageNames = new Map([
  ['hub', 'Home'],
  ['courses', 'Courses'],
  ['roadmaps', 'Learning roadmaps'],
  ['dashboard', 'My learning'],
  ['explore', 'Explore'],
  ['lab', 'Pixel postcard'],
  ['letters', 'Inside a letter'],
  ['patterns', 'Draw with code'],
  ['studio', 'Pocket studio'],
  ['workshop', 'Python workshop'],
  ['review', 'Review'],
  ['data', 'My data'],
  ['about', 'About'],
  ['author', 'Author preview'],
  ['pause', 'Pause'],
])

function App() {
  const session = useBook()
  const { book, act, warning, editCard, library, activate, arrive, landing } = session
  // Keep the last search across navigation in this tab only.
  const [searches, remember] = useState<Partial<Record<CourseId, Browse>>>({})
  const [filters, rememberFilters] = useState<Partial<Record<CourseId, ReviewFilters>>>({})
  const [failed, setFailed] = useState(false)
  const hash = useSyncExternalStore(subscribeRoute, currentRoute)
  const { course, page, id, taskId } = courseRoute(hash, landing.last)
  const { prefix, home: overview, first, theme, name } = courses[course]
  const style = theme ? ({ '--course-accent': theme } as CSSProperties) : undefined
  const path = library.paths?.[course] ?? library
  const { byId, lessons } = path
  const resume = resumeLink(course, book, library.paths?.[course].byId)
  const explore = ['explore', 'lab', 'studio', 'patterns', 'letters', 'workshop', 'tools'].includes(page)
  const target = id || (page ? book.last : landing.last) || first
  const lesson = byId.get(target) ?? lessons[0]
  const home = page === 'home' || (!page && landing.home)
  const portal = ['hub', 'courses', 'dashboard', 'roadmaps'].includes(page)
  const opening =
    !page &&
    !home &&
    course === 'cs50x' &&
    lesson.id === 'bits' &&
    landing.mode !== 'review' &&
    !book.runs.bits?.complete &&
    (!book.runs.bits || book.runs.bits.taskId === 'beacon')
  const wantsFull =
    portal ||
    home ||
    (!page && landing.lookup) ||
    (hasUnlisted && page === 'missing') ||
    (explore && page !== 'lab') ||
    ['data', 'review', 'author'].includes(page) ||
    (course !== 'cs50x' && !['about', 'pause'].includes(page)) ||
    ((!page || page === 'learn' || page === 'practice') && !byId.has(target))
  const pending = library === foundations && wantsFull
  useEffect(() => {
    if (!pending || failed) return
    let live = true
    Promise.all([import('./curriculum'), import('./ui/Advanced')]).then(
      ([full, panels]) => {
        if (live) activate({ ...full, panels })
      },
      () => {
        if (live) setFailed(true)
      },
    )
    return () => {
      live = false
    }
  }, [pending, failed, activate])
  const practice = page === 'practice' || (!home && !page && landing.mode === 'review')
  const review = page === 'review' || practice
  const mode = practice ? 'review' : 'learn'
  const missing =
    page === 'missing' || (!!id && ['learn', 'practice', 'author'].includes(page) && !byId.has(id))
  useLayoutEffect(() => {
    arrive(hash, pending, pending ? failed : missing)
  }, [arrive, hash, pending, failed, missing])
  const topic = path.knownConcepts.find((c) => c.id === lesson.id)?.title
  const title =
    pending && page !== 'data'
      ? failed
        ? 'Lessons unavailable'
        : 'Opening lessons'
      : missing
        ? 'Lesson unavailable'
        : home
          ? 'Home'
          : ((page === 'tools'
              ? (library.panels?.courses[course].tools?.find((t) => t.id === id)?.label ?? 'Workshop')
              : pageNames.get(page)) ?? (practice ? `Review · ${topic}` : topic))
  useEffect(() => {
    document.title = `${title}${course === 'cs50x' ? '' : ` · ${name}`} · CS Learn Hub`
  }, [title, course, name])
  useEffect(() => {
    if (page === 'data') {
      remember({})
      rememberFilters({})
    }
  }, [page])
  return (
    <>
      <button
        type="button"
        className="skip"
        onClick={(e) => {
          e.preventDefault()
          document.querySelector('main')?.focus()
        }}
      >
        Skip to main content
      </button>
      <header
        className={'header hub-header' + (portal ? ' hub-only' : '')}
        style={style}
        data-themed={theme ? '' : undefined}
      >
        <div className="shell hub-top">
          <a className="brand" href={portal ? '#/hub' : overview}>
            <img alt="" width="38" height="38" src="/mark.svg" />
            CS Learn Hub
          </a>
          <HubNav page={page} />
          <a className="device" href={`${prefix}/data`}>
            <Glyph name="HardDrive" size={18} />
            {warning ? 'Memory only' : 'On this device'}
            <span className="sr-only"> · My data</span>
          </a>
        </div>
        {!portal && (
          <div className="shell header-inner hub-tools">
            <div className="course-brand">
              <CoursePicker course={course} page={page} id={id} />
            </div>
            <nav className="main-nav" aria-label="Main">
              <a
                className="nav-link"
                href={resume}
                onClick={(event) => {
                  if (!home && followsHere(event) && returning(book, Date.now(), course)) {
                    event.preventDefault()
                    location.hash = overview
                  }
                }}
                aria-current={
                  (!page || page === 'learn' || page === 'home') && !review ? 'page' : undefined
                }
              >
                <Glyph name="BookOpen" size={19} />
                Learn
              </a>
              <a
                className="nav-link"
                href={`${prefix}/explore`}
                aria-current={explore ? 'page' : undefined}
              >
                <Glyph name="Compass" size={19} />
                Explore
              </a>
              <a
                className="nav-link"
                href={`${prefix}/review`}
                aria-current={review ? 'page' : undefined}
              >
                <Glyph name="History" size={19} />
                Review
              </a>
            </nav>
          </div>
        )}
      </header>
      <Course.Provider
        value={{ ...(page === 'data' ? library : path), course, resume, panels: library.panels }}
      >
        <main
          style={style}
          data-themed={theme ? '' : undefined}
          id="main"
          className="shell"
          tabIndex={-1}
        >
          {warning && (
            <p role="status" className="note notice">
              {warning}
              {page !== 'data' && (
                <>
                  {' '}
                  <a href={`${prefix}/data`}>My data</a>
                </>
              )}
            </p>
          )}
          {pending && page !== 'data' ? (
            <MoreLessons book={book} failed={failed} saved={!warning} />
          ) : missing ? (
            <section className="summary">
              <h1>
                {page === 'missing'
                  ? 'This course or page is unavailable'
                  : 'We couldn’t find that lesson'}
              </h1>
              <p className="lead">
                This link may be out of date. Find the topic by name or return to your last activity.
              </p>
              <div className="actions">
                <a href={`${prefix}/explore`} className="primary">
                  Find a lesson
                </a>
                <a href={resume} className="secondary">
                  Return to learning
                </a>
              </div>
            </section>
          ) : portal && library.panels ? (
            <library.panels.HubPage page={page} id={id} session={session} />
          ) : home && library.panels ? (
            <library.panels.Home session={session} />
          ) : page === 'about' ? (
            <Suspense fallback={<p role="status">Opening credits…</p>}>
              <About />
            </Suspense>
          ) : page === 'data' ? (
            <Data session={session} failed={failed} />
          ) : page === 'review' && library.panels ? (
            <library.panels.Review
              hash={hash}
              session={session}
              filters={filters[course]}
              remember={(next) => rememberFilters({ ...filters, [course]: next })}
            />
          ) : page === 'pause' ? (
            <section className="summary">
              <h1>A good place to pause</h1>
              <p className="lead">
                {warning
                  ? 'Keep this tab open to keep your work.'
                  : 'Your place is saved in this browser. Return whenever you feel curious.'}
              </p>
              <a className="back" href={`${prefix}/explore`}>
                Browse the path
              </a>
            </section>
          ) : page === 'author' ? (
            <Suspense fallback={<p role="status">Opening author preview…</p>}>
              <Author key={hash} lesson={lesson} taskId={taskId} />
            </Suspense>
          ) : page === 'letters' && library.panels ? (
            <library.panels.Letters />
          ) : page === 'patterns' && library.panels ? (
            <library.panels.Patterns session={session} />
          ) : page === 'studio' && library.panels ? (
            <library.panels.Workshop key={hash} session={session} id={id} />
          ) : page === 'workshop' && course === 'cs50p' && library.panels ? (
            <library.panels.PythonWorkshop key={hash} session={session} id={id} taskId={taskId} />
          ) : page === 'tools' && library.panels ? (
            <library.panels.PluginWorkshop key={hash} session={session} id={id} />
          ) : page === 'lab' ? (
            <Postcard value={book.postcard} onEdit={editCard} />
          ) : explore && library.panels ? (
            <library.panels.Explore
              key={hash}
              book={book}
              area={id}
              browse={searches[course]}
              remember={(next) => remember({ ...searches, [course]: next })}
            />
          ) : (
            <LessonPage
              opening={opening}
              key={lesson.id + mode}
              session={session}
              mode={mode}
              lesson={lesson}
              book={book}
              dispatch={(action) => act(lesson, action, mode)}
            />
          )}
        </main>
      </Course.Provider>
      <footer className="shell footer">
        <span>CS Learn Hub · Free to learn at your own pace</span>
        <a href="/practice/">Practice questions</a>
        <a href={`${prefix}/data`}>My data</a>
        <a href={`${prefix}/about`}>About &amp; credits</a>
        <a href={`#/author/${course !== 'cs50x' && !library.paths ? first : lesson.id}`}>
          Author preview
        </a>
      </footer>
    </>
  )
}
const root = document.querySelector('#root')
if (root)
  createRoot(root).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
