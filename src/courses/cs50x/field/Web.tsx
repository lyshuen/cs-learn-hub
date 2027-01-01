import { Preview, ScriptPreview } from '../../../engine/web/Preview'
import { pageFor } from '../../../engine/web/grade'
import type { PageLab, ButtonLab } from '../../../engine/web/model'
import '../../../engine/web/studio.css'
export default function Web({ lab, answer }: { lab: PageLab | ButtonLab; answer: string }) {
  return (
    <div className="ws">
      {lab.kind === 'dom' ? (
        <>
          <pre>{lab.html}</pre>
          <ScriptPreview page={lab} code={answer} />
        </>
      ) : (
        <>
          {lab.kind === 'css' && <pre>{lab.html}</pre>}
          <Preview {...pageFor(lab, answer)} />
        </>
      )}
    </div>
  )
}
