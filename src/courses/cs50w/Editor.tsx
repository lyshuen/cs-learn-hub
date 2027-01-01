import { lazy, Suspense } from 'react'
import type { EditorProps } from '../../engine/plugin'
import { assignmentFor } from './catalog'
import { language } from './model'
import { Code } from './Code'
import '../../engine/web/studio.css'

const Portfolio = lazy(() => import('./Portfolio'))
export default function Editor(props: EditorProps) {
  const { exercise, answer, locked, change } = props
  if (!exercise)
    return (
      <Suspense fallback={<p role="status">Opening your portfolio…</p>}>
        <Portfolio {...props} />
      </Suspense>
    )
  const { t } = assignmentFor(exercise)
  return (
    <Code
      key={exercise}
      label={language[t.lab.kind]}
      starter={t.starter}
      value={answer}
      locked={locked}
      lab={t.lab}
      onChange={change}
    />
  )
}
