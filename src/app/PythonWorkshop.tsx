import { ProjectPlanPanel } from './ProjectPlanPanel'
import { useMemo } from 'react'
import { ArrowLeft } from 'lucide-react'
import { pyLabValues } from '../engine/pyLab'
import type { Lesson } from '../engine/types'
import { starters, workshopExample } from '../engine/python/examples'
import { useCourse } from './Course'
import type { Session } from './useBook'
import { PythonEditor } from './PythonEditor'
import '../ui/pythonWorkshop.css'

const home = '#/cs50p/workshop'
const taskOf = (lesson: Lesson | undefined, id?: string) =>
  lesson && [...lesson.steps, ...lesson.reviews].find((t) => t.id === id)

export function PythonWorkshop({
  session,
  id = 'board',
  taskId,
}: {
  session: Session
  id?: string
  taskId?: string
}) {
  const { byId } = useCourse()
  const { book, editPython, warning } = session
  const key = taskId ? `${id}/${taskId}` : id
  const lesson = byId.get(id)
  const task = taskOf(lesson, taskId)
  const starter = Object.hasOwn(starters, key) ? starters[key as keyof typeof starters] : undefined
  const saved = book.python && Object.hasOwn(book.python, key) ? book.python[key] : undefined
  const initial = starter?.draft ?? (lesson && task && workshopExample(book, lesson, task))
  const draft = saved ?? initial
  const back = lesson ? `#/${task?.role === 'review' ? 'practice' : 'learn'}/${id}` : '#/cs50p'
  const solved = useMemo(() => {
    const programs = new Set<string>()
    for (const attempt of book.attempts) {
      if (!attempt.ok) continue
      const source = taskOf(byId.get(attempt.conceptId), attempt.taskId)
      if (
        source?.version === attempt.version &&
        ((source.activity.kind === 'pyLab' && pyLabValues(source.activity, attempt.answer)) ||
          (source.activity.kind === 'plugin' && source.activity.tool === 'practice'))
      )
        programs.add(`${attempt.conceptId}/${attempt.taskId}`)
    }
    return programs
  }, [book.attempts, byId])
  const copies = new Set(Object.keys(book.python ?? {}).filter((name) => name.includes('/')))
  const groups = [
    { title: 'Edited lesson copies', keys: [...copies] },
    { title: 'Solved exercises', keys: [...solved].filter((value) => !copies.has(value)) },
  ]

  if (!draft)
    return (
      <section className="summary">
        <h1>Python workshop</h1>
        <p className="lead">
          {lesson && task
            ? 'Solve this exercise first to open an editable copy of your program.'
            : 'We couldn’t find this program. Open the workshop to choose another one.'}
        </p>
        <div className="actions">
          {lesson && (
            <a className="primary" href={back}>
              Return to lesson
            </a>
          )}
          <a className="secondary" href={home}>
            Open workshop
          </a>
        </div>
      </section>
    )
  return (
    <article className="page python-workshop">
      <a className="py-return" href={back}>
        <ArrowLeft size={16} aria-hidden />
        {lesson ? (task?.role === 'review' ? 'Back to review' : 'Back to lesson') : 'CS50P'}
      </a>
      <div className="py-workshop-heading">
        <h1>Python workshop</h1>
        <label>
          Program
          <select
            value={key}
            onChange={(e) => {
              location.hash = e.target.value === 'board' ? home : `${home}/${e.target.value}`
            }}
          >
            {Object.entries(starters).map(([value, { name }]) => (
              <option key={value} value={value}>
                {name}
              </option>
            ))}
            {groups.map(
              (group) =>
                group.keys.length > 0 && (
                  <optgroup label={group.title} key={group.title}>
                    {group.keys.map((value) => {
                      const [lessonId, exercise] = value.split('/')
                      const title = taskOf(byId.get(lessonId), exercise)?.title ?? value
                      return (
                        <option key={value} value={value}>
                          {title}
                        </option>
                      )
                    })}
                  </optgroup>
                ),
            )}
          </select>
        </label>
      </div>
      <p className="lead">
        {starter?.prompt ??
          'This is a separate copy. Change the program, then run the tests to compare its output with the lesson.'}
        {task?.activity.kind === 'pyLab' &&
          task.activity.cases.length > 1 &&
          ' The starter runs example_1(). Run tests checks every example.'}
      </p>
      {key === 'project' && (
        <details className="py-project-brief">
          <summary>Plan your final project</summary>
          <ol>
            <li>
              Pick a task you care about. Describe who will use it, their input and a useful result in
              your notes below.
            </li>
            <li>
              Write a main function and at least three other functions in project.py. Give each one an
              independent job.
            </li>
            <li>
              Write a test for each helper in test_project.py. Include an empty input and a boundary
              value. Change the code until the tests pass.
            </li>
            <li>
              Try the program with someone and record what you changed. Download both files to keep
              working outside the Hub.
            </li>
          </ol>
          <p>
            This is independent practice. See{' '}
            <a href="https://cs50.harvard.edu/python/project/">CS50P’s official project requirements</a>{' '}
            for submission instructions.
          </p>
        </details>
      )}
      {key === 'project' && (
        <ProjectPlanPanel draft={draft} change={(update) => editPython(key, update)} />
      )}
      <PythonEditor
        draft={draft}
        edited={!!saved}
        canReset={!!initial}
        warning={!!warning}
        change={(update) => editPython(key, update)}
      />
    </article>
  )
}
