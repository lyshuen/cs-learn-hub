import { draftLimit } from '../../engine/plugin'
import { commissions } from './catalog'
import { codeLimit } from './model'

export const appFiles = ['index.html', 'style.css', 'main.js', 'view.py', 'query.sql', 'data.sql']
export const fileNames: Record<string, string[]> = {
  cafe: ['index.html', 'style.css'],
  git: ['stage.txt', 'branches.txt'],
  python: ['fare.py', 'sailings.py'],
  django: ['routes.txt', 'template.txt'],
  database: ['models.sql', 'migrate.sql'],
  basket: ['prices.js', 'main.js', 'index.html', 'style.css'],
  dashboard: ['style.css', 'main.js', 'index.html'],
  testing: ['tests.py', 'pipeline.txt'],
  festival: ['scale.txt', 'access.py'],
  launch: appFiles,
  own: [...appFiles, 'brief.txt'],
  playground: ['index.html', 'style.css', 'main.js'],
}
export const slugs = ['own', 'playground', ...commissions.map((c) => c.slug)]
export type Files = Record<string, string>
export type Portfolio = { project: string; edits: Record<string, Files> }
export const blank: Portfolio = { project: 'own', edits: {} }
export function unpack(answer: string): Portfolio | undefined {
  if (answer.length > draftLimit) return
  try {
    const obj = JSON.parse(answer)
    if (
      !dict(obj) ||
      Object.keys(obj).length !== 2 ||
      typeof obj.project !== 'string' ||
      !slugs.includes(obj.project) ||
      !dict(obj.edits)
    )
      return
    for (const [slug, files] of Object.entries(obj.edits)) {
      if (!slugs.includes(slug) || !dict(files)) return
      if (
        !Object.entries(files).every(
          ([key, code]) =>
            fileNames[slug].includes(key) &&
            typeof code === 'string' &&
            code.length <= codeLimit &&
            !code.includes('\0'),
        )
      )
        return
    }
    return obj as Portfolio
  } catch {
    return
  }
}
function dict(value: unknown): value is Record<string, unknown> {
  return !!value && typeof value === 'object' && !Array.isArray(value)
}
