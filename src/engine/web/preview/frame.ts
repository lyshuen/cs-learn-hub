import type { PageLab } from '../model'
import type { Surface, Tree } from './parse'
import type { Feedback } from '../../../engine/types'

export const phone = 320,
  desktop = 760

// Only about:blank, sandboxed without script, navigation, popups or forms.
// Same-origin access lets the host measure geometry and collect button clicks.
export function paint(doc: Document, view: Surface) {
  // A fresh about:blank document begins in quirks mode. Initialise it once
  // with a constant shell so widths and height measurements use standards mode.
  if (doc.compatMode !== 'CSS1Compat') {
    doc.open()
    doc.write('<!doctype html><html lang="en"><head></head><body></body></html>')
    doc.close()
  }
  const csp = doc.createElement('meta')
  csp.httpEquiv = 'Content-Security-Policy'
  csp.content = "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'"
  const style = doc.createElement('style')
  style.textContent = view.css
  doc.documentElement.lang = 'en'
  const title = doc.createElement('title')
  title.textContent = 'Web Studio preview'
  doc.head.replaceChildren(csp, title, style)
  function node(t: Tree): Node {
    if (typeof t === 'string') return doc.createTextNode(t)
    const el = doc.createElement(t.tag)
    for (const [name, value] of Object.entries(t.attrs))
      el.setAttribute(name === 'href' ? 'data-local-link' : name, value)
    if (t.tag === 'button') el.setAttribute('type', 'button')
    el.append(...t.children.map(node))
    return el
  }
  doc.body.replaceChildren(...view.nodes.map(node))
}

export function inspectPage(lab: PageLab, view: Surface, success: string, hint: string): Feedback {
  if (view.problem) return { ok: false, message: view.problem }
  // Size before the document and its media queries are created. Firefox can
  // defer media query updates when a single iframe is resized synchronously.
  for (const width of lab.kind === 'html' ? [phone] : [phone, desktop, 480, 481]) {
    const frame = document.createElement('iframe')
    frame.setAttribute('sandbox', 'allow-same-origin')
    frame.setAttribute('title', 'Layout measurement')
    frame.style.cssText =
      'position:fixed;left:-5000px;top:0;height:640px;border:0;visibility:hidden;pointer-events:none;max-width:none'
    frame.style.width = `${width}px`
    document.body.append(frame)
    try {
      frame.getBoundingClientRect()
      const doc = frame.contentDocument
      if (!doc) throw Error('Cannot open measuring frame')
      paint(doc, view)
      if (!lab.test(doc, width)) {
        const tags = Array.from(doc.body.querySelectorAll('*'), (el) => el.localName).slice(0, 14)
        return {
          ok: false,
          message:
            lab.kind === 'css'
              ? `Check the ${width}px layout. ${hint}`
              : tags.length
                ? `The browser found these elements in order · ${tags.join(', ')}`
                : 'The preview has no elements yet. Add the requested tags.',
        }
      }
    } finally {
      frame.remove()
    }
  }
  return { ok: true, message: success }
}

export function element(doc: Document, selector: string) {
  const value = doc.querySelector<HTMLElement>(selector)
  if (!value) throw Error('Missing preview element')
  return value
}
export function styleOf(doc: Document, selector: string) {
  if (!doc.defaultView) throw Error('Missing preview window')
  return doc.defaultView.getComputedStyle(element(doc, selector))
}
