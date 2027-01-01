export interface PageCode {
  html: string
  css: string
}
export interface PageLab extends PageCode {
  kind: 'html' | 'css'
  test: (doc: Document, width: number) => boolean
}
export type Value = string | number | boolean | null | Value[]
export type Call = [args: Value[], expected: Value]
export interface ScriptLab {
  kind: 'js'
  fn: string
  cases: Call[]
}
export interface ButtonLab extends PageCode {
  kind: 'dom'
  // Each run starts from the original page. The final step inspects one element.
  trials: { clicks: string[]; id: string; text?: string; disabled?: boolean; hidden?: boolean }[]
}
