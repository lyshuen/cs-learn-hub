import { pythonCheck } from '../../engine/python/grade'
import { field, editable, type Brief, type Station } from './model'

type Task = [
  name: string,
  prompt: string,
  signature: string,
  body: string,
  examples: [string, string][],
  why: string,
]
function lab(brief: Brief, tasks: Task[]) {
  return field(
    brief,
    tasks.map(([title, prompt, signature, body, cases, why]): Station => {
      const fn = signature.split('(')[0]
      const start = `def ${signature}:\n    `
      const starter = `${start}pass`
      const example =
        start +
        body.replaceAll('\n', '\n    ') +
        (fn === 'longest' ? '\n\ndef main(bits):\n    return longest(bits)' : '')
      const tests =
        'from project import ' +
        fn +
        '\n' +
        cases
          .map(
            ([args, want], i) =>
              `def test_${i}():\n    got = ${fn}(${args})\n    assert type(got) is type(${want}) and got == ${want}, repr(got)`,
          )
          .join('\n') +
        (fn === 'longest'
          ? '\nfrom project import main\ndef test_main():\n    assert main([1,1,0])==2 and main([])==0'
          : '')
      const hint = `Try ${fn}(${cases[0][0]}). Expect ${cases[0][1]} including its type.`
      return {
        title,
        prompt,
        why,
        hint,
        guide: `${brief[5]} ${why}`,
        work: { kind: 'python', tests },
        exercise: {
          starter,
          example,
          valid: editable,
          live: pythonCheck(tests, why, `Check the return type and the other inputs. ${hint}`),
          instructions: cases.map(([args, want]) => `${fn}(${args}) → ${want}`).join('\n'),
        },
      }
    }),
  )
}
export const python = [
  lab(
    [
      '6',
      'py-loop',
      'division',
      'Translate integer division',
      'Does a negative quotient round the same way in both languages?',
      'For small integers C divides toward zero. Python / yields a float and // floors. Use a positive divisor here.',
      'Flooring and truncation always agree.',
    ],
    [
      [
        'Split evenly',
        'Return a float, including whole results.',
        'share(n)',
        'return n / 2',
        [
          ['4', '2.0'],
          ['3', '1.5'],
        ],
        'A slash keeps the fractional part.',
      ],
      [
        'Full crates',
        'Count whole groups of four for non-negative n.',
        'crates(n)',
        'return n // 4',
        [
          ['7', '1'],
          ['8', '2'],
          ['0', '0'],
        ],
        'Flooring works for positive quantities.',
      ],
      [
        'Port a signed counter',
        'Match C integer division n / d for small numbers including negative n.',
        'port(n, d)',
        'return int(n / d)',
        [
          ['-7, 3', '-2'],
          ['8, 3', '2'],
          ['-1, 2', '0'],
        ],
        'Converting a small exact-enough quotient with int discards its fractional part toward zero.',
      ],
      [
        'Round down',
        'Return the floor of n divided by three.',
        'lower(n)',
        'return n // 3',
        [
          ['-1', '-1'],
          ['6', '2'],
          ['-7', '-3'],
        ],
        'Floor moves to the smaller integer even below zero.',
      ],
      [
        'Remainder',
        'Reproduce the C remainder for n divided by five. Use small integers.',
        'left(n)',
        'return n - int(n / 5) * 5',
        [
          ['-6', '-1'],
          ['7', '2'],
          ['10', '0'],
        ],
        'Subtract five times the truncated quotient.',
      ],
      [
        'Spot disagreement',
        'Return True if C and Python // would differ for n divided by two.',
        'differs(n)',
        'return int(n / 2) != n // 2',
        [
          ['-3', 'True'],
          ['-4', 'False'],
          ['3', 'False'],
        ],
        'Negative odd values separate the rules.',
      ],
      [
        'Last page',
        'Return pages of size d needed for n items including any partial page.',
        'pages(n, d)',
        'return (n + d - 1) // d',
        [
          ['0, 3', '0'],
          ['6, 3', '2'],
          ['7, 3', '3'],
        ],
        'Adding d minus one pushes only partial pages into another group.',
      ],
    ],
  ),
  lab(
    [
      '6',
      'py-loop',
      'returns',
      'Give the caller a value',
      'What can the next line actually use?',
      'Printing writes text. A function without an explicit return value gives its caller None.',
      'A printed number can be added by the caller.',
    ],
    [
      [
        'Double a reading',
        'Return twice the reading for another calculation.',
        'double(n)',
        'return 2 * n',
        [
          ['4', '8'],
          ['-1', '-2'],
        ],
        'The multiplication result travels back to the caller.',
      ],
      [
        'Build a label',
        'Return the prefix Bay and a space followed by n.',
        'label(n)',
        "return 'Bay ' + str(n)",
        [
          ['3', "'Bay 3'"],
          ['12', "'Bay 12'"],
        ],
        'str converts an integer before concatenation.',
      ],
      [
        'A usable balance',
        'Return stock minus requested if enough, otherwise return None. Zero stock is valid.',
        'balance(stock, requested)',
        'if requested <= stock:\n    return stock - requested\nreturn None',
        [
          ['5, 5', '0'],
          ['1, 2', 'None'],
          ['9, 2', '7'],
        ],
        'A result of zero differs from absence.',
      ],
      [
        'A yes or no',
        'Return whether the gate opens at 8 or later.',
        'open_at(hour)',
        'return hour >= 8',
        [
          ['7', 'False'],
          ['8', 'True'],
        ],
        'A comparison returns a boolean directly.',
      ],
      [
        'Join two calls',
        'Call convert twice on n, returning the second result.',
        'twice(convert, n)',
        'return convert(convert(n))',
        [
          ['lambda x: x+1, 3', '5'],
          ['lambda x: x*3, 2', '18'],
        ],
        'The first result becomes the second input.',
      ],
      [
        'Two outputs',
        'Return the smaller then larger value as a tuple.',
        'bounds(a, b)',
        'return min(a,b), max(a,b)',
        [
          ['8, 2', '(2, 8)'],
          ['1, 3', '(1, 3)'],
        ],
        'One tuple can be unpacked into two names.',
      ],
      [
        'Missing label',
        'Return the first label or a single dash for an empty list.',
        'first(labels)',
        "return labels[0] if labels else '-'",
        [
          ['[]', "'-'"],
          ["['A','B']", "'A'"],
        ],
        'Return a useful value on every path.',
      ],
    ],
  ),
  lab(
    [
      '6',
      'py-data',
      'modules',
      'Use a module',
      'Which names become available after an import?',
      'import math binds a module. from math import sqrt binds a function. Third-party packages require a separate installation and are unavailable here.',
      'Importing a module binds every name in it.',
    ],
    [
      [
        'Square root',
        'Use math.sqrt to return the length of a square side from area.',
        'side(area)',
        'import math\nreturn math.sqrt(area)',
        [
          ['9', '3.0'],
          ['2', '2**0.5'],
        ],
        'The dot selects an attribute of math.',
      ],
      [
        'Bring one name',
        'Use ceil from math to round a height upward.',
        'ceiling(h)',
        'from math import ceil\nreturn ceil(h)',
        [
          ['1.1', '2'],
          ['-1.2', '-1'],
        ],
        'ceil becomes a local callable.',
      ],
      [
        'Alias a collision',
        'The local math is a test score. Return its distance from target using the standard module under a different name and fabs.',
        'gap(math, target)',
        'import math as m\nreturn m.fabs(math-target)',
        [
          ['12, 9', '3.0'],
          ['7, 11', '4.0'],
        ],
        'An alias prevents overwriting the argument.',
      ],
      [
        'Diagonal',
        'Return a right triangle hypotenuse with math.hypot.',
        'distance(x, y)',
        'import math\nreturn math.hypot(x,y)',
        [
          ['3, 4', '5.0'],
          ['0, 8', '8.0'],
        ],
        'hypot handles both coordinates together.',
      ],
      [
        'Whole steps',
        'Use floor to round a real offset downward.',
        'step(offset)',
        'from math import floor\nreturn floor(offset)',
        [
          ['-0.2', '-1'],
          ['2.8', '2'],
        ],
        'floor belongs to the standard library.',
      ],
      [
        'Built in',
        'Use the built-in sum, without installing a package.',
        'total(values)',
        'return sum(values)',
        [
          ['[]', '0'],
          ['[4,1]', '5'],
        ],
        'Built-ins are available without an import.',
      ],
      [
        'Common divisor',
        'Use the standard library to find the greatest common divisor.',
        'unit(a,b)',
        'from math import gcd\nreturn gcd(a,b)',
        [
          ['8, 12', '4'],
          ['7, 5', '1'],
        ],
        'The imported gcd takes integer arguments.',
      ],
    ],
  ),
  lab(
    [
      '6',
      'py-input',
      'records',
      'Read a CSV file',
      'Which fields still need conversion?',
      'csv.reader yields strings from a file. Use io.StringIO(text) as a local file. Check for an empty field before calling int.',
      'Missing readings and measured zeroes are interchangeable.',
    ],
    [
      [
        'First cell',
        'Read the first field, respecting quoted commas.',
        'name(text)',
        'import csv, io\nreturn next(csv.reader(io.StringIO(text)))[0]',
        [
          [`'"West, Bay",3'`, "'West, Bay'"],
          ["'S,4'", "'S'"],
        ],
        'A quoted comma stays inside one field.',
      ],
      [
        'Skip the header',
        'Return the integer in the first data row under count.',
        'count(text)',
        "import csv, io\nreturn int(next(csv.DictReader(io.StringIO(text)))['count'])",
        [
          ["'count\\n12'", '12'],
          ["'count\\n0'", '0'],
        ],
        'DictReader consumes the heading.',
      ],
      [
        'Keep zeroes',
        'Read name,count with a header. Return integer counts in order, skipping blank counts.',
        'readings(text)',
        "import csv, io\nrows = csv.DictReader(io.StringIO(text))\nreturn [int(r['count']) for r in rows if r['count'] != '']",
        [
          ["'name,count\\nA,0\\nB,\\nC,3'", '[0,3]'],
          ["'name,count\\nD,12'", '[12]'],
          ["'name,count'", '[]'],
        ],
        'Convert only after testing for the empty string.',
      ],
      [
        'Count omissions',
        'Count blank second fields without a header.',
        'missing(text)',
        "import csv, io\nreturn sum(r[1] == '' for r in csv.reader(io.StringIO(text)))",
        [
          ["'A,\\nB,0'", '1'],
          ["'C,7'", '0'],
        ],
        'Compare with an empty string directly.',
      ],
      [
        'Total by name',
        'Sum every integer second field matching a given name. No header or blanks.',
        'amount(text, key)',
        'import csv, io\nreturn sum(int(n) for k,n in csv.reader(io.StringIO(text)) if k == key)',
        [
          ["'A,10\\nB,4\\nA,5','A'", '15'],
          ["'B,4','A'", '0'],
        ],
        'Sum converts an empty selection to zero.',
      ],
      [
        'Column move',
        'Read the port column by name regardless of its position. Return a list.',
        'ports(text)',
        "import csv, io\nreturn [r['port'] for r in csv.DictReader(io.StringIO(text))]",
        [
          ["'n,port\\n3,W'", "['W']"],
          ["'port,n\\nA,4'", "['A']"],
        ],
        'Column names survive a reorder.',
      ],
      [
        'Largest value',
        'Return the largest integer in a single column without a heading, or None for no rows.',
        'peak(text)',
        'import csv, io\nreturn max((int(r[0]) for r in csv.reader(io.StringIO(text))), default=None)',
        [
          ["'9\\n11'", '11'],
          ["''", 'None'],
        ],
        'Numbers and text have different ordering.',
      ],
    ],
  ),
  lab(
    [
      '6',
      'py-input',
      'streaks',
      'Scan a stream',
      'When the current run ends, what survives?',
      'Keep the longest run separately. Reset only the current counter on a break and update the record on each hit.',
      'The last run is always the longest.',
    ],
    [
      [
        'Advance one step',
        'Return the new current length when a hit adds one and a miss resets.',
        'advance(current, hit)',
        'return current + 1 if hit else 0',
        [
          ['3, True', '4'],
          ['3, False', '0'],
        ],
        'The old count matters only on a hit.',
      ],
      [
        'Preserve the best',
        'Given current and best, return a pair of updated lengths after a positive reading.',
        'hit(current, best)',
        'current += 1\nreturn current, max(current, best)',
        [
          ['2, 2', '(3, 3)'],
          ['0, 4', '(1, 4)'],
        ],
        'A shorter run cannot erase an earlier record.',
      ],
      [
        'Beacon streak',
        'Implement longest(bits) for consecutive ones. Add main(bits) returning its result for a caller.',
        'longest(bits)',
        'now = best = 0\nfor bit in bits:\n    now = now + 1 if bit else 0\n    best = max(best, now)\nreturn best',
        [
          ['[1,1,0,1]', '2'],
          ['[]', '0'],
          ['[0,1,1,1]', '3'],
        ],
        'A helper separates the scan from its entry point. Test both with a run that ends at the last bit.',
      ],
      [
        'Tail only',
        'Return just the number of trailing ones.',
        'tail(bits)',
        'n = 0\nfor bit in bits:\n    n = n + 1 if bit else 0\nreturn n',
        [
          ['[1,1,0]', '0'],
          ['[1,0,1]', '1'],
        ],
        'This time only the last counter matters.',
      ],
      [
        'Count starts',
        'Count groups of consecutive ones.',
        'groups(bits)',
        'return sum(v == 1 and (i == 0 or bits[i-1] == 0) for i,v in enumerate(bits))',
        [
          ['[1,1,0,1]', '2'],
          ['[0,0]', '0'],
        ],
        'Each group starts at the first hit after a break.',
      ],
      [
        'First pair',
        'Return the index of the first run of two ones or -1.',
        'pair(bits)',
        'for i in range(1,len(bits)):\n    if bits[i] and bits[i-1]:\n        return i-1\nreturn -1',
        [
          ['[0,1,1,1]', '1'],
          ['[1,0,1]', '-1'],
        ],
        'Stop at the first complete pair.',
      ],
      [
        'Cold spell',
        'Return the longest run strictly below zero.',
        'cold(values)',
        'best = n = 0\nfor v in values:\n    n = n + 1 if v < 0 else 0\n    best = max(best, n)\nreturn best',
        [
          ['[-2,-1,0,-5]', '2'],
          ['[1,0]', '0'],
          ['[-1]', '1'],
        ],
        'A new predicate reuses the same two counters.',
      ],
    ],
  ),
]
