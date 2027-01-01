import { strToU8, zipSync } from 'fflate'
import type { PythonDraft } from './draft'
import { runPython } from './client'

export const stageLabels = {
  scope: 'Name a user, a task, an input, a useful result and a failure to handle.',
  design: 'Sketch the flow and three helper calls. Which one can you test on its own?',
  build: 'Record two example inputs and the results you expected. Try one in Program input.',
  revision: 'Describe a failing case, the repair and a change after trying another scenario.',
  handoff: 'Write a title, file responsibilities, a design decision and instructions for a new user.',
}
export function projectFiles(draft: PythonDraft) {
  const { code, tests, input, plan } = draft
  const readme = `# Project guide

${plan?.handoff ?? ''}

## Run locally

Use Python 3.12. Install any dependencies listed in requirements.txt in your own environment.
Run \`python project.py\` and enter the lines from input.txt.
For tests, install pytest separately and run \`python -m pytest test_project.py\`.

## Expected output

${plan?.expected ?? ''}
`
  return zipSync({
    'project.py': strToU8(code),
    'test_project.py': strToU8(tests),
    'input.txt': strToU8(input),
    'README.md': strToU8(readme),
    'requirements.txt': strToU8(plan?.requirements ?? ''),
  })
}

export async function checkProject(draft: PythonDraft, signal: AbortSignal) {
  const failed = (message: string) => ({ ok: false, message: message.slice(-1100) })
  const { code, tests, input, plan } = draft
  if (!code.trim() || !tests.trim() || !plan?.expected?.trim())
    return failed('Add your program, tests and expected output first.')
  const result = await runPython(code, signal, '', input)
  if (result.problem) throw Error(result.problem)
  if (!result.ok) return failed(result.output || 'The program stopped.')
  if (result.output.replace(/\n$/, '') !== plan.expected.replace(/\r\n?/g, '\n').replace(/\n$/, ''))
    return failed(
      `Output differs from the example. Received ${JSON.stringify(result.output.slice(0, 800))}`,
    )
  const tested = await runPython(code, signal, tests)
  if (tested.problem) throw Error(tested.problem)
  if (!tested.ok) return failed(tested.output || 'Tests did not finish.')
  const passed = [...tested.output.matchAll(/^Passed (test_\w+)$/gm)].map((m) => m[1])
  const audit = `import ast
def test_helpers():
    with open("project.py") as source:
        body=ast.parse(source.read()).body
    names={node.name for node in body if isinstance(node, ast.FunctionDef)}
    assert "main" in names, "Define main at the top level"
    names.remove("main")
    tested=set(${JSON.stringify(passed)})
    assert len([n for n in names if "test_"+n in tested])>=3, "Add three helpers with matching test_ functions"
`
  if (audit.length > 6000) return failed('Shorten the test names or use a smaller suite for this check.')
  const shape = await runPython(code, signal, audit)
  if (shape.problem) throw Error(shape.problem)
  if (!shape.ok) return failed(shape.output)
  return {
    ok: true,
    message:
      'The example matched. The test suite passed with a main function and at least three helpers with matching tests.',
  }
}
