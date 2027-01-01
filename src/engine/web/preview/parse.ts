import { parseFragment, type DefaultTreeAdapterMap } from 'parse5'
import type { PageCode } from '../model'

export type ElementNode = { tag: string; attrs: Record<string, string>; children: Tree[] }
export type Tree = string | ElementNode
export type Surface = { nodes: Tree[]; css: string; problem?: string }
const allowed = new Set(
  'a main header footer nav section article aside div span p h1 h2 h3 h4 h5 h6 ol ul li dl dt dd table thead tbody tr th td caption button input label output small strong em b i code pre br hr time'.split(
    ' ',
  ),
)
const attributes = new Set(
  'href min max required id class for hidden disabled value placeholder aria-label type'.split(' '),
)

// Parse in memory, without asking the browser to create or load any element.
// Build a small data tree. The preview never inserts the submitted HTML string.
export function parsePage(page: PageCode): Surface {
  try {
    if (page.html.length > 6000 || page.css.length > 8000)
      throw Error('Shorten the page before previewing it.')
    const root = parseFragment(page.html)
    const ids = new Set<string>()
    let n = 0
    function visit(list: DefaultTreeAdapterMap['childNode'][], depth = 0): Tree[] {
      const nodes: Tree[] = []
      for (const child of list) {
        if (++n > 230 || depth > 15) throw Error('Use fewer elements and less nesting.')
        if (child.nodeName === '#text' && 'value' in child) {
          nodes.push(child.value)
          continue
        }
        if (!('tagName' in child)) continue
        const tag = child.tagName
        if (!allowed.has(tag) || child.namespaceURI !== 'http://www.w3.org/1999/xhtml')
          throw Error(
            `The preview does not support <${tag}>. Use page elements and keep scripts in the JavaScript editor.`,
          )
        const attrs: Record<string, string> = {}
        for (const { name, value } of child.attrs) {
          if (
            !attributes.has(name) ||
            (name === 'href' && (tag !== 'a' || !/^[-a-zA-Z0-9_]+\.html$/.test(value))) ||
            (name === 'type' && !['text', 'button', 'number'].includes(value))
          )
            throw Error(`The preview does not support ${name} here. Use id or class for styling.`)
          if (name === 'id') {
            if (!/^[a-zA-Z][\w-]{0,47}$/.test(value))
              throw Error('Start each id with a letter and leave out spaces.')
            if (ids.has(value)) throw Error(`Use the id ${value} only once.`)
            ids.add(value)
          }
          attrs[name] = value
        }
        nodes.push({ tag, attrs, children: visit(child.childNodes, depth + 1) })
      }
      return nodes
    }
    const nodes = visit(root.childNodes)
    // Support local layout, colour, type and viewport rules only. No URL-bearing
    // functions, imports, escaped identifiers, expensive effects or keyframes.
    const css = page.css.replace(/\/\*[\s\S]*?\*\//g, ' ')
    if (
      /\\|[<>]|@(?!media\b)|\b(?:url|image|image-set|cross-fade|element|paint|src|expression|var|attr|filter|animation|transition|cursor|behavior|position|has)\s*[:(]|(?<!-)\bcontent\s*:|\brepeat\s*\((?!\s*(?:[1-9]|1[0-2])\s*,)/i.test(
        css.replace(/cursor:\s*(pointer|default)/gi, ''),
      ) ||
      (css.match(/{/g)?.length ?? 0) > 95
    )
      throw Error(
        'Use local CSS with simple selectors and @media. External resources, positioning and effects are unavailable.',
      )
    return { nodes, css }
  } catch (e) {
    return {
      nodes: [],
      css: '',
      problem: e instanceof Error ? e.message.slice(0, 220) : 'Check the markup.',
    }
  }
}
