import { lazy, Suspense } from 'react'
import type { EditorProps } from '../../engine/plugin'
import Editor from './Editor'
const Sandbox = lazy(() => import('./Sandbox'))
export default function Panel(props: EditorProps) {
  return props.exercise ? (
    <Editor {...props} />
  ) : (
    <Suspense fallback={<p>Opening Security Sandbox…</p>}>
      <Sandbox {...props} />
    </Suspense>
  )
}
