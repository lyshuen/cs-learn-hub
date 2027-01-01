import { casebook } from './projectDraft'
import { drills } from './practice'
import type { CoursePlugin, PluginExercise } from '../../engine/plugin'
import type { Feedback } from '../../engine/types'
import { assignments } from './catalog'
import { worker } from '../../engine/sql/client'
import { decode, encode, findingFor } from './findings'
import { limit } from './model'
import { blueprint, pack, unpack } from './notebook'

const exercises: Record<string, PluginExercise> = {}
for (const [key, { lesson, lead }] of assignments) {
  const closing = lead === lesson.steps[2]
  const finding = findingFor(key)
  exercises[key] = {
    starter: encode(finding, lead.starter),
    example: encode(finding, lead.answer, finding?.answer),
    valid: (answer) => {
      const draft = decode(finding, answer)
      return !!draft && draft.sql.length <= limit
    },
    instructions: lesson.note,
    describe: (answer) => {
      const draft = decode(finding, answer)
      const decision = draft && finding?.choices[draft.choice]?.[0]
      return [draft?.sql.trim() || 'Empty SQL editor', decision].filter(Boolean).join(' · ')
    },
    live: {
      worker,
      request: (answer) => {
        const draft = decode(finding, answer)
        if (!draft) throw new Error('Invalid SQL draft')
        return { file: lesson.file, lead, sql: draft.sql, check: true, finding, choice: draft.choice }
      },
      feedback: (result) => {
        const feedback = result as Feedback
        if (closing && lesson.clue && feedback.ok)
          return { ok: true, message: `${feedback.message} ${lesson.clue}` }
        return feedback
      },
    },
  }
}

export default [
  {
    id: 'desk',
    version: 1,
    editor: () => import('./Editor'),
    scene: () => import('./CaseFile'),
    workshop: { starter: pack('new', blueprint), valid: (answer) => !!unpack(answer) },
    exercises,
  },
  {
    id: 'inquiry',
    version: 1,
    editor: () => import('./PracticeEditor'),
    scene: () => import('./PracticeScene'),
    exercises: Object.fromEntries([...drills].map(([id, t]) => [id, t.exercise])),
  },
  { id: 'casebook', version: 1, editor: () => import('./Casebook'), workshop: casebook },
] satisfies CoursePlugin[]
