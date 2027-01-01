import { practice, trace, program, cases, small } from './model'
export const patterns = [
  practice(
    'full-field',
    'A whole field or a fragment',
    'Can a match inside a sentence certify the entire field?',
    'search finds a matching part. fullmatch requires the entire input to match the pattern.',
    trace(
      'import re\nprint(bool(re.fullmatch("[A-Z][0-9]", x)))',
      ['"Q3"', 'True'],
      ['"Q3?"', 'False'],
      ['""', 'False'],
      [
        'import re\nprint(re.search("[A-Z][0-9]", "go A4!").group())',
        'A4',
        'search stops at the first uppercase letter followed by a digit. group retrieves only the matched part.',
      ],
      'Check the characters before and after the apparent match.',
    ),
    program(
      'Write valid(code) accepting exactly two uppercase ASCII letters, a hyphen and three ASCII digits. Return a Boolean. Try both valid examples and counterexamples.',
      `import re
def valid(code):
    return bool(re.fullmatch(r"[A-Z]{2}-[0-9]{3}", code))`,
      cases(
        ['valid("AB-007")', 'True'],
        ['valid("aB-007")', 'False'],
        ['valid("AB-123x")', 'False'],
        ['valid("!AB-003")', 'False'],
        ['valid("AB-１２３")', 'False'],
        ['valid("A-3")', 'False'],
      ),
      ['fullmatch', 'search'],
      'Use fixed repetition counts. ASCII digit ranges keep other digit alphabets outside the contract.',
    ),
    small(
      'Return True if a literal dot appears anywhere in a filename.',
      'dotted(name)',
      '"." in name',
      ['dotted("data")', 'False'],
      ['dotted("a.csv")', 'True'],
      'A substring test avoids the wildcard meaning of a regex dot.',
    ),
  ),
  practice(
    'captures',
    'Shape and meaning',
    'Could 29:90 look like a time but fail as a value?',
    'Use capture groups to split fields. Convert their values and test the allowed ranges separately.',
    trace(
      'import re\nm = re.fullmatch("([0-9]{2})h", x)\nprint(int(m[1]) if m else "bad")',
      ['"04h"', '4'],
      ['"4h"', 'bad'],
      ['"25h"', '25'],
      [
        'print(0 <= int("24") < 24)',
        'False',
        'Convert the text to a number first. The strict upper bound excludes the first hour of the next day.',
      ],
      'The pattern alone checks length and suffix. A captured number can still be out of range.',
    ),
    program(
      'Write clock(text). Return (hour, minute) as integers for exactly HH:MM using ASCII digits, hours 00–23 and minutes 00–59. Otherwise return None.',
      `import re
def clock(text):
    m = re.fullmatch(r"([0-9]{2}):([0-9]{2})", text)
    if m:
        h, minute = map(int, m.groups())
        if h < 24 and minute < 60:
            return h, minute`,
      cases(
        ['clock("00:00")', '(0,0)'],
        ['clock("23:59")', '(23,59)'],
        ['clock("24:00")', 'None'],
        ['clock("10:60")', 'None'],
        ['clock("1:05")', 'None'],
        ['clock("11:00 PM")', 'None'],
      ),
      ['h < 24', 'h <= 24'],
      'Check for a match before reading groups. After conversion the bounds decide whether the time exists.',
    ),
    small(
      'Given a two-digit month string, return whether it is in range.',
      'month(text)',
      '1 <= int(text) <= 12',
      ['month("00")', 'False'],
      ['month("12")', 'True'],
      'A valid shape alone would allow month zero.',
    ),
  ),
  practice(
    'validators',
    'Choose a validator',
    'Which layer knows that a date really exists?',
    'String checks can locate separators, regex can check structure, and a calendar library can check actual dates.',
    trace(
      'from datetime import date\ntry:\n    print(date.fromisoformat(x).day)\nexcept ValueError:\n    print("bad")',
      ['"2024-02-29"', '29'],
      ['"2023-02-29"', 'bad'],
      ['"2024-01-01"', '1'],
      [
        'print("2024-13-01".count("-"))',
        '2',
        'Counting hyphens says nothing about the month value. The shape passes even for an impossible date.',
      ],
      'These are recorded results from Python’s datetime library. Compare leap and ordinary years.',
    ),
    program(
      'Write audit(text) returning three Booleans in a tuple. Check for two hyphens, then exact ASCII YYYY-MM-DD shape, then whether that shaped date exists using datetime.date. The editor runs the library locally.',
      `import re
from datetime import date
def audit(text):
    shape = bool(re.fullmatch(r"[0-9]{4}-[0-9]{2}-[0-9]{2}", text))
    try:
        valid = shape and bool(date.fromisoformat(text))
    except ValueError:
        valid = False
    return text.count("-")==2,shape,valid`,
      cases(
        ['audit("2024-02-29")', '(True,True,True)'],
        ['audit("2023-02-29")', '(True,True,False)'],
        ['audit("x-y-z")', '(True,False,False)'],
        ['audit("20200101")', '(False,False,False)'],
      ),
      ['valid = False', 'valid = shape'],
      'A library may accept other valid forms. Require the specified shape as well as successful parsing.',
    ),
    small(
      'Return True if an identifier starts with the literal prefix ID:.',
      'prefixed(text)',
      'text.startswith("ID:")',
      ['prefixed("ID:7")', 'True'],
      ['prefixed("XID:7")', 'False'],
      'A fixed prefix needs no regular expression.',
    ),
  ),
  practice(
    'shelf',
    'Build a shelf-label reader',
    'How can you preserve a leading zero while checking the shelf number?',
    'Keep the display text and convert only a copy for range checks. Extraction and whole-field validation have different contracts.',
    trace(
      'print(x if 1 <= int(x[1:]) <= 16 else "bad")',
      ['"A01"', 'A01'],
      ['"B17"', 'bad'],
      ['"M16"', 'M16'],
      [
        'import re\nprint(re.findall(r"[A-Z][0-9]{2}", "C02 B09"))',
        "['C02', 'B09']",
        'findall collects both matching substrings in reading order. Each element remains text with its leading zero.',
      ],
      'The original label still holds the zero after a temporary conversion to int.',
    ),
    program(
      'Write label(text) for one uppercase ASCII aisle letter and two digits 01–16. Return the unchanged label or None. Also write scan(note) returning all valid whole labels in order, separated from words by whitespace or punctuation.',
      `import re
pattern = r"[A-Z](?:0[1-9]|1[0-6])"
def label(text):
    if re.fullmatch(pattern,text):
        return text

def scan(note):
    return re.findall(r"\\b"+pattern+r"\\b",note)`,
      cases(
        ['label("D01")', '"D01"'],
        ['label("A16")', '"A16"'],
        ['label("A00")', 'None'],
        ['label("Z17")', 'None'],
        ['label("A02 now")', 'None'],
        ['label("")', 'None'],
        ['scan("A00 C16, B02. B17 AA01 Z090")', '["C16","B02"]'],
        ['scan("empty")', '[]'],
      ),
      ['fullmatch', 'search'],
      'Use fullmatch for the field. Word boundaries prevent extracting a valid prefix from a longer identifier.',
    ),
    small(
      'Given valid labels, return only their aisle letters in order, including repetitions.',
      'aisles(labels)',
      '[tag[0] for tag in labels]',
      ['aisles(["Z01","Z12","A10"])', '["Z","Z","A"]'],
      ['aisles([])', '[]'],
      'After validation the first position has a reliable meaning.',
    ),
  ),
]
