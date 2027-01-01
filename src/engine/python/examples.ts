import { codingTasks } from '../../curriculum/cs50p/practice'
import { pyLabCode, pyLabValues, type PyLab } from '../pyLab'
import type { PythonDraft } from './draft'
import type { Lesson, Task } from '../types'
import type { Book } from '../../progress/book'

export const starters = {
  board: {
    name: 'Ferry sign',
    prompt:
      'Change the ferry name in Program input and press Run. Can you use .upper() in main() to print the name in capitals while keeping both tests green?',
    draft: {
      code: `def label(boat):
    return "Next ferry: " + boat.strip()


def main():
    name = input()
    print(label(name))


if __name__ == "__main__":
    main()
`,
      tests: `from project import label


def test_name():
    assert label("Orca") == "Next ferry: Orca"


def test_spaces():
    assert label(" Tern ") == "Next ferry: Tern"
`,
      input: 'Tern',
      notes: '',
    },
  },
  project: {
    name: 'Final project',
    prompt:
      'Design a tool for someone you know. Start from scratch or repair this boarding planner. A group that exactly fills the ferry should fit. Run the tests to find the bug.',
    draft: {
      code: `def passengers(groups):
    return sum(groups)


def can_board(count, capacity):
    return count < capacity


def spaces_left(count, capacity):
    return max(0, capacity - count)


def main():
    capacity = 20
    groups = [int(size) for size in input().split()]
    count = passengers(groups)
    if can_board(count, capacity):
        print("All aboard!")
        print("Free seats:", spaces_left(count, capacity))
    else:
        print("Wait for the next ferry.")


if __name__ == "__main__":
    main()
`,
      tests: `from project import passengers, can_board, spaces_left


def test_passengers():
    assert passengers([]) == 0
    assert passengers([8, 12]) == 20


def test_can_board():
    assert can_board(20, 20)
    assert can_board(19, 20)
    assert not can_board(21, 20)
    assert not can_board(16, 15)


def test_spaces_left():
    assert spaces_left(14, 20) == 6
    assert spaces_left(25, 20) == 0
`,
      input: '8 12',
      notes: '',
    },
  },
  blank: {
    name: 'Blank program',
    prompt: 'Write your own Python program. Each call to input() reads one line from Program input.',
    draft: { code: '', tests: '', input: '', notes: '' },
  },
} satisfies Record<string, { name: string; prompt: string; draft: PythonDraft }>

// Keep a solved program editable. For several independent examples, wrap the
// calls in named functions so the learner can call another one or add a test.
export function lessonFiles(a: PyLab, answer: string): PythonDraft | undefined {
  const values = pyLabValues(a, answer)
  if (!values) return
  const program = pyLabCode(a, values)
  const many = a.cases.length > 1
  const examples = a.cases.map(
    ({ label, run }, i) =>
      `# ${label}\ndef example_${i + 1}():\n${run
        .split('\n')
        .map((line) => `    ${line}`)
        .join('\n')}`,
  )
  const script = many
    ? `${program}\n\n\n${examples.join('\n\n\n')}\n\n\nif __name__ == "__main__":\n    example_1()`
    : [program, a.cases[0].run].filter(Boolean).join('\n')
  // Reload the module for each case, including the lesson about shared state.
  const checks = a.cases.map(
    ({ output }, i) => `def test_example_${i + 1}():
    with redirect_stdout(StringIO()) as printed:
        ${many ? `run_path("project.py")["example_${i + 1}"]()` : 'run_path("project.py", run_name="__main__")'}
    result = printed.getvalue().removesuffix("\\n")
    assert result == ${JSON.stringify(output)}, repr(result)`,
  )
  return {
    code: `${script}\n`,
    tests: `from contextlib import redirect_stdout\nfrom io import StringIO\nfrom runpy import run_path\n\n\n${checks.join('\n\n\n')}\n`,
    notes: '',
    input: '',
  }
}

export function workshopExample(book: Book, lesson: Lesson, task: Task) {
  const solved = book.attempts.findLast(
    (a) => a.conceptId === lesson.id && a.taskId === task.id && a.version === task.version && a.ok,
  )
  if (!solved) return
  const a = task.activity
  if (a.kind === 'pyLab') return lessonFiles(a, solved.answer)
  if (a.kind === 'plugin' && a.course === 'cs50p' && a.tool === 'practice') {
    const trial = codingTasks.get(a.exercise)
    if (trial?.exercise.valid(solved.answer)) return trial.draft(solved.answer)
  }
}
