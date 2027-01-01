import { practice, trace, program, cases, small } from './model'
export const tools = [
  practice(
    'scope',
    'Replace global state',
    'Does a second call depend on who called the function first?',
    'Local variables start fresh on each call. Pass shared state explicitly and return the next value.',
    trace(
      'count = 10\ndef advance(count):\n    return count + 1\nprint(advance(x), count)',
      ['3', '4 10'],
      ['8', '9 10'],
      ['0', '1 10'],
      [
        'def start():\n    n=0\n    return n+1\nprint(start(), start())',
        '1 1',
        'Every call initialises its own local counter before adding one.',
      ],
      'The local parameter shadows the outer name. Track them separately.',
    ),
    program(
      'Write count(readings, limit) returning how many values meet or exceed limit. Replace any global counter with a local value. Repeated calls must be independent.',
      `def count(readings, limit):
    total = 0
    for value in readings:
        if value >= limit:
            total += 1
    return total`,
      cases(
        ['count([3,5,1],3)', '2'],
        ['count([],3)', '0'],
        ['count([3,5,1],4)', '1'],
        ['count([0],0)', '1'],
      ),
      ['total = 0', 'total = 1'],
      'Initialise from zero within the function and pass the threshold as an argument.',
    ),
    small(
      'Return a new total from the previous value and a list of changes.',
      'update(previous, changes)',
      'previous + sum(changes)',
      ['update(4,[1,-3])', '2'],
      ['update(0,[])', '0'],
      'The caller decides which value to carry to the next call.',
    ),
  ),
  practice(
    'annotations',
    'Hints and runtime behaviour',
    'Will Python enforce a type hint by itself?',
    'Annotations describe a contract for readers and static tools. Runtime behaviour still depends on the actual operations.',
    trace(
      'def twice(n: int) -> int:\n    return n * 2\nprint(twice(x))',
      ['3', '6'],
      ['"ha"', 'haha'],
      ['0', '0'],
      [
        'def label():\n    """Print a label."""\nprint(label.__doc__)',
        'Print a label.',
        'The first string in the function body is stored as documentation. Reading it does not call the function.',
      ],
      'String repetition can succeed even when a static checker would flag the argument.',
    ),
    program(
      'Write double(n) with an int parameter annotation, int return annotation and a short docstring. Return n + n. Test an integer. Outside the Hub, compare a type checker warning for a string with a runtime error from adding incompatible types.',
      `def double(n: int) -> int:
    """Return twice the supplied integer."""
    return n+n`,
      `from project import double
from typing import get_type_hints
def test_description():
    hints=get_type_hints(double)
    assert hints["return"] is int and hints["n"] is int
    assert (double.__doc__ or "").strip()
    assert double(4)==8 and double(-2)==-4`,
      ['-> int', '-> str'],
      'The first string in a function body becomes its docstring. Use a colon for a parameter annotation and an arrow for the result.',
    ),
    small(
      'Return the docstring of a helper, or the empty string when none is present.',
      'doc(fn)',
      'fn.__doc__ or ""',
      ['doc(lambda:0)', '""'],
      ['doc(len)', 'len.__doc__'],
      'An undocumented function has __doc__ equal to None.',
    ),
  ),
  practice(
    'options',
    'Default options and help',
    'What happens when a caller omits an option?',
    'A parser can supply defaults, describe accepted options and reject unrecognised arguments. Pass a list to keep each run reproducible.',
    trace(
      'print(x.get("limit",3))',
      ['{"limit":5}', '5'],
      ['{}', '3'],
      ['{"limit":0}', '0'],
      [
        'print(["--rows","4"][1])',
        '4',
        'Index one retrieves a command-line token. It is still text before the parser converts it.',
      ],
      'A supplied zero overrides a default. Command-line tokens start as strings.',
    ),
    program(
      'Write options(args) with argparse and an explicit list. Return the integer value of --rows, default 3. Return "help" for --help and "invalid" for an unknown option or bad number. Catch SystemExit instead of closing the runner.',
      `import argparse
def options(args):
    parser = argparse.ArgumentParser(prog="trail")
    parser.add_argument("--rows",type=int,default=3,help="rows to display")
    try:
        return parser.parse_args(args).rows
    except SystemExit as error:
        return "help" if error.code == 0 else "invalid"`,
      cases(
        ['options([])', '3'],
        ['options(["--rows","0"])', '0'],
        ['options(["--rows","7"])', '7'],
        ['options(["--help"])', '"help"'],
        ['options(["--bad"])', '"invalid"'],
        ['options(["--rows","x"])', '"invalid"'],
      ),
      ['default=3', 'default=1'],
      'Call parse_args with the supplied list. Exit status zero means help was requested, while an error has nonzero status.',
    ),
    small(
      'Return the value of a --port=NUMBER string as an integer.',
      'port(option)',
      'int(option.split("=")[1])',
      ['port("--port=8080")', '8080'],
      ['port("--port=1")', '1'],
      'A separator splits the option name from its numeric text.',
    ),
  ),
  practice(
    'unpack',
    'Unpack a call',
    'Can two arguments claim the same parameter?',
    'A star expands positional arguments and two stars expand keyword arguments. Every required parameter must be filled exactly once.',
    trace(
      'def mix(a,b=2):\n    return a+b\ntry:\n    print(mix(*x))\nexcept TypeError:\n    print("bad call")',
      ['[4]', '6'],
      ['[3,4]', '7'],
      ['[]', 'bad call'],
      [
        'def f(a):\n    return a\nprint(f(**{"a":8}))',
        '8',
        'A double star maps the dictionary key to the parameter with that exact name.',
      ],
      'Fill positional slots first. Defaults cover only unfilled optional slots.',
    ),
    program(
      'Write deliver(args, kwargs). Call an inner function tag(name, n=1) that repeats name n times. Unpack args and kwargs. Return "bad" for missing, extra or duplicate arguments.',
      `def deliver(args, kwargs):
    def tag(name,n=1):
        return name*n
    try:
        return tag(*args,**kwargs)
    except TypeError:
        return "bad"`,
      cases(
        ['deliver(["A"],{"n":3})', '"AAA"'],
        ['deliver([],{"name":"B"})', '"B"'],
        ['deliver([],{})', '"bad"'],
        ['deliver(["A",2,3],{})', '"bad"'],
        ['deliver(["A"],{"name":"B"})', '"bad"'],
      ),
      ['tag(*args,**kwargs)', 'tag(*args)'],
      'Expand both collections at the call site. Python rejects a second binding for a name that already has a positional value.',
    ),
    small(
      'Return the sum of any number of integer arguments.',
      'total(*values)',
      'sum(values)',
      ['total()', '0'],
      ['total(3,5,-1)', '7'],
      'In a definition, the star collects positional values into a tuple.',
    ),
  ),
  practice(
    'lazy',
    'Measure how far you read',
    'How much input must you read to produce just the first result?',
    'A list comprehension builds the entire result. A generator advances on demand and a loop can stop as soon as it finds a match.',
    trace(
      'source = iter(x)\nprint(next((n for n in source if n>0),None), next(source,None))',
      ['[-1,3,5]', '3 5'],
      ['[2,8]', '2 8'],
      ['[]', 'None None'],
      [
        'source=iter([2,4,8])\nprint([v for v in source][0],next(source,None))',
        '2 None',
        'The list is fully constructed before indexing. The original iterator is already exhausted.',
      ],
      'The second next reads the item immediately after the match. An eager list consumes everything first.',
    ),
    program(
      'Write first(source). Return the first even number or None. Leave the iterator positioned immediately after the match. Compare a loop, a list comprehension and a generator expression.',
      `def first(source):
    return next((n for n in source if n%2==0),None)`,
      `from project import first
def test_position():
    it=iter([1,4,8])
    assert first(it)==4
    assert next(it)==8
    assert first(iter([5])) is None
    assert first(iter([0]))==0`,
      ['(n for n in source if n%2==0)', 'iter([n for n in source if n%2==0])'],
      'Pass the generator to next with a default. Constructing a list would consume values beyond the first match.',
    ),
    small(
      'Return the first nonempty word or None.',
      'word(words)',
      'next((w for w in words if w),None)',
      ['word(["","a","b"])', '"a"'],
      ['word([])', 'None'],
      'The generator skips empty strings only until the first usable word.',
    ),
  ),
  practice(
    'trail',
    'Build a trail counter',
    'When is it already too late to stop reading?',
    'Check a zero request before touching the source. For a positive request stop immediately after storing the last required value.',
    trace(
      'from itertools import islice\nitems = iter([5,8,9])\nprint(list(islice(items,x)),next(items,None))',
      ['1', '[5] 8'],
      ['2', '[5, 8] 9'],
      ['0', '[] 5'],
      [
        'print([n for n in [None,0,2] if n is not None])',
        '[0, 2]',
        'An explicit None check preserves a genuine zero in the order received.',
      ],
      'Each next consumes a value. Checking the limit at the start of the next loop body is too late.',
    ),
    program(
      'Write trail(source, n). From a one-pass iterator of integers and None, return the first n nonnegative readings in order. Stop immediately, even if n is zero. For a short stream return what exists. n is nonnegative.',
      `def trail(source, n):
    if n==0:
        return []
    result=[]
    for value in source:
        if value is not None and value>=0:
            result.append(value)
            if len(result)==n:
                break
    return result`,
      `from project import trail
def limited(items):
    yield from items
    raise AssertionError("One reading too far")
def test_limit():
    assert trail(limited([]),0)==[]
    assert trail(limited([None,0,-2,4]),2)==[0,4]
    assert trail(iter([9,-1]),3)==[9]
    assert trail(iter([]),2)==[]
    assert trail(iter([2,1,2]),3)==[2,1,2]`,
      ['value>=0', 'value>0'],
      'Return early on zero. Break in the very same turn that fills the list so the source is never over-read.',
    ),
    small(
      'Return up to two nonempty codes from a one-pass collection.',
      'codes(source)',
      'list(__import__("itertools").islice((c for c in source if c),2))',
      ['codes(iter(["","A","B","C"]))', '["A","B"]'],
      ['codes(iter([]))', '[]'],
      'Filter lazily and ask islice for only two successful matches.',
    ),
  ),
]
