import { practice, trace, program, cases, small } from './model'
export const libraries = [
  practice(
    'imports',
    'An import without a prompt',
    'What runs when another file imports your program?',
    'Python executes top-level statements on import. A __main__ guard keeps interactive work for direct execution.',
    trace(
      'print("prompt" if x == "__main__" else "import " + x)',
      ['"project"', 'import project'],
      ['"__main__"', 'prompt'],
      ['"main"', 'import main'],
      [
        'import math\nprint(math.isqrt(24))',
        '4',
        'isqrt gives the largest whole number whose square still fits. The next square would be 25.',
      ],
      'Compare the module name with the exact special name, including both pairs of underscores.',
    ),
    program(
      'In project.py define double(n) returning twice n. When run directly, read one integer and print its double. An import from test_project.py must be silent and read nothing.',
      `def double(n):
    return n*2

if __name__ == "__main__":
    print(double(int(input())))`,
      `from contextlib import redirect_stdout
from io import StringIO
from runpy import run_path
from unittest.mock import patch
def test_import():
    with redirect_stdout(StringIO()) as out, patch("builtins.input",side_effect=[]):
        from project import double
        assert double(6)==12 and double(-2)==-4
    assert not out.getvalue()
def test_run():
    with redirect_stdout(StringIO()) as out, patch("builtins.input",return_value="7"):
        run_path("project.py",run_name="__main__")
    assert out.getvalue().strip()=="14"`,
      ['== "__main__"', '!= "__main__"'],
      'Define the helper at module level. Put the input and print calls inside the guard.',
    ),
    small(
      'Return True only for direct execution.',
      'direct(name)',
      'name == "__main__"',
      ['direct("project")', 'False'],
      ['direct("__main__")', 'True'],
      'Importing a file assigns its module name instead of __main__.',
    ),
  ),
  practice(
    'samples',
    'Test a random draw',
    'How can two different draws both be correct?',
    'Check size, membership and uniqueness when sampling without replacement. A median resists an extreme reading better than a mean.',
    trace(
      'from statistics import median\nprint(median(x))',
      ['[1,2,90]', '2'],
      ['[1,5]', '3.0'],
      ['[0]', '0'],
      [
        'print(len(set(["a","a","b","c"])))',
        '3',
        'The set keeps one copy of each value. Repeating a letter cannot increase its size.',
      ],
      'Sort mentally to find the middle. Two middle values contribute equally.',
    ),
    program(
      'Write pick(values) for at least three distinct integers. Return (median of all values, list of three randomly sampled values without replacement). Use statistics and random. The checks accept any valid draw.',
      `from statistics import median
from random import sample
def pick(values):
    return median(values), sample(values, 3)`,
      `from project import pick
def test_properties():
    for data, middle in [([9,1,3],3),([1,2,5,101],3.5),([8,-1,0,3,7],3)]:
        center, draw = pick(data[:])
        assert center==middle
        assert isinstance(draw,list) and len(draw)==len(set(draw))==3
        assert set(draw)<=set(data)`,
      ['sample(values, 3)', '[values[0]]*3'],
      'Compute the statistic before the draw. Compare the draw against the source, without requiring a particular order.',
    ),
    small(
      'Return True if three selected seats are all distinct and belong to the supplied set.',
      'valid(draw, seats)',
      'len(draw) == len(set(draw)) == 3 and set(draw) <= seats',
      ['valid([1,2,3],{1,2,3,4})', 'True'],
      ['valid([1,1,2],{1,2})', 'False'],
      'The list length counts choices. The set length counts distinct seats.',
    ),
  ),
  practice(
    'argv',
    'Command arguments and exit status',
    'Does the argument list include the program name?',
    'A complete argv starts with a program name. Check the argument count before indexing. Zero normally signals success.',
    trace(
      'print(x[1:] if len(x) == 2 else "usage")',
      ['["sky","east"]', "['east']"],
      ['["sky"]', 'usage'],
      ['["sky","a","b"]', 'usage'],
      [
        'print(len(["map.py","north","east"])-1)',
        '2',
        'Subtract one from the list length because the first entry names the script.',
      ],
      'Skip the program name when counting user arguments.',
    ),
    program(
      'Write parse(argv) including the program name. Exactly one nonblank argument returns (0, stripped argument). Missing, blank or extra arguments return (2, "usage"). Do not exit the interpreter.',
      `def parse(argv):
    if len(argv) != 2 or not argv[1].strip():
        return 2, "usage"
    return 0, argv[1].strip()`,
      cases(
        ['parse(["sky"," East "])', '(0,"East")'],
        ['parse(["sky"])', '(2,"usage")'],
        ['parse(["sky","A","B"])', '(2,"usage")'],
        ['parse(["sky"," "])', '(2,"usage")'],
      ),
      ['!= 2', '< 2'],
      'Reject the wrong length before touching argv[1]. Returning status as data keeps the parser testable.',
    ),
    small(
      'Return True for a successful status code.',
      'success(code)',
      'code == 0',
      ['success(0)', 'True'],
      ['success(2)', 'False'],
      'Zero means success even though its truth value is false.',
    ),
  ),
  practice(
    'packages',
    'Install name or import name',
    'Which name belongs in a dependency list?',
    'A distribution can provide a differently named import. Use the package manifest to translate between the two.',
    trace(
      'names = {"PIL":"Pillow", "yaml":"PyYAML"}\nprint(names.get(x,"unknown"))',
      ['"PIL"', 'Pillow'],
      ['"yaml"', 'PyYAML'],
      ['"Pillow"', 'unknown'],
      [
        'print("Pillow==10.0".split("==")[1])',
        '10.0',
        'Splitting at the version pin puts the version in the second position.',
      ],
      'Start from the missing module in ModuleNotFoundError and look up the distribution. These are recorded examples.',
    ),
    program(
      "Write dependency(message, manifest). Given a message like No module named 'PIL.Image' and a dictionary from import root to package name, return the package for the root or None. No packages are installed here.",
      `def dependency(message, manifest):
    name = message.split("'")[1].split(".")[0]
    return manifest.get(name)`,
      cases(
        [`dependency("No module named 'PIL.Image'",{"PIL":"Pillow"})`, '"Pillow"'],
        [`dependency("No module named 'yaml'",{"yaml":"PyYAML"})`, '"PyYAML"'],
        [`dependency("No module named 'tool'",{})`, 'None'],
      ),
      ['.split(".")[0]', ''],
      'Extract the quoted module path and keep the first component before consulting the manifest.',
    ),
    small(
      'Return the distribution name from a line with an optional == version pin.',
      'distribution(line)',
      'line.split("==")[0].strip()',
      ['distribution("Widget==2")', '"Widget"'],
      ['distribution(" Tool ")', '"Tool"'],
      'The version belongs to the requirement, not the Python import statement.',
    ),
  ),
  practice(
    'reply',
    'A failed request or bad data',
    'What can you conclude when no response arrives?',
    'Separate transport, status and payload. A successful status still leaves the shape and types of the data to check.',
    trace(
      'print("offline" if x is None else x.get("status","missing"))',
      ['{"status":200}', '200'],
      ['None', 'offline'],
      ['{}', 'missing'],
      [
        'import json\nprint(json.loads(\'{"seats":0}\')["seats"])',
        '0',
        'The JSON number becomes a Python integer. Indexing the decoded object retrieves the stored zero.',
      ],
      'An empty dictionary is a response. Only None stands for no response.',
    ),
    program(
      'Write seats(reply). Return "offline" for None or a status other than 200. With status 200, return a nonnegative integer from seats, otherwise "invalid". Reject Booleans.',
      `def seats(reply):
    if reply is None or reply.get("status") != 200:
        return "offline"
    n = reply.get("seats")
    return n if type(n) is int and n >= 0 else "invalid"`,
      cases(
        ['seats(None)', '"offline"'],
        ['seats({"status":503})', '"offline"'],
        ['seats({"status":200,"seats":0})', '0'],
        ['seats({"status":200})', '"invalid"'],
        ['seats({"status":200,"seats":True})', '"invalid"'],
        ['seats({"status":200,"seats":-2})', '"invalid"'],
      ),
      ['n >= 0', 'n > 0'],
      'Check the status before the field. type(n) is int distinguishes a count from True.',
    ),
    small(
      'Return the value of a temperature field called temp or "absent" when the key is missing.',
      'temperature(data)',
      'data.get("temp","absent")',
      ['temperature({"temp":0})', '0'],
      ['temperature({})', '"absent"'],
      'get preserves a present zero.',
    ),
  ),
  practice(
    'sky',
    'Build an observatory display',
    'How can the display keep working when a report is reordered?',
    'Read a supplied reply by key instead of position. An unavailable service and an unknown observation call for different messages.',
    trace(
      'print(x.get("Bay","no reading"))',
      ['{"Hill":3,"Bay":0}', '0'],
      ['{"Bay":5,"Hill":3}', '5'],
      ['{}', 'no reading'],
      [
        'print(dict([("Pier",4),("Hill",3)])["Hill"])',
        '3',
        'The list of pairs becomes a dictionary. Indexing by location selects its value directly.',
      ],
      'A location name stays meaningful after rows move.',
    ),
    program(
      'Write sky(place, reply). A supplied reply has status and an optional cloud dictionary mapping names to percentages. Return "offline" for None or non-200 status, "missing" for absent or null data, otherwise a label like Bay 0%. No network is used.',
      `def sky(place, reply):
    if reply is None or reply.get("status") != 200:
        return "offline"
    data = reply.get("cloud") or {}
    value = data.get(place)
    if value is None:
        return "missing"
    return f"{place} {value}%"`,
      cases(
        ['sky("Bay",{"status":200,"cloud":{"Hill":4,"Bay":0}})', '"Bay 0%"'],
        ['sky("Bay",{"cloud":{"Bay":0,"Hill":4},"status":200})', '"Bay 0%"'],
        ['sky("Hill",{"status":200,"cloud":{"Hill":4}})', '"Hill 4%"'],
        ['sky("Hill",None)', '"offline"'],
        ['sky("Bay",{"status":503})', '"offline"'],
        ['sky("Bay",{"status":200})', '"missing"'],
        ['sky("Bay",{"status":200,"cloud":{"Bay":None}})', '"missing"'],
      ),
      ['value is None', 'not value'],
      'Check availability first. Look up the exact place and distinguish a measured zero from missing data.',
    ),
    small(
      'Return the gate for a flight code, or "pending" if absent.',
      'gate(code, board)',
      'board.get(code,"pending")',
      ['gate("Q",{"P":8,"Q":0})', '0'],
      ['gate("X",{})', '"pending"'],
      'Use the flight code directly as the key, independent of display order.',
    ),
  ),
]
