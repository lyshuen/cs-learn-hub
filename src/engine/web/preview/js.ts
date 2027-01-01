import variant from '@jitl/quickjs-singlefile-browser-release-sync'
import { newQuickJSWASMModuleFromVariant, type QuickJSWASMModule } from 'quickjs-emscripten-core'
import type { Call, PageCode } from '../model'
import { parsePage, type Tree } from './parse'

export type Point = {
  id: string
  tag: string
  text: string
  disabled: boolean
  hidden: boolean
  value: string
}
export type Action = { id: string; inputs?: Record<string, string> }
export interface JSRequest {
  code: string
  fn?: string
  calls?: Call[]
  elements?: Point[]
  page?: PageCode
  sequences?: Action[][]
}
export type JSOutput = { values?: string[]; screens?: Point[][]; problem?: string }

export const loadJS = () => newQuickJSWASMModuleFromVariant(variant)

// This tiny DOM model lives entirely inside QuickJS. No host objects or
// functions enter the VM. Replaying a click history keeps runs disposable.
const dom = `
const nodes = data.map(item => {
 const events = []
 return {
  id:item.id,tagName:item.tag.toUpperCase(),
  get textContent(){return item.text},
  set textContent(value){item.text=value===null?'':String(value)},
  get value(){return item.value},
  set value(value){item.value=value===null?'':String(value)},
  get disabled(){return item.disabled},
  set disabled(value){item.disabled=!!value},
  get hidden(){return item.hidden},
  set hidden(value){item.hidden=!!value},
  addEventListener(name,fn){
   if(name!=='click'||typeof fn!=='function') throw Error('Use a click handler function.')
   events.push(fn)
  },
  click(){
   if(this.disabled||this.hidden)return
   const event={target:this,currentTarget:this,type:'click',preventDefault(){}}
   if(this.onclick)this.onclick(event)
   for(const fn of events)fn.call(this,event)
  }
 }
})
const document={
 getElementById(id){return nodes.find(n=>n.id===id)??null},
 querySelector(selector){
  if(selector.startsWith('#'))return this.getElementById(selector.slice(1))
  return nodes.find(n=>n.tagName===selector.toUpperCase())??null
 }
}
`

function evaluate(vm: QuickJSWASMModule, source: string): string {
  const ctx = vm.newContext()
  try {
    const deadline = Date.now() + 350
    ctx.runtime.setMemoryLimit(8 * 1024 * 1024)
    ctx.runtime.setMaxStackSize(256 * 1024)
    ctx.runtime.setInterruptHandler(() => Date.now() > deadline)
    const result = ctx.evalCode(source, 'main.js', { type: 'global' })
    if (result.error) {
      const err = result.error.consume((e) => ctx.dump(e))
      throw Error(String(err?.message ?? err ?? 'Check your JavaScript.').slice(0, 160))
    }
    const text = result.value.consume((value) =>
      ctx.typeof(value) === 'string' ? ctx.getString(value) : '',
    )
    if (!text)
      throw Error('The function returned no value. Check for a missing return or an empty input.')
    if (text.length > 12000) throw Error('Return a smaller value.')
    return text
  } finally {
    ctx.dispose()
  }
}

function elements(page: PageCode) {
  const surface = parsePage(page)
  if (surface.problem) throw Error(surface.problem)
  const result: Point[] = []
  function read(node: Tree): string {
    if (typeof node === 'string') return node
    const { attrs, tag } = node
    const item = {
      id: attrs.id,
      tag,
      text: '',
      value: attrs.value ?? '',
      disabled: 'disabled' in attrs,
      hidden: 'hidden' in attrs,
    }
    if (item.id) result.push(item)
    item.text = node.children.map(read).join('')
    return item.text
  }
  surface.nodes.forEach(read)
  return result
}

export function executeJS(vm: QuickJSWASMModule, req: JSRequest): JSOutput {
  try {
    if (req.code.length > 5000) throw Error('Use up to 5,000 characters of JavaScript.')
    if (req.calls && req.fn) {
      const fn = req.fn
      if (!/^[a-zA-Z]\w*$/.test(fn)) throw Error('Check the function name.')
      const values = req.calls.map(([args]) =>
        evaluate(vm, `"use strict";\n${req.code}\n;JSON.stringify(${fn}(...${JSON.stringify(args)}))`),
      )
      return { values }
    }
    const points = req.page ? elements(req.page) : (req.elements ?? [])
    const screens = (req.sequences ?? [[]]).map((actions) => {
      if (actions.length > 32) throw Error('Restart the preview after 32 clicks.')
      const out = evaluate(
        vm,
        `"use strict";\nconst data=${JSON.stringify(points)};\n${dom}
    ;(function(){\n${req.code}\n})();
    for(const a of ${JSON.stringify(actions)}){
     for(const [id,v] of Object.entries(a.inputs||{}))document.getElementById(id).value=v
     document.getElementById(a.id).click()
    }
    JSON.stringify(nodes.map(n=>({text:String(n.textContent),disabled:!!n.disabled,hidden:!!n.hidden,value:String(n.value)})))`,
      )
      const values = JSON.parse(out)
      if (!Array.isArray(values) || values.length !== points.length)
        throw Error('Check the elements in the preview.')
      return points.map((p, i) => {
        const v = values[i]
        if (
          typeof v.text !== 'string' ||
          typeof v.value !== 'string' ||
          v.text.length > 1600 ||
          v.value.length > 1000
        )
          throw Error('Keep text and values short.')
        return { ...p, text: v.text, value: v.value, disabled: !!v.disabled, hidden: !!v.hidden }
      })
    })
    return { screens }
  } catch (e) {
    const detail = e instanceof Error ? e.message : 'Check the code.'
    return {
      problem: /interrupted/i.test(detail)
        ? 'Run stopped. Check for a loop that never finishes.'
        : detail,
    }
  }
}
