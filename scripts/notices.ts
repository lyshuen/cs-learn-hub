import { readFileSync, writeFileSync } from 'node:fs'

const read = (file: string) => readFileSync(file, 'utf8')
const target = 'public/third-party.txt'
const { packages } = JSON.parse(read('package-lock.json')) as {
  packages: Record<string, { version: string; dependencies?: Record<string, string> }>
}
const output = [
  'CS Learn Hub — software and teaching materials',
  read('LICENSE').trim(),
  [
    'Teaching materials and lesson artwork © 2026 CS Learn Hub contributors.',
    'Adapted from the nine CS50 courses credited in docs/SOURCES.md by the CS50 team at Harvard University.',
    'We added interactive exercises, new scenarios, illustrations, worked examples and feedback.',
    'https://github.com/lyshuen/cs-learn-hub/blob/main/docs/SOURCES.md',
    'CC BY-NC-SA 4.0 — https://creativecommons.org/licenses/by-nc-sa/4.0/',
    'https://github.com/lyshuen/cs-learn-hub/blob/main/CONTENT-LICENSE.md',
  ].join('\n'),
  'CS Learn Hub — third-party notices',
  'These notices cover the listed software and fonts. Course references and original learning materials are separate.',
]
const seen = new Set<string>()

// Follow runtime dependencies in the locked tree, including nested installations.
// Development tools are not sent to learners. Vite contributes a small loader at build time.
function include(name: string, parent = '') {
  const prefix = parent ? `${parent}/` : ''
  const dir = packages[`${prefix}node_modules/${name}`]
    ? `${prefix}node_modules/${name}`
    : `node_modules/${name}`
  if (seen.has(dir)) return
  seen.add(dir)
  const pkg = packages[dir]
  const installed = JSON.parse(read(`${dir}/package.json`))
  if (!pkg || installed.name !== name || installed.version !== pkg.version)
    throw new Error(`Install the locked version of ${name} first.`)
  const licence =
    name === 'vite'
      ? read(`${dir}/LICENSE.md`).split('# Licenses of bundled dependencies')[0]
      : name === '@bjorn3/browser_wasi_shim'
        ? read(`${dir}/LICENSE-MIT`)
        : name === '@antonz/python-wasi'
          ? [
              'Python WASI build, copyright 2023 VMware Labs. The Hub adds a memory limit when loading the module.',
              read(`${dir}/LICENSE`).trim(),
              'CPython 3.12.0 — Python Software Foundation. https://docs.python.org/3.12/license.html',
              read('scripts/licenses/Python-3.12.0.txt'),
            ].join('\n\n')
          : read(`${dir}/LICENSE`)
  if (!licence.trim()) throw new Error(`Check the licence for ${name}.`)
  output.push(
    `${'='.repeat(72)}\n${name} ${pkg.version}${name === 'vite' ? ' (client loader)' : ''}\n\n${licence.trim()}`,
  )
  if (name !== 'vite')
    for (const dependency of Object.keys(pkg.dependencies ?? {}).sort()) include(dependency, dir)
}
for (const name of Object.keys(packages[''].dependencies ?? {}).sort()) include(name)
include('vite')
const notices = `${output.join('\n\n')}\n`
if (process.argv.includes('--check')) {
  if (read(target) !== notices)
    throw new Error('Stale third-party notices. Run npm run notices and review the changes.')
} else writeFileSync(target, notices)
console.log(`Checked ${seen.size} third-party notices.`)
