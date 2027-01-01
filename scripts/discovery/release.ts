import { strict as assert } from 'node:assert'
import { createHash } from 'node:crypto'
import { lstatSync, readFileSync, readdirSync } from 'node:fs'
import { courses } from '../../src/curriculum/fullCourses'
import { puzzles } from './puzzles'
import { directory, guidePath, origin, playPath } from './site'

export const paths = ['/', directory, ...puzzles.map((p) => guidePath(p.slug))]
const read = (name: string) => readFileSync(`dist/${name}`)
const page = (path: string) => `${path.slice(1)}index.html`
const fingerprint = (html: string) =>
  createHash('sha256')
    .update(
      html
        .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
        .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/g, '')
        .replace(/<style\b[^>]*>[\s\S]*?<\/style>/g, '')
        .replace(/<link\b[^>]*>/g, '')
        .replace(/\s+/g, ' '),
    )
    .digest('hex')

export function releaseFiles() {
  const expected = new Set([
    ...paths.map(page),
    ...puzzles.map((p) => page(playPath(p.slug))),
    'vercel.json',
    'robots.txt',
    'sitemap.xml',
    'third-party.txt',
    'practice.js',
    'practice.css',
    'visits.js',
    'share.png',
    'mark.svg',
    'harbour.png',
  ])
  const artwork = Object.values(courses).flatMap(({ artwork }) =>
    artwork ? [readFileSync(new URL(artwork))] : [],
  )
  const files = []
  let interpreter = false
  let sqlite = false
  const needsSqlite = !!(courses.cs50sql || courses.cs50w)
  for (const file of readdirSync('dist', { recursive: true, encoding: 'utf8' }).sort()) {
    const stat = lstatSync(`dist/${file}`)
    if (stat.isDirectory()) continue
    const database = /^assets\/sql-wasm-browser-[\w-]+\.wasm$/.test(file)
    const python = /^assets\/python-[\w-]+\.wasm$/.test(file)
    assert(
      stat.isFile() &&
        (expected.delete(file) ||
          /^assets\/[\w-]+\.(css|js|woff2|png|jpe?g|svg|webp)$/.test(file) ||
          python ||
          database),
      `Unexpected output: ${file}`,
    )
    const bytes = read(file)
    if (/^assets\/.+\.(png|webp|jpe?g|svg)$/.test(file))
      assert(
        artwork.some((source) => source.equals(bytes)),
        `Unregistered course image: ${file}`,
      )
    if (database) {
      assert(needsSqlite && !sqlite, 'Unexpected SQLite build.')
      assert(
        bytes.equals(readFileSync('node_modules/sql.js/dist/sql-wasm-browser.wasm')),
        'Unexpected SQLite binary.',
      )
      sqlite = true
    }
    if (python) {
      assert(!interpreter, 'Multiple Python interpreters in the build.')
      assert(
        bytes.equals(readFileSync('node_modules/@antonz/python-wasi/dist/python.wasm')),
        'Unexpected Python interpreter.',
      )
      interpreter = true
    }
    // Vercel's file upload API identifies each static file with its SHA-1 digest.
    files.push({ file, size: bytes.length, sha: createHash('sha1').update(bytes).digest('hex') })
  }
  assert.equal(sqlite, needsSqlite, 'Check the SQLite worker asset.')
  assert(interpreter, 'Missing the Python workshop interpreter.')
  assert.equal(expected.size, 0, `Missing files: ${[...expected].join(', ')}`)
  return files
}

export async function verifyLive() {
  const hashes: Record<string, string> = {}
  const check = async (path: string, filename: string) => {
    const response = await fetch(origin + path, {
      redirect: 'error',
      signal: AbortSignal.timeout(15000),
    })
    assert.equal(response.status, 200, path)
    assert(!response.headers.get('x-robots-tag')?.includes('noindex'), path)
    const data = Buffer.from(await response.arrayBuffer())
    assert(data.equals(read(filename)), `Production differs from dist at ${path}`)
    return data.toString()
  }
  const xml = await check('/sitemap.xml', 'sitemap.xml')
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  assert.deepEqual(
    locations,
    paths.map((path) => origin + path),
  )
  assert((await check('/robots.txt', 'robots.txt')).includes(`Sitemap: ${origin}/sitemap.xml`))
  for (const path of paths) {
    const html = await check(path, page(path))
    assert(html.includes(`rel="canonical" href="${origin}${path}"`) && !html.includes('noindex'), path)
    assert(html.includes(`property="og:url" content="${origin}${path}"`), path)
    hashes[origin + path] = fingerprint(html)
  }
  for (const p of puzzles) {
    const entry = playPath(p.slug)
    const app = await check(entry, page(entry))
    assert(app.includes('noindex') && app.includes(`/#/learn/${p.lesson}'`), entry)
  }
  return hashes
}
