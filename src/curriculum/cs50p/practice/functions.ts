import { practice, trace, program, cases, small } from './model'

const script = (statement: string) => `from contextlib import redirect_stdout
from io import StringIO
from runpy import run_path
from unittest.mock import patch

def test_dialogue():
    ${statement}`
export const functions = [
  practice(
    'run',
    'From file to output',
    'Which part of a saved line appears on screen?',
    'An editor changes project.py. The interpreter reads the file and checks syntax before it runs. Only calls such as print produce output.',
    trace(
      'label = "Deck" + x\nprint(label)',
      ['" A"', 'Deck A'],
      ['" B"', 'Deck B'],
      ['""', 'Deck'],
      [
        'print("2 + 3", 2 + 3)',
        '2 + 3 5',
        'Quoted digits stay text. Outside the quotes Python evaluates the addition before printing it.',
      ],
      'Quotes delimit text. Parentheses finish a call. Neither is printed.',
    ),
    program(
      'Write a program in project.py that prints Tools ready on one line and Dock 4 on the next. Run it. Remove a closing parenthesis, find the SyntaxError, then repair and check.',
      'print("Tools ready")\nprint("Dock 4")',
      script(`with redirect_stdout(StringIO()) as out:
        run_path("project.py")
    assert out.getvalue().splitlines() == ["Tools ready", "Dock 4"]`),
      ['4")', '4"'],
      'Use two print calls with matching quotes and parentheses. The line marker points near the unfinished call.',
    ),
    small(
      'A function is a named calculation. Start with def sign(): then indent return "Open" on the next line. Return the word Open.',
      'sign()',
      '"Open"',
      ['sign()', '"Open"'],
      ['sign().upper()', '"OPEN"'],
      'return passes text back to the caller so another operation can use it.',
    ),
  ),
  practice(
    'dialogue',
    'Plan a conversation',
    'Which answer goes into which name?',
    'Write the steps as comments first. Each input() consumes the next line and returns a string without its final newline.',
    trace(
      'first, second = x\nprint(second, first)',
      ["('Kai','Bell')", 'Bell Kai'],
      ["('May','Hill')", 'Hill May'],
      ["('A','A')", 'A A'],
      [
        'print("go" + "home")',
        'gohome',
        'The plus operator joins the two strings exactly. It adds no separator of its own.',
      ],
      'The order of reading and the order of printing can differ.',
    ),
    program(
      'Start with a # comment describing the plan. Read a place, then a time with input() and no prompts. Print the time followed by the place, separated by one space.',
      `# Read destination and time, then announce the time first
place = input()
time = input()
print(time, place)`,
      script(`for place, time in [("Blue Hill","09:00"),("Bay","noon")]:
        with patch("builtins.input", side_effect=[place,time]), redirect_stdout(StringIO()) as out:
            run_path("project.py")
        assert out.getvalue().strip() == time+" "+place`),
      ['print(time, place)', 'print(place, time)'],
      'Read into two separate names. print with a comma inserts a space. Comments explain the plan to people.',
    ),
    small(
      'Use def tag(first, last): and an indented return line. Put the last name first, then a comma and space, then the first name.',
      'tag(first, last)',
      'last + ", " + first',
      ['tag("Jo","Lee")', '"Lee, Jo"'],
      ['tag("P","A")', '"A, P"'],
      'Join the pieces in display order with an explicit separator.',
    ),
  ),
  practice(
    'tidy',
    'Text in a template',
    'Can stripping the ends also fix spaces in the middle?',
    'String methods return new strings. Chaining passes each result forward and an f-string inserts the finished value.',
    trace(
      'print(f"[{x.strip().lower()}]")',
      ['" HI! "', '[hi!]'],
      ['"A  B"', '[a  b]'],
      ['"  "', '[]'],
      [
        'print("  north,  ".strip().rstrip(","))',
        'north',
        'strip removes the outside spaces first. The comma is now the final character, so rstrip can remove it.',
      ],
      'Check the two ends separately from punctuation and internal spaces.',
    ),
    program(
      'Define badge(name) with def badge(name): and an indented return line. Strip outside spaces, uppercase the name and return a greeting such as Hi SAM! Keep internal spaces and punctuation.',
      'def badge(name):\n    return f"Hi {name.strip().upper()}!"',
      cases(
        ['badge(" sam ")', '"Hi SAM!"'],
        ['badge(" Jo  Jo. ")', '"Hi JO  JO.!"'],
        ['badge("")', '"Hi !"'],
      ),
      ['.strip()', ''],
      'Clean the name before inserting it between the greeting and the final exclamation mark.',
    ),
    small(
      'Return a lower-case filename ending in .txt from a title with possible outer spaces.',
      'file_name(title)',
      'title.strip().lower() + ".txt"',
      ['file_name(" NOTE ")', '"note.txt"'],
      ['file_name("Q2")', '"q2.txt"'],
      'Clean just the title, then append the literal extension.',
    ),
  ),
  practice(
    'precision',
    'Keep precision until display',
    'When should a calculation lose digits?',
    'Use / for a fractional quotient. Keep intermediate values unrounded and choose the displayed digits in the final format.',
    trace(
      'print(f"{x / 3:.2f}")',
      ['5', '1.67'],
      ['3', '1.00'],
      ['0', '0.00'],
      [
        'print(7 // 2, 7 % 2)',
        '3 1',
        'Two whole groups of two would use four. Three use six and leave one, which is the remainder.',
      ],
      'The .2f format produces text with two digits after the decimal point.',
    ),
    program(
      'Write def portion(total, parts, used): with an indented return line. Return the cost of used portions as text with exactly two decimals. Divide total by positive parts, then multiply by used.',
      'def portion(total, parts, used):\n    return f"{total / parts * used:.2f}"',
      cases(['portion(10,3,3)', '"10.00"'], ['portion(8,3,2)', '"5.33"'], ['portion(0,2,1)', '"0.00"']),
      ['total / parts', 'round(total / parts, 2)'],
      'For three thirds of ten, rounding a single third first loses a cent. Format only the product.',
    ),
    small(
      'Return the whole number of full boxes of six eggs.',
      'boxes(eggs)',
      'eggs // 6',
      ['boxes(11)', '1'],
      ['boxes(12)', '2'],
      'Floor division leaves any incomplete box out of the count.',
    ),
  ),
  practice(
    'defaults',
    'One helper, two calls',
    'What does the caller receive if you only print?',
    'A default fills an omitted argument. A returned value can be saved and used again independently of printed output.',
    trace(
      'def greet(name="Crew"):\n    return "Hi " + name\nprint(greet(*x))',
      ['["Ada"]', 'Hi Ada'],
      ['[]', 'Hi Crew'],
      ['["0"]', 'Hi 0'],
      [
        'def number():\n    print(3)\nprint(number())',
        '3\nNone',
        'The inner call prints a line but has no return statement. Its caller receives None.',
      ],
      'Here *x supplies the items as separate arguments. An empty list supplies none.',
    ),
    program(
      'Write caption(text, mark="!") returning the text with the mark appended. A caller may supply an empty mark. Call it twice and compare both results.',
      'def caption(text, mark="!"):\n    return text + mark',
      cases(['caption("Go")', '"Go!"'], ['caption("Go","?")', '"Go?"'], ['caption("Go","")', '"Go"']),
      ['return text + mark', 'print(text + mark)'],
      'A print-only helper returns None. Use the argument even when it is empty.',
    ),
    small(
      'Return a ticket price times the number of riders, defaulting to one rider.',
      'fare(price, riders=1)',
      'price * riders',
      ['fare(4)', '4'],
      ['fare(4,0)', '0'],
      'Zero overrides the default just like any other supplied value.',
    ),
  ),
  practice(
    'packets',
    'Build a seed packet label',
    'How can a single helper label different batches?',
    'Separate calculation from presentation. A returned label can be printed, stored or tested by the caller.',
    trace(
      'print(f"{x.strip().title()} | {10/3:.1f} g")',
      ['" pea "', 'Pea | 3.3 g'],
      ['"DILL"', 'Dill | 3.3 g'],
      ['" red bean "', 'Red Bean | 3.3 g'],
      [
        'print(format(5/2, ".2f"))',
        '2.50',
        'The quotient is numeric. Formatting adds the trailing zero that a plain float display would omit.',
      ],
      'The crop and the mass need different transformations.',
    ),
    program(
      'Write packet(crop, mass, count). Trim outer spaces, title-case each word, and return a label like Red Bean | 2.50 g with mass per packet to two decimals. The packet count is positive.',
      'def packet(crop, mass, count):\n    return f"{crop.strip().title()} | {mass/count:.2f} g"',
      cases(
        ['packet(" red BEAN ",5,2)', '"Red Bean | 2.50 g"'],
        ['packet("pea",10,3)', '"Pea | 3.33 g"'],
        ['packet("dill",0,1)', '"Dill | 0.00 g"'],
        ['packet("tea",1,6)', '"Tea | 0.17 g"'],
      ),
      ['mass/count', 'mass//count'],
      'Divide once per call and use the unrounded result inside the f-string. Return the complete string.',
    ),
    small(
      'Return a unit price such as $1.50/kg. Weight is positive.',
      'rate(cost, kg)',
      '"$" + format(cost/kg, ".2f") + "/kg"',
      ['rate(6,4)', '"$1.50/kg"'],
      ['rate(5,3)', '"$1.67/kg"'],
      'Format the quotient and include the currency and unit in the returned text.',
    ),
  ),
]
