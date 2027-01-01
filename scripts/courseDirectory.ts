import { resolve } from 'node:path'
import { normalizePath, type Plugin } from 'vite'
import { events, loops } from '../src/curriculum/blocks.ts'
import { directory } from '../src/curriculum/generated/directory.ts'
import { binary } from '../src/curriculum/signals.ts'

// The first six lessons must work without another request. Deliver navigation
// and the opening block lessons as static JSON. The same opening data is consumed by
// the lightweight guest path and the full catalogue. Node and development
// retain the authored modules. Unlisted courses stay out of the public page.
export function courseDirectory(): Plugin {
  const target = normalizePath(resolve('src/curriculum/generated/directory.ts'))
  const opening = normalizePath(resolve('src/curriculum/signals.ts'))
  const blocks = normalizePath(resolve('src/curriculum/blocks.ts'))
  function embed(id: string, value: unknown) {
    return {
      tag: 'script',
      attrs: { type: 'application/json', id },
      children: JSON.stringify(value).replaceAll('<', '\\u003c'),
      injectTo: 'head' as const,
    }
  }
  return {
    name: 'course-directory',
    apply: 'build',
    load(id) {
      if (id === blocks)
        return 'export const {events,loops} = JSON.parse(document.getElementById("opening-blocks").textContent)'
      if (id === opening)
        return 'export const binary = JSON.parse(document.getElementById("opening-lesson").textContent)'
      if (id === target)
        return `export const directory = JSON.parse(document.getElementById("course-directory").textContent)
                export const unlisted = { links: {}, lessonGroups: {} }`
    },
    transformIndexHtml() {
      return [
        embed('course-directory', directory),
        embed('opening-lesson', binary),
        embed('opening-blocks', { events, loops }),
      ]
    },
  }
}
