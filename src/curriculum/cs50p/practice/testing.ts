import { practice, trace, program, cases, small, type Problem } from './model'
export function suite(
  prompt: string,
  good: string[],
  faults: [string, string][],
  example: string,
  broken: string,
  why: string,
): Problem {
  return { prompt, example, broken, why, tests: '', suite: { good, faults } }
}
const returns = (condition: string, negative = 'raise ValueError("negative")') => `def allowed(days):
    if days < 0:
        ${negative}
    return ${condition}`
export const testing = [
  practice(
    'pure',
    'A calculation you can test',
    'Can a test run the calculation without answering a prompt?',
    'Pass values to a helper and return the result. Leave reading and displaying to a separate caller.',
    trace(
      'def charge(n):\n    return n * 3\nprint(charge(x))',
      ['4', '12'],
      ['2', '6'],
      ['0', '0'],
      [
        'def show():\n    print("ok")\nprint(show() is None)',
        'ok\nTrue',
        'The helper prints once and implicitly returns None. The outer print displays the identity comparison.',
      ],
      'Follow the value returned to the caller. Printing has a different effect.',
    ),
    program(
      'Refactor the rehearsal selector. Write available(size, closed) returning a Boolean for 1–4 people when open. Do not read input or print inside the helper.',
      `def available(size, closed):
    return not closed and 1 <= size <= 4`,
      `from project import available
from contextlib import redirect_stdout
from io import StringIO
def test_rule():
    with redirect_stdout(StringIO()) as out:
        assert available(1,False) is True
        assert available(4,False) is True
        assert available(0,False) is False
        assert available(5,False) is False
        assert available(3,True) is False
    assert not out.getvalue()`,
      ['not closed and ', ''],
      'Use explicit inputs for both conditions. Return the comparison so a test can assert the result.',
    ),
    small(
      'Return the total price after a fixed discount, never below zero.',
      'price(cost, discount)',
      'max(0,cost-discount)',
      ['price(6,3)', '3'],
      ['price(2,5)', '0'],
      'A pure helper handles the boundary without reading user input.',
    ),
  ),
  practice(
    'partitions',
    'Cases that separate behaviours',
    'Can the wrong type still compare equal?',
    'Use cases from different regions. An exact Boolean check can reveal a number that compares equal to True.',
    trace(
      'print(x == True, x is True)',
      ['1', 'True False'],
      ['True', 'True True'],
      ['0', 'False False'],
      [
        'print(int(bool("False")))',
        '1',
        'Any nonempty string is truthy, even when its letters spell False. int maps True to one.',
      ],
      'Equality compares values. The identity check asks for the actual Boolean.',
    ),
    suite(
      'Import admitted(age) from project. Write tests requiring a Boolean that becomes True at age 12. Include the last excluded and first included ages.',
      ['def admitted(age):\n    return age >= 12', 'def admitted(age):\n    return not age < 12'],
      [
        ['def admitted(age):\n    return age > 12', 'Age 12 was refused.'],
        ['def admitted(age):\n    return age >= 11', 'Age 11 was admitted.'],
        ['def admitted(age):\n    return int(age >= 12)', 'A number replaced a Boolean.'],
      ],
      'from project import admitted\ndef test_limit():\n    assert admitted(11) is False\n    assert admitted(12) is True',
      'from project import admitted\ndef test_limit():\n    assert admitted(13)',
      'Use is True and is False at 12 and 11 to check both the boundary and the type.',
    ),
    small(
      'Return True only for the Boolean False, rejecting integer zero.',
      'is_refusal(value)',
      'value is False',
      ['is_refusal(0)', 'False'],
      ['is_refusal(False)', 'True'],
      'Identity distinguishes the singleton False from other false-like values.',
    ),
  ),
  practice(
    'raises',
    'Prove an error is raised',
    'Would the test still pass if the function returned normally?',
    'A negative test must fail when its expected exception is missing. Catch only the intended type.',
    trace(
      'try:\n    print(int(x))\nexcept ValueError:\n    print("caught")',
      ['"4"', '4'],
      ['"?"', 'caught'],
      ['"0"', '0'],
      [
        'print(issubclass(TypeError, ValueError))',
        'False',
        'The two exceptions share a parent but neither one specialises the other.',
      ],
      'A try block can finish normally. An else clause can flag that unwanted outcome.',
    ),
    suite(
      'Test quantity(n) from project. Nonnegative integers pass through. A negative must raise ValueError, and another exception class must fail the test.',
      [
        'def quantity(n):\n    if n < 0: raise ValueError\n    return n',
        'def quantity(n):\n    if n>=0: return n\n    raise ValueError("bad")',
      ],
      [
        ['def quantity(n):\n    return max(n,0)', 'A negative returned normally.'],
        ['def quantity(n):\n    if n<0: raise TypeError\n    return n', 'The error was TypeError.'],
        ['def quantity(n):\n    if n<=0: raise ValueError\n    return n', 'Zero raised an exception.'],
      ],
      `from project import quantity
def test_quantity():
    assert quantity(0) == 0
    try:
        quantity(-1)
    except ValueError:
        pass
    else:
        assert False`,
      'from project import quantity\ndef test_quantity():\n    assert quantity(1)==1',
      'Check zero separately. In the negative case let unexpected exceptions escape and fail explicitly in else.',
    ),
    small(
      'Return the exception class name from an exception instance.',
      'error_name(error)',
      'type(error).__name__',
      ['error_name(ValueError())', '"ValueError"'],
      ['error_name(KeyError("a"))', '"KeyError"'],
      'The class describes the error category independently of its message.',
    ),
  ),
  practice(
    'discovery',
    'Find the missing test',
    'Did a test fail or did the runner find none?',
    'Check the test filename, import and function name in order. A collection count of zero says nothing about the program.',
    trace(
      'print([n for n in x if n.startswith("test_")])',
      ['["check","test_add"]', "['test_add']"],
      ['["test_a","test_b"]', "['test_a', 'test_b']"],
      ['["Test_a"]', '[]'],
      [
        'print("test_project.py".endswith(".py"))',
        'True',
        'endswith checks just the suffix. A correct extension alone cannot guarantee test discovery.',
      ],
      'The local runner imports test_project.py and looks for callable names beginning with test_.',
    ),
    program(
      'Write report(found, failed) for the simple runner. Return "none" if no tests were found, "failed" if any failed and "passed" otherwise. External exercise after download: run python -m pytest -q on your computer and compare collection with an assertion failure.',
      `def report(found, failed):
    if not found:
        return "none"
    return "failed" if failed else "passed"`,
      cases(['report(0,0)', '"none"'], ['report(2,1)', '"failed"'], ['report(3,0)', '"passed"']),
      ['if not found', 'if not failed'],
      'Check discovery first. Zero failures can mean that no tests ran.',
    ),
    small(
      'Given a list of function names, return the number starting with test_.',
      'collected(names)',
      'sum(n.startswith("test_") for n in names)',
      ['collected(["test_x","check_test_y"])', '1'],
      ['collected([])', '0'],
      'The local prefix must begin the name.',
    ),
  ),
  practice(
    'returns-desk',
    'Build a return desk test suite',
    'Which faulty return policies can your tests expose?',
    'Good tests accept equivalent implementations and reject changes to a rule. Isolate each edge so a failure explains the difference.',
    trace(
      'print(0 <= x <= 14)',
      ['14', 'True'],
      ['15', 'False'],
      ['-1', 'False'],
      [
        'print(list(range(13,16)))',
        '[13, 14, 15]',
        'A range stops before sixteen. These three days straddle the final permitted day.',
      ],
      'Check the last allowed day and the next day. A negative age has a different contract.',
    ),
    suite(
      'Import allowed(days) from project. Write plain Python tests. Returns are allowed through day 14 inclusive, refused later and invalid before day zero. Negative ages must raise ValueError.',
      [returns('days <= 14'), returns('days < 15', 'raise ValueError')],
      [
        [returns('days <= 15'), 'A late cutoff accepts day 15.'],
        [returns('days < 14'), 'An early cutoff rejects day 14.'],
        [returns('days <= 14', 'return False'), 'A negative age was silently refused.'],
      ],
      `from project import allowed

def test_last():
    assert allowed(14) is True
    assert allowed(15) is False

def test_negative():
    try:
        allowed(-1)
    except ValueError:
        pass
    else:
        assert False, "Expected ValueError"`,
      'from project import allowed\ndef test_normal():\n    assert allowed(7)',
      'Probe days 14 and 15 separately. An explicit failure after a normal return distinguishes False from an exception.',
    ),
    suite(
      'Test free(minutes) from project. A delivery is free starting at 30 minutes. Expose both adjacent cutoff errors.',
      ['def free(minutes):\n    return minutes >= 30', 'def free(minutes):\n    return minutes > 29'],
      [
        ['def free(minutes):\n    return minutes > 30', 'Minute 30 was charged.'],
        ['def free(minutes):\n    return minutes >= 29', 'Minute 29 was free.'],
      ],
      'from project import free\ndef test_free():\n    assert not free(29)\n    assert free(30)',
      'from project import free\ndef test_free():\n    assert free(40)',
      'Adjacent minutes across the threshold catch either shift.',
    ),
  ),
]
