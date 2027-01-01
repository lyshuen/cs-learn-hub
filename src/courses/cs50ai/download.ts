import { strToU8, zipSync } from 'fflate'
import type { blank } from './draft'
import { briefFor } from './projects'
import { projects, studies } from './catalog'
const kit = import.meta.glob<string>(['./kit/*.py', './kit/*.md', './kit/*.txt'], {
  query: '?raw',
  import: 'default',
  eager: true,
})
export function download(d?: typeof blank) {
  const files: Record<string, string> = d
    ? {
        'experiment.py': d.code,
        'log.txt': [
          studies.find((s) => s.id === d.lab)?.title,
          `Seed ${d.seed}`,
          d.prediction,
          d.result,
          d.reflection,
          ...projects.map((p) => `${p.build.project}\n${d.notes[p.build.id] ?? ''}`),
        ].join('\n\n'),
      }
    : Object.fromEntries(Object.entries(kit).map(([k, v]) => [k.slice(6), v]))
  if (!d) {
    files['workbook.md'] = [
      '# AI Lab · 96 independent experiments',
      'Sketch a case or use Python. Record inputs, seed, prediction, observed result and one limitation. Use the project folders and local scripts for the larger tasks. Keep your evidence separate from browser scores.',
      ...studies.map((s, i) =>
        [
          `## ${i + 1} · ${s.title}`,
          s.question,
          `1. ${s.experiment}\n2. ${s.reasoning}\n3. ${s.apply}`,
          s.project ? `${s.stage} · ${s.project}` : s.lab,
          'Prediction and inputs →',
          'Evidence and counterexample →',
        ].join('\n\n'),
      ),
    ].join('\n\n')
    for (const { build, test } of projects) {
      const b = briefFor(build.id)
      const path = build.id.slice(7) + '/'
      files[path + 'README.md'] = [
        '# ' + build.project,
        build.apply,
        test.apply,
        b.task,
        'Run python test_project.py in this directory after editing project.py. Add your own edge cases.',
      ].join('\n\n')
      files[path + 'project.py'] = b.starter + '\n'
      files[path + 'test_project.py'] = b.tests + '\ntest_project()\nprint("Checks passed")\n'
    }
  }
  const bytes = zipSync(Object.fromEntries(Object.entries(files).map(([k, v]) => [k, strToU8(v)])))
  const link = document.createElement('a')
  const url = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: 'application/zip' }))
  link.href = url
  link.download = d ? 'my-ai-log.zip' : 'ai-lab.zip'
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 30000)
}
