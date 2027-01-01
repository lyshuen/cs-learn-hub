import type { Book } from '../progress/book'
import type { Task } from '../engine/types'
import { courses } from '../curriculum/fullCourses'
import { toolHref } from './courseRoute'

// Preserve the original tool links and the choice IDs in saved stopping points.
// Course authors can select their own tool per lesson, or set '*' as the default.
export function summaryAction(course: string, id: string, final: boolean, solution?: string) {
  const { tools, lessonTools, completion } = courses[course]
  if ((final || (course === 'cs50x' && id === 'studio')) && completion) {
    if (course === 'cs50p' && completion.href === '#/cs50p/workshop/project')
      return { href: completion.href, label: 'Open Python workshop', choice: 'python-workshop' }
    return { ...completion, choice: completion.href === '#/studio' ? 'workshop' : 'completion' }
  }
  const tool = tools?.find((t) => t.id === (lessonTools?.[id] ?? lessonTools?.['*']))
  if (!tool) return
  const href = toolHref(course, tool)
  if (course === 'cs50p' && href === '#/cs50p/workshop')
    return {
      href: solution ?? href,
      label: solution ? 'Edit your solution' : 'Try your own code',
      choice: 'python-workshop',
    }
  if (course === 'cs50x' && href === '#/studio')
    return { href, label: 'Try the studio', choice: 'workshop' }
  if (course === 'cs50x' && href === '#/lab')
    return { href, label: 'Make a postcard', choice: 'postcard' }
  return { href, label: tool.label, choice: tool.id }
}

// Workshop links arrive with the full course. The six opening lessons do not
// need to know which editors or project milestones another course supports.
export function solutionLink(course: string, id: string, task: Task, book: Book) {
  const a = task.activity
  if (course !== 'cs50p' || !courses[course].tools?.some((t) => t.href === '#/cs50p/workshop')) return
  if (a.kind !== 'pyLab' && !(a.kind === 'plugin' && a.tool === 'practice')) return
  if (
    book.attempts.some(
      (t) => t.ok && t.conceptId === id && t.taskId === task.id && t.version === task.version,
    )
  )
    return `#/cs50p/workshop/${id}/${task.id}`
}

export function summaryLinks(course: string, id: string, final: boolean, workshop?: string) {
  const action = summaryAction(course, id, final, workshop)
  const pythonProject = course === 'cs50p' && (id === 'p-project' || id.startsWith('p-capstone-'))
  const finalTool =
    pythonProject || (final && courses[course].lessonTools?.[id])
      ? summaryAction(course, id, !final, workshop)
      : undefined
  return { action, finalTool }
}
