import { station } from '../src/curriculum/field'
import { findCompiler } from '../scripts/runtimes'
import { sharedCode } from '../src/engine/shared'
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync, type SpawnSyncReturns } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { lessons } from '../src/curriculum'
import { drawRule, starters, targets } from '../src/engine/code/pattern'
import { fileExample, fileStart, guardCase, guardCode } from '../src/engine/file'

// Offline reference check for trusted course source only. Never import any guest input.
const cc = findCompiler()
test('the published C examples agree with a C17 compiler', {
  skip: !cc && 'No C compiler on PATH',
}, (t) => {
  if (!cc) return
  const dir = mkdtempSync(join(tmpdir(), 'hub-c-'))
  try {
    const source = ['#include <stdio.h>']
    const calls: string[] = []
    // The crate lab only rearranges authored C fragments. Compile those exact fragments.
    for (const id of ['try', 'guide', 'apply', 'review-1', 'review-2', 'review-3', 'review-4']) {
      const code = station(`cs50x-crate-${id}`).exercise.example
      source.push(code.replace('int main(void)', 'int check_crates(void)'))
    }
    calls.push(
      'if(check_crates()!=0 || batches(1,0)!=-1 || batches(19,6)!=3 || loose(13,6)!=1 || fee(18)!=9 || boxes(12)!=2 || boxes(13)!=3) return 1;',
    )
    calls.push('slip(0);puts("");slip(16);puts("");slip(17);puts("");')
    const expected: string[] = ['0 0', '2 0', '2 1']
    let reads = 0
    for (const lesson of lessons) {
      for (const task of [...lesson.steps, ...lesson.reviews]) {
        const a = task.activity
        if (a.kind === 'file' && a.question === 'guard') {
          const rules = [fileStart(a).slice(4), fileExample(a).slice(4), 'have / need', 'need != have']
          for (const rule of rules) {
            const label = `reader${calls.length}`
            source.push(
              `static void ${label}(FILE *file){`,
              guardCode(a).replace('?', () => rule),
              '}',
            )
            for (let need = 1; need <= a.size; need++)
              for (let have = 0; have <= need; have++) {
                const key = `file[${reads++}]`
                const bytes = [need, ...a.bytes.slice(1, have + 1)]
                const result = guardCase(a, rule, need, have)
                assert.equal(result.error, undefined)
                calls.push(`{
                FILE *fp = tmpfile();
                if (!fp) return 1;
                unsigned char data[] = {${bytes.join(',')}};
                if (fwrite(data, 1, sizeof data, fp) != sizeof data) return 2;
                rewind(fp);
                printf("${key}=");
                ${label}(fp);
                puts("");
                fclose(fp);
              }`)
                expected.push(`${key}=${result.print ? result.text : ''}`)
              }
          }
          continue
        }
        if (a.kind === 'pyLoop' && a.fromC) {
          const index = calls.length
          const key = `${lesson.id}/${task.id}[${index}]`
          source.push(`static void example${index}(void) {`, a.fromC.replaceAll('\\n', ' '), '}')
          calls.push(`printf("${key}="); example${index}(); puts("");`)
          expected.push(`${key}=${a.output}`)
          continue
        }
        if (a.kind === 'shared') {
          const goals = a.mode === 'predict' ? [a.sample] : a.cases.map((c) => c.goal.join(' '))
          for (const [i, output] of goals.entries()) {
            const { helper, caller, values } = sharedCode(a, i)
            const index = calls.length
            const key = `${lesson.id}/${task.id}[${index}]`
            const print = values.map((_, j) => `printf("%d ", row[${j}]);`)
            if (a.mode === 'predict') print.push('printf("%d", score);')
            source.push(
              `#define update update${index}`,
              helper.replace('?', () => a.sample),
              `static void example${index}(void) {`,
              caller,
              ...print,
              '}',
              '#undef update',
            )
            calls.push(`printf("${key}="); example${index}(); puts("");`)
            expected.push(`${key}=${output}`)
          }
          continue
        }
        if (a.kind !== 'c') continue
        const [helpers, body] = a.source.includes('\n\n') ? a.source.split('\n\n') : ['', a.source]
        // Put helper names in a separate namespace for each example in this one translation unit.
        const names = Array.from(helpers.matchAll(/^(?:int|double) (\w+)\(/gm), (m) => m[1])
        for (const name of names) source.push(`#define ${name} case${calls.length}_${name}`)
        source.push(helpers.replace('?', () => a.sample))
        for (const { inputs, expected: output } of a.cases) {
          const code = body
            .replace(/\$(\w+)/g, (_, name: string) => String(inputs[name]))
            .replace('?', () => a.sample)
          const index = calls.length
          const key = `${lesson.id}/${task.id}[${index}]`
          source.push(`static void example${index}(void) {\n${code}\n}`)
          calls.push(`printf("${key}="); example${index}(); puts("");`)
          expected.push(`${key}=${output}`)
        }
        for (const name of names) source.push(`#undef ${name}`)
      }
    }
    const rules = [
      ...starters.map(({ rule }) => rule),
      ...targets.map(({ solution }) => solution),
      '4 - y == x || y == x',
      'x != 0 && y / x',
      '(double)x / 2 == y',
    ]
    for (const rule of rules) {
      const key = `drawing[${calls.length}]`
      const { bits } = drawRule(rule)
      assert.ok(bits)
      calls.push(
        `printf("${key}=");`,
        `for (int y = 0; y < 5; ++y) for (int x = 0; x < 5; ++x) printf("%d", (${rule}) != 0);`,
        'puts("");',
      )
      expected.push(`${key}=${bits}`)
    }
    source.push('int main(void) {', ...calls, 'return 0;\n}')
    const file = join(dir, 'sample')
    const compilation: SpawnSyncReturns<string> = spawnSync(
      cc,
      ['-std=c17', '-pedantic-errors', '-Werror=format', '-x', 'c', '-', '-o', file],
      { input: `${source.join('\n')}\n`, encoding: 'utf8', timeout: 15000 },
    )
    assert.equal(compilation.status, 0, compilation.error?.message ?? compilation.stderr)
    const run = spawnSync(file, [], {
      cwd: dir,
      env: {},
      timeout: 5000,
      encoding: 'utf8',
      maxBuffer: 32000,
    })
    assert.equal(run.status, 0, run.error?.message ?? run.stderr)
    assert.deepEqual(
      run.stdout
        .trimEnd()
        .split('\n')
        .map((s) => s.trim()),
      expected,
    )
    assert.ok(expected.length > 0)
    t.diagnostic(
      `${expected.length - rules.length - reads} lesson cases, ${reads} file reads and ${rules.length * 25} pixels compiled and executed with ${cc}`,
    )
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
})
