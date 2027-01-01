import { practice, trace, program, cases, small } from './model'
export const exceptions = [
  practice(
    'diagnose',
    'Read the last line first',
    'Did the program fail to parse, find a name or convert a value?',
    'SyntaxError prevents execution. NameError means a name is missing at runtime. ValueError can signal a failed conversion.',
    trace(
      'try:\n    print(int(x))\nexcept ValueError as error:\n    print(type(error).__name__)',
      ['"03"', '3'],
      ['"three"', 'ValueError'],
      ['""', 'ValueError'],
      [
        'try:\n    print(missing)\nexcept NameError as e:\n    print(type(e).__name__)',
        'NameError',
        'Evaluating the print argument fails before print runs. The handler reports the missing name.',
      ],
      'Conversion needs numeric text. The final traceback line names the exception.',
    ),
    program(
      'Write locate(line, error). For SyntaxError return "syntax", for NameError "name", and for ValueError "value", followed by a space and the line number. Read the last traceback entry for the failing line.',
      `def locate(line, error):
    kinds = {"SyntaxError":"syntax","NameError":"name","ValueError":"value"}
    return f"{kinds[error]} {line}"`,
      cases(
        ['locate(2,"NameError")', '"name 2"'],
        ['locate(7,"ValueError")', '"value 7"'],
        ['locate(1,"SyntaxError")', '"syntax 1"'],
      ),
      ['"name"', '"value"'],
      'Use the exception class to decide which operation to investigate, then report the supplied line.',
    ),
    small(
      'Return True if the interpreter can start running a file whose only reported error has this class name. The choices are NameError, ValueError and SyntaxError.',
      'started(error)',
      'error != "SyntaxError"',
      ['started("SyntaxError")', 'False'],
      ['started("NameError")', 'True'],
      'A missing name can only be noticed when Python reaches it.',
    ),
  ),
  practice(
    'narrow',
    'Protect one operation',
    'What if a later step also raises ValueError?',
    'Protect only the conversion. Run the next operation after the handler or in else so its own error remains visible.',
    trace(
      `try:
    n = int(x)
except ValueError:
    print("bad")
else:
    print(n + 1)`,
      ['"5"', '6'],
      ['"five"', 'bad'],
      ['"0"', '1'],
      [
        'print(isinstance(ValueError(), Exception))',
        'True',
        'ValueError belongs to the Exception family. Catching that entire family could hide unrelated bugs.',
      ],
      'The else block runs after a successful conversion, including zero.',
    ),
    program(
      'Write send(text, save). Convert text to an integer. Return None on a bad conversion. Otherwise call save(number) and return its result. Let errors raised by save reach the caller.',
      `def send(text, save):
    try:
        n = int(text)
    except ValueError:
        return None
    return save(n)`,
      `from project import send
def test_conversion():
    assert send("3", lambda n:n+1)==4
    assert send("bad",lambda n:1/0) is None
def test_storage():
    def full(n):
        raise ValueError("full")
    try:
        send("0",full)
    except ValueError as e:
        assert str(e)=="full"
    else:
        assert False, "The storage error was swallowed"`,
      ['n = int(text)', 'return save(int(text))'],
      'A successful conversion ends the protected block before save runs.',
    ),
    small(
      'Look up a key and return None only if it is absent. A stored zero stays zero.',
      'lookup(row, key)',
      'row.get(key)',
      ['lookup({"n":0},"n")', '0'],
      ['lookup({},"n")', 'None'],
      'get supplies the default only for a missing key.',
    ),
  ),
  practice(
    'end-input',
    'Blank, invalid or finished',
    'Is a blank line the same as running out of lines?',
    'input returns an empty string for a blank line. At the end of the stream it raises EOFError instead.',
    trace(
      'stream = iter(x)\nprint(repr(next(stream, None)))',
      ['["8"]', "'8'"],
      ['[]', 'None'],
      ['[""]', "''"],
      [
        'print(list("bad\\n\\n".splitlines()))',
        "['bad', '']",
        'The second newline closes an empty line. splitlines keeps that line without inventing a third one.',
      ],
      'Use a separate marker for exhaustion. A blank string still counts as an entry.',
    ),
    program(
      'Write read_one() to call input() once. Return "end" for EOF, "blank" for whitespace or an empty line, "bad" for other non-integers, and the integer otherwise.',
      `def read_one():
    try:
        line = input()
    except EOFError:
        return "end"
    if not line.strip():
        return "blank"
    try:
        return int(line)
    except ValueError:
        return "bad"`,
      `from project import read_one
from unittest.mock import patch
def test_lines():
    with patch("builtins.input",side_effect=[""," ","0","x",EOFError()]):
        assert [read_one() for _ in range(5)]==["blank","blank",0,"bad","end"]`,
      ['return "end"', 'return "blank"'],
      'Catch EOFError at the read. Strip whitespace before deciding whether to attempt conversion.',
    ),
    small(
      'Return the first supplied line, including blanks, or None for an empty list.',
      'peek(lines)',
      'lines[0] if lines else None',
      ['peek([""])', '""'],
      ['peek([])', 'None'],
      'Check whether the list contains a line before testing the text itself.',
    ),
  ),
  practice(
    'rain',
    'Build a rainfall log',
    'How do you distinguish no valid observations from a dry day?',
    'Track whether any reading succeeded separately from the running total. A zero can be a valid measurement.',
    trace(
      'valid = [v for v in x if v >= 0]\nprint(sum(valid) if valid else "empty")',
      ['[0,-2]', '0'],
      ['[3,-1,1]', '4'],
      ['[]', 'empty'],
      [
        'print(float("1.25") + float("0.75"))',
        '2.0',
        'Both conversions produce floats, so the sum also displays a decimal point.',
      ],
      'Count valid entries. A zero total alone cannot tell you if the log is empty.',
    ),
    program(
      'Write rainfall() to read decimal lines with input() until EOF. Skip blanks. Count negative or unparseable lines as invalid. Return (total, invalid_count), using None for the total if there are no valid readings. Inputs are ordinary finite measurements.',
      `def rainfall():
    total = None
    errors = 0
    while True:
        try:
            line = input()
        except EOFError:
            return total, errors
        if not line.strip():
            continue
        try:
            n = float(line)
            if n < 0:
                raise ValueError
        except ValueError:
            errors += 1
            continue
        total = (total or 0) + n`,
      `from project import rainfall
from unittest.mock import patch
def test_rain():
    for lines, expected in [
        ([], (None,0)), (["0"], (0,0)), (["bad"],(None,1)),
        (["1.25","bad","-1","","2","x"],(3.25,3)),
        ([" ","-2","0.5"],(0.5,1))]:
        with patch("builtins.input",side_effect=lines+[EOFError()]):
            assert rainfall()==expected, lines`,
      ['if n < 0', 'if n <= 0'],
      'Start with a missing total. Update it only after a successful conversion and sign check. EOF returns the accumulated result.',
    ),
    small(
      'Return the number of measured days. None means missing and zero is measured.',
      'days(log)',
      'sum(v is not None for v in log)',
      ['days([None,0,3])', '2'],
      ['days([])', '0'],
      'Check explicitly for a missing reading.',
    ),
  ),
]
