import type { FileData, Lead } from '../../engine/sql/model'
export * from '../../engine/sql/model'

export interface Investigation {
  id: string
  title: string
  question: string
  keywords: string
  outcome: string
  misconception: string
  file: FileData
  note: string
  requires?: string[]
  clue?: string
  takeaway: string
  deeper: string
  bridge: string
  follow: string
  steps: [Lead, Lead, Lead]
  reviews: [Lead, Lead, Lead, Lead]
}

export interface Chapter {
  topic: string
  title: string
  lessons: Investigation[]
}
