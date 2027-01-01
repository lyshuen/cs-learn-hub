import { parsePage } from './parse'
import type { PageCode } from '../model'
self.onmessage = ({ data }: MessageEvent<PageCode>) => {
  self.postMessage({ state: 'running' })
  self.postMessage({ state: 'done', result: parsePage(data) })
}
