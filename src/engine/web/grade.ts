import type { Feedback } from '../types'
import type { LiveCheck } from '../plugin'
import type { PageLab, ScriptLab, ButtonLab } from './model'
import { pageWorker, scriptWorker } from './preview/client'
import { inspectPage } from './preview/frame'
import type { Surface } from './preview/parse'
import type { JSOutput, JSRequest } from './preview/js'
export function pageFor(lab: PageLab, answer: string) {
  return {
    html: lab.kind === 'html' ? answer : lab.html,
    css: lab.css + (lab.kind === 'css' ? `\n${answer}` : ''),
  }
}
export function requestJS(lab: ScriptLab | ButtonLab, code: string): JSRequest {
  if (lab.kind === 'js') return { code, fn: lab.fn, calls: lab.cases }
  return {
    code,
    page: { html: lab.html, css: lab.css },
    sequences: lab.trials.map((t) => t.clicks.map((id) => ({ id }))),
  }
}
export function judgeJS(lab: ScriptLab | ButtonLab, out: JSOutput, hint: string, why: string): Feedback {
  if (out.problem) return { ok: false, message: out.problem }
  if (lab.kind === 'js') {
    const i = lab.cases.findIndex(([, expected], n) => out.values?.[n] !== JSON.stringify(expected))
    if (i !== -1)
      return {
        ok: false,
        message: `Try ${lab.fn}(${lab.cases[i][0].map((v) => JSON.stringify(v)).join(', ')}). ${hint}`,
      }
  } else {
    for (const [i, t] of lab.trials.entries()) {
      const el = out.screens?.[i]?.find((e) => e.id === t.id)
      if (
        !el ||
        (t.text !== undefined && el.text !== t.text) ||
        (t.disabled !== undefined && el.disabled !== t.disabled) ||
        (t.hidden !== undefined && el.hidden !== t.hidden)
      ) {
        const actions = t.clicks.length ? `after ${t.clicks.join(' → ')}` : 'before the first click'
        return { ok: false, message: `Look at #${t.id} ${actions}. ${hint}` }
      }
    }
  }
  return { ok: true, message: why }
}

export function webCheck(lab: PageLab | ScriptLab | ButtonLab, why: string, hint: string): LiveCheck {
  if (lab.kind === 'html' || lab.kind === 'css')
    return {
      worker: pageWorker,
      request: (code) => pageFor(lab, code),
      feedback: (result) => inspectPage(lab, result as Surface, why, hint),
    }
  const script = lab as ScriptLab | ButtonLab
  return {
    worker: scriptWorker,
    request: (code) => requestJS(script, code),
    feedback: (result) => judgeJS(script, result as JSOutput, hint, why),
  }
}
