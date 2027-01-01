import { practice, trace, program, cases, small } from './model'
import { suite } from './testing'
const swap = `def clean(name):
    return name.strip().lower()
def left(total,taken):
    return max(0,total-taken)
def display(crop,n):
    return f"{crop}: {n}"`
export const capstone = [
  practice(
    'capstone-scope',
    'Scope one useful exchange',
    'What would a volunteer need to decide after reading one line?',
    'Start with a user, one input, an observable result and a failure you can reproduce. Keep other features out of the first version.',
    trace(
      'print("missing" if not x.strip() else "ready")',
      ['"pea"', 'ready'],
      ['"  "', 'missing'],
      ['""', 'missing'],
      [
        'print({"user":"grower","input":"mint"}["input"])',
        'mint',
        'The brief stores input separately from the person who will use it. The key chooses which field to show.',
      ],
      'A blank crop cannot identify an exchange. The text 0 is still a name here.',
    ),
    program(
      'A seed-swap volunteer needs a count for one crop. Write request(crop, n). Return "check" for blank names or nonpositive integer counts, otherwise return the trimmed name and count as a pair. Then write your own brief in the project checklist.',
      `def request(crop,n):
    if not crop.strip() or n<=0:
        return "check"
    return crop.strip(),n`,
      cases(
        ['request(" Mint ",3)', '("Mint",3)'],
        ['request(" ",4)', '"check"'],
        ['request("pea",0)', '"check"'],
        ['request("pea",-1)', '"check"'],
      ),
      ['n<=0', 'n<0'],
      'Start with failure cases. Returning a pair gives the next helper usable data without asking it to parse a message.',
    ),
    small(
      'A borrower needs a count of available books. Return the number of entries equal to "in".',
      'available(states)',
      'states.count("in")',
      ['available(["in","out","in"])', '2'],
      ['available([])', '0'],
      'A useful first result can be as small as a count.',
    ),
  ),
  practice(
    'capstone-design',
    'Three jobs, three helpers',
    'Which helper can you test without a terminal?',
    'Separate normalisation, calculation and display. Each helper should make one decision with explicit inputs.',
    trace(
      'print(x.strip().lower())',
      ['" PEa "', 'pea'],
      ['"Oat"', 'oat'],
      ['"  Mint  Tea  "', 'mint  tea'],
      [
        'print(max(0,2-3))',
        '0',
        'A subtraction can give a negative result. Taking the maximum with zero clips the shortage.',
      ],
      'Trimming and lowercasing prepare the same identifier for later calls.',
    ),
    program(
      'Write clean(name) to strip and lowercase a crop, left(total,taken) to return a remaining count floored at zero, and display(crop,n) returning text like pea: 3. In your own design record a sample call for each helper.',
      swap,
      cases(
        ['clean(" PEA ")', '"pea"'],
        ['left(5,3)', '2'],
        ['left(1,4)', '0'],
        ['display("pea",3)', '"pea: 3"'],
        ['display(clean(" OAT "),left(1,1))', '"oat: 0"'],
      ),
      ['max(0,total-taken)', 'total-taken'],
      'Test each helper in isolation before feeding its result into another. Only display adds punctuation.',
    ),
    small(
      'Return a nonnegative seat shortage from demand and capacity.',
      'shortage(demand, capacity)',
      'max(0,demand-capacity)',
      ['shortage(7,5)', '2'],
      ['shortage(3,5)', '0'],
      'Swap the subtraction direction when looking for a shortage instead of spare seats.',
    ),
  ),
  practice(
    'capstone-build',
    'Connect the first working path',
    'Can someone import your program without answering it?',
    'Use a main function for the interactive path and guard its call. Test two whole inputs as well as individual helpers.',
    trace(
      'name, count = x.split()\nprint(name.lower(),int(count)+1)',
      ['"Pea 2"', 'pea 3'],
      ['"Oat 4"', 'oat 5'],
      ['"Bean 0"', 'bean 1'],
      [
        'print("__main__" == "project")',
        'False',
        'The guard checks exact equality. The import name and the direct execution name differ.',
      ],
      'The first field is text. Convert the second before adding one.',
    ),
    program(
      'Write main() from scratch. Read one line containing a crop word and an integer. Print its lowercase name, a space and the count plus one. Run main only when project.py runs directly. Try a second crop in your own project.',
      `def main():
    name, n = input().split()
    print(name.lower(), int(n)+1)

if __name__=="__main__":
    main()`,
      `from runpy import run_path
from io import StringIO
from contextlib import redirect_stdout
from unittest.mock import patch
def test_import():
    with redirect_stdout(StringIO()) as out, patch("builtins.input",side_effect=[]):
        from project import main
        assert callable(main)
    assert not out.getvalue()
def test_program():
    for line, result in [("Pea 2","pea 3"),("OAT 0","oat 1")]:
        with redirect_stdout(StringIO()) as out, patch("builtins.input",return_value=line):
            run_path("project.py",run_name="__main__")
        assert out.getvalue().strip()==result`,
      ['int(n)+1', 'int(n)'],
      'Keep input inside main and put only its call in the guard. Convert the count before adding.',
    ),
    small(
      'Return a receipt for a name and integer count, separated by a single tab.',
      'receipt(name,n)',
      'f"{name}\\t{n}"',
      ['receipt("net",3)', '"net\\t3"'],
      ['receipt("rope",0)', '"rope\\t0"'],
      'The tab character separates columns without adding visible punctuation.',
    ),
  ),
  practice(
    'capstone-revise',
    'Catch a regression',
    'Could one fix break an earlier example?',
    'Keep the failing example as a regression test. Rerun all the earlier tests after each change.',
    trace(
      'print(max(0,x-3))',
      ['4', '1'],
      ['8', '5'],
      ['2', '0'],
      [
        'print("PEA ".lower()=="pea")',
        'False',
        'Lowercasing changes letters while leaving the trailing space in place.',
      ],
      'Try borrowing more than exists. The result should stay at zero.',
    ),
    suite(
      'Write test_clean, test_left and test_display for the seed swap. Check trimming and lowercase, a count floored at zero, and exact punctuation. After the checks, record one change from trying another scenario in your project.',
      [swap, swap.replace('max(0,total-taken)', 'total-taken if total>taken else 0')],
      [
        [swap.replace('.strip()', ''), 'Spaces leaked into a crop name.'],
        [swap.replace('max(0,total-taken)', 'total-taken'), 'The result went negative.'],
        [swap.replace(': {n}', ':{n}'), 'A space vanished.'],
      ],
      `from project import clean,left,display
def test_clean():
    assert clean(" PeA ")=="pea"
def test_left():
    assert left(2,3)==0
    assert left(4,1)==3
def test_display():
    assert display("pea",2)=="pea: 2"`,
      'from project import left\ndef test_left():\n    assert left(4,2)==2',
      'Use mixed case with spaces, overdraw the stock and compare the exact string. Each check should isolate one responsibility.',
    ),
    small(
      'Return a list of the indices where actual values differ from expected values. Lists have equal length.',
      'changed(old,new)',
      '[i for i,v in enumerate(old) if v!=new[i]]',
      ['changed([1,2],[1,3])', '[1]'],
      ['changed([],[])', '[]'],
      'Compare values at corresponding positions, preserving the failing positions.',
    ),
  ),
  practice(
    'capstone-handoff',
    'Hand over a reproducible example',
    'Can a second person reproduce the output from your instructions?',
    'Document a run command, example input, exact output, dependencies and a design decision. Repeat with a new example before sharing.',
    trace(
      'print("ready" if all(x) else "missing")',
      ['["run","input","output"]', 'ready'],
      ['["run","","output"]', 'missing'],
      ['["", "", ""]', 'missing'],
      [
        'print("project.py".endswith(".py"))',
        'True',
        'The file suffix labels the language. Running it still requires a suitable interpreter.',
      ],
      'Every required item matters. Check the contents of each section before declaring a handover complete.',
    ),
    program(
      'Write demo(crop,n) returning three lines joined by newlines. First python project.py, then the input crop and count, then the expected lowercase crop and count plus one. Use single spaces. In the workshop export both files and try an unseen input.',
      `def demo(crop,n):
    return f"python project.py\\n{crop} {n}\\n{crop.lower()} {n+1}"`,
      cases(
        ['demo("Pea",2)', '"python project.py\\nPea 2\\npea 3"'],
        ['demo("DILL",0)', '"python project.py\\nDILL 0\\ndill 1"'],
      ),
      ['{n+1}', '{n}'],
      'The first line is a command for an external terminal. Keep original input distinct from expected output.',
    ),
    small(
      'Return requirements text with one package per line and no final newline.',
      'requirements(names)',
      '"\\n".join(names)',
      ['requirements(["a","b"])', '"a\\nb"'],
      ['requirements([])', '""'],
      'Only external dependencies belong in the package list.',
    ),
  ),
]
