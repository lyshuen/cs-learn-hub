import { practice, trace, program, cases, small } from './model'
export const conditions = [
  practice(
    'command',
    'Read a short instruction',
    'How do spaces change the parts of a command?',
    'split() without a separator groups runs of whitespace. Convert only the piece that represents a number.',
    trace(
      'verb, n = x.split()\nprint(verb.lower(), int(n))',
      ['" Go  04"', 'go 4'],
      ['"UP 2"', 'up 2'],
      ['"up 0"', 'up 0'],
      [
        'print("run:12".split(":")[1])',
        '12',
        'The colon separates two pieces. Index one selects the second piece as text.',
      ],
      'A digit string can keep leading zeroes. Its integer value cannot.',
    ),
    program(
      'Write command(line) for two whitespace-separated words. Return a pair (lowercase verb, integer step). A step may be negative.',
      'def command(line):\n    verb, step = line.split()\n    return verb.lower(), int(step)',
      cases(
        ['command(" Go   04 ")', '("go",4)'],
        ['command("UP -1")', '("up",-1)'],
        ['command("stop 0")', '("stop",0)'],
      ),
      ['int(step)', 'step'],
      'Unpack the two words before converting the signed number.',
    ),
    small(
      'Return the number following a single colon, as an integer.',
      'size(tag)',
      'int(tag.split(":")[1])',
      ['size("box:2")', '2'],
      ['size("mat:00")', '0'],
      'Split on the punctuation and take the second field.',
    ),
  ),
  practice(
    'dispatch',
    'Exact commands and ordered rules',
    'What happens when no named command matches?',
    'Literal patterns recognise exact values. Ordered comparisons handle ranges. Put a catch-all case last.',
    trace(
      'print({"go":1,"back":-1}.get(x,0))',
      ['"go"', '1'],
      ['"back"', '-1'],
      ['"spin"', '0'],
      [
        'n = 5\nprint("high" if n >= 5 else "low")',
        'high',
        'The conditional expression tests whether equality counts before selecting a label.',
      ],
      'Look up the whole command. A missing key takes the fallback.',
    ),
    program(
      'Write delta(command, amount). Use match or if. Return amount for "add", its negative for "take", and None for unknown commands. Amounts are nonnegative.',
      `def delta(command, amount):
    match command:
        case "add":
            return amount
        case "take":
            return -amount
        case _:
            return None`,
      cases(
        ['delta("add",3)', '3'],
        ['delta("take",4)', '-4'],
        ['delta("reset",3)', 'None'],
        ['delta("take",0)', '0'],
      ),
      ['return None', 'return 0'],
      'In match, quote literal commands. The wildcard _ covers every remaining command, even one never seen before.',
    ),
    small(
      'Return "full" at or above 8 passengers, otherwise "open".',
      'status(n)',
      '"full" if n >= 8 else "open"',
      ['status(7)', '"open"'],
      ['status(9)', '"full"'],
      'A range can include many values, so test its boundary with a comparison.',
    ),
  ),
  practice(
    'threshold',
    'Pin down the boundary',
    'Which three nearby cases tell you whether equality belongs?',
    'An inclusive threshold accepts equality. Test the nearest values on both sides as well.',
    trace(
      'print(1 <= x <= 4)',
      ['2', 'True'],
      ['5', 'False'],
      ['0', 'False'],
      [
        'print([n for n in range(5,8) if n < 6])',
        '[5]',
        'The range starts at five. Filtering with a strict upper bound removes six as well as seven.',
      ],
      'Read both comparisons. Both must hold for the whole expression to be true.',
    ),
    program(
      'Write fits(size, limit). Return a Boolean for a positive group within the limit. Generate three examples around the limit and try a group of zero.',
      'def fits(size, limit):\n    return 0 < size <= limit',
      cases(
        ['fits(5,6)', 'True'],
        ['fits(6,6)', 'True'],
        ['fits(7,6)', 'False'],
        ['fits(0,4)', 'False'],
        ['fits(-1,8)', 'False'],
      ),
      ['<= limit', '< limit'],
      'Keep the lower bound strict and the upper bound inclusive.',
    ),
    small(
      'Return the three integers just below, at and above a cutoff as a list.',
      'near(n)',
      '[n-1,n,n+1]',
      ['near(6)', '[5,6,7]'],
      ['near(0)', '[-1,0,1]'],
      'A boundary triple exposes a one-unit shift.',
    ),
  ),
  practice(
    'room',
    'Build a rehearsal selector',
    'Which rule wins if the room is closed and the group is too large?',
    'Handle overriding conditions first. Check for unknown categories before using a capacity.',
    trace(
      'closed, size = x\nprint("shut" if closed else ("fit" if size <= 3 else "large"))',
      ['(False,2)', 'fit'],
      ['(True,5)', 'shut'],
      ['(False,4)', 'large'],
      [
        'print({"brass":4}.get("choir","unknown"))',
        'unknown',
        'Looking up an unfamiliar category uses the second argument to get as a fallback.',
      ],
      'A closure takes priority regardless of group size.',
    ),
    program(
      'Write room(kind, size, closed). Return "closed" for any closure. Otherwise "keys" seats 4 in "Blue", "drums" seats 2 in "Gold". Unknown kinds return "unknown". Return "large" if a positive group exceeds capacity.',
      `def room(kind, size, closed):
    if closed:
        return "closed"
    if kind == "keys":
        return "Blue" if size <= 4 else "large"
    if kind == "drums":
        return "Gold" if size <= 2 else "large"
    return "unknown"`,
      cases(
        ['room("keys",4,False)', '"Blue"'],
        ['room("drums",2,False)', '"Gold"'],
        ['room("drums",3,False)', '"large"'],
        ['room("keys",5,False)', '"large"'],
        ['room("wind",1,False)', '"unknown"'],
        ['room("wind",9,True)', '"closed"'],
        ['room("keys",4,True)', '"closed"'],
      ),
      ['if closed:', 'if closed and kind == "keys":'],
      'Return immediately on closure. Only open rooms need a capacity decision.',
    ),
    small(
      'An alarm blocks entry even with a pass. Return a Boolean.',
      'enter(alarm, has_pass)',
      'not alarm and has_pass',
      ['enter(True,True)', 'False'],
      ['enter(False,True)', 'True'],
      'The pass cannot overrule the alarm.',
    ),
  ),
]
