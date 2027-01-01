import type { Activity, Task } from '../engine/types'
export interface Exercise<A extends Activity> {
  id: string
  role?: Task['role']
  title: string
  prompt: string
  activity: A
  action: string
  hint: string
  guide: string
  worked: string
  explain: string
  insight: string
  version?: number
}

export function task<A extends Activity>(e: Exercise<A>): Task {
  // Some labs already start the explanation with the complete displayed answer.
  const rest = e.explain.slice(e.worked.length)
  const includesAnswer = e.explain.startsWith(e.worked) && (!rest || /^(?: — |\.($| ))/.test(rest))
  const solution = includesAnswer ? e.explain : `${e.worked} ${e.explain}`
  return {
    id: e.id,
    version: e.version ?? 1,
    role: e.role ?? 'review',
    title: e.title,
    prompt: e.prompt,
    action: e.action,
    activity: e.activity,
    hints: [e.hint, e.guide, solution],
    explanation: e.explain,
    insight: e.insight,
  }
}
