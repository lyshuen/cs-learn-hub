import { courses, type Course } from '../curriculum/fullCourses'
import { coursePlugins } from '../curriculum/pluginIndex'
import { accepts, type PluginActivity, type PluginExercise, validFeedback } from './plugin'
import type { Task } from './types'

export function pluginFor(course: string, tool: string) {
  if (Object.hasOwn(coursePlugins, course)) return coursePlugins[course].find((p) => p.id === tool)
}

export function exerciseFor(a: PluginActivity): PluginExercise {
  const tasks = pluginFor(a.course, a.tool)?.exercises
  if (!tasks || !Object.hasOwn(tasks, a.exercise)) {
    throw new Error(`Missing plugin exercise ${a.course}/${a.tool}/${a.exercise}`)
  }
  return tasks[a.exercise]
}

export function isLive(task: Task) {
  return task.activity.kind === 'plugin' && !!exerciseFor(task.activity).live
}

export function pluginVersion(course: string, tool: string) {
  const plugin = pluginFor(course, tool)
  return plugin?.workshop && courses[course]?.tools?.some((t) => t.id === tool && !t.href)
    ? plugin.version
    : undefined
}

export function validPluginDraft(course: string, tool: string, answer: string) {
  return accepts(pluginFor(course, tool)?.workshop, answer)
}

export function checkPlugin(a: PluginActivity, answer: string) {
  const exercise = exerciseFor(a)
  if (exercise.live) throw new Error('A live exercise needs a worker result.')
  if (!accepts(exercise, answer)) return { ok: false, message: 'Check the answer format.' }
  const feedback = exercise.check(answer)
  if (!validFeedback(feedback)) throw new Error('Missing plugin feedback.')
  return feedback
}

/** Validate code references without starting the browser runtime during a build. */
export function pluginIssues(
  registry = coursePlugins,
  definitions: Record<string, Pick<Course, 'tools'>> = courses,
) {
  const errors: string[] = []
  const id = /^[a-z][a-z0-9-]{0,100}$/
  for (const [course, definition] of Object.entries(definitions)) {
    if (Object.hasOwn(registry, course) && !Array.isArray(registry[course])) {
      errors.push(`${course}/plugins.ts must export an array of course plugins`)
      continue
    }
    const plugins = Object.hasOwn(registry, course) ? registry[course] : []
    const workshops = (definition.tools ?? []).filter((tool) => !tool.href)
    for (const tool of workshops)
      if (!plugins.some((p) => p?.id === tool.id && p.workshop))
        errors.push(`${course}/${tool.id} needs a workshop plugin or an explicit link`)
    const seen = new Set<string>()
    for (const plugin of plugins) {
      if (!plugin || typeof plugin.id !== 'string') {
        errors.push(`${course}/plugins.ts contains a plugin without an ID`)
        continue
      }
      const key = `${course}/${plugin.id}`
      if (!id.test(plugin.id) || Object.hasOwn(Object.prototype, plugin.id) || seen.has(plugin.id))
        errors.push(`Invalid or duplicate tool ${key}`)
      seen.add(plugin.id)
      if (!Number.isSafeInteger(plugin.version) || plugin.version < 1)
        errors.push(`${key} needs a positive version`)
      if (plugin.editor !== undefined && typeof plugin.editor !== 'function')
        errors.push(`${key} needs an editor loader`)
      if (plugin.scene !== undefined && typeof plugin.scene !== 'function')
        errors.push(`${key} needs a scene loader`)
      if (plugin.workshop && !workshops.some((t) => t.id === plugin.id))
        errors.push(`${key} needs a matching tool without an href in course.json`)
      if (plugin.workshop && !accepts(plugin.workshop, plugin.workshop.starter))
        errors.push(`${key} cannot restore the workshop starter`)
      if (!plugin.workshop && !Object.keys(plugin.exercises ?? {}).length)
        errors.push(`${key} needs a workshop or exercises`)
      for (const [name, e] of Object.entries(plugin.exercises ?? {})) {
        if (
          !e ||
          !id.test(name) ||
          Object.hasOwn(Object.prototype, name) ||
          !accepts(e, e.starter) ||
          !accepts(e, e.example) ||
          e.example === e.starter ||
          (e.describe !== undefined && typeof e.describe !== 'function') ||
          (e.instructions !== undefined &&
            (typeof e.instructions !== 'string' || !e.instructions.trim())) ||
          (e.live
            ? !!e.check ||
              [e.live.worker, e.live.request, e.live.feedback].some((fn) => typeof fn !== 'function')
            : typeof e.check !== 'function')
        )
          errors.push(`${key}/${name} needs valid drafts and one grading method`)
      }
    }
  }
  return errors
}
