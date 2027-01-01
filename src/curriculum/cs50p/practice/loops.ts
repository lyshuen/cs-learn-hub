import { practice, trace, program, cases, small } from './model'
export const loops = [
  practice(
    'countdown',
    'A loop that stops',
    'Which change brings a while loop closer to stopping?',
    'A while loop checks its condition before each turn. Every path that repeats must make progress.',
    trace(
      `turns = 0
while x > 0:
    x -= 2
    turns += 1
print(turns)`,
      ['5', '3'],
      ['2', '1'],
      ['0', '0'],
      [
        'left = 3\nwhile left > 1:\n    left -= 1\nprint(left)',
        '1',
        'The last subtraction takes the value down to one. The strict comparison prevents another turn.',
      ],
      'Track x after each subtraction. Does the last test start another turn?',
    ),
    program(
      'Write trips(crates, capacity). Return how many trips carry all crates. Each trip takes up to capacity crates. Both are whole numbers and capacity is positive. Try a while loop.',
      `def trips(crates, capacity):
    count = 0
    while crates > 0:
        count += 1
        crates -= capacity
    return count`,
      cases(['trips(7,3)', '3'], ['trips(6,3)', '2'], ['trips(0,2)', '0'], ['trips(1,5)', '1']),
      ['crates > 0', 'crates >= 0'],
      'Subtract one load at a time. Even a partial load needs a trip, but zero crates need none.',
    ),
    small(
      'Return the number of minutes until the charge drops to zero, losing one unit per minute from a nonnegative integer.',
      'minutes(charge)',
      'charge',
      ['minutes(0)', '0'],
      ['minutes(8)', '8'],
      'One minute consumes one unit, so the starting charge counts the turns.',
    ),
  ),
  practice(
    'choose-loop',
    'One turn per item',
    'Do you know the items in advance or only the stopping rule?',
    'A for loop consumes each available item. A while loop suits a condition that changes as you work.',
    trace(
      'size = 0\nfor word in x:\n    size += len(word)\nprint(size)',
      ["['go', 'on']", '4'],
      ["['a']", '1'],
      ['[]', '0'],
      [
        'n = 8\nwhile n > 1:\n    n //= 2\nprint(n)',
        '1',
        'Integer division halves the remaining amount. Check the condition again before each turn.',
      ],
      'Count the letters contributed by each word. An empty sequence takes no turns.',
    ),
    program(
      'Write flags(colors). Return a string joining the first letter of each nonempty color in order. Skip empty strings. Try a for loop.',
      `def flags(colors):
    result = ""
    for color in colors:
        if color:
            result += color[0]
    return result`,
      cases(['flags(["red","blue"])', '"rb"'], ['flags([])', '""'], ['flags(["","ash",""])', '"a"']),
      ['color[0]', 'color[-1]'],
      'Start with the empty string and take a first letter only when a word exists.',
    ),
    small(
      'Return the total number of pages across a list of page counts.',
      'pages(books)',
      'sum(books)',
      ['pages([])', '0'],
      ['pages([3,2,1])', '6'],
      'A sum starts at zero and consumes each count once.',
    ),
  ),
  practice(
    'steps',
    'Ranges in both directions',
    'How can a range land exactly on a target?',
    'range excludes its stop. Move the stop one step beyond the target in the direction of travel.',
    trace(
      'print(list(range(6, x, -2)))',
      ['1', '[6, 4, 2]'],
      ['3', '[6, 4]'],
      ['6', '[]'],
      [
        'print(list(range(-2, 4, 2)))',
        '[-2, 0, 2]',
        'Start at negative two and add two each time. The positive stop value itself is excluded.',
      ],
      'With a negative step keep values only while they are above the stop.',
    ),
    program(
      'Write floors(start, end). Return every integer floor visited, including both endpoints, up or down.',
      `def floors(start, end):
    step = 1 if end >= start else -1
    return list(range(start, end + step, step))`,
      cases(['floors(2,4)', '[2,3,4]'], ['floors(2,0)', '[2,1,0]'], ['floors(-1,-1)', '[-1]']),
      ['end + step', 'end'],
      'Use the same direction for the step and the adjustment to the stop.',
    ),
    small(
      'Return every second minute from 0 up to and including n if it is even.',
      'ticks(n)',
      'list(range(0, n+1, 2))',
      ['ticks(5)', '[0,2,4]'],
      ['ticks(6)', '[0,2,4,6]'],
      'Stepping by two from zero always lands on an even number.',
    ),
  ),
  practice(
    'transitions',
    'Remember the previous signal',
    'Can a legal character make an illegal pair?',
    'A scan can carry one piece of history forward. Check the transition before replacing the previous value.',
    trace(
      `last = ""
pairs = 0
for ch in x:
    if last == ch:
        pairs += 1
    last = ch
print(pairs)`,
      ['"aabb"', '2'],
      ['"cat"', '0'],
      ['"aaaa"', '3'],
      [
        'print("xo" in "oxox")',
        'True',
        'The end of one pair can be the beginning of another. Check the middle two characters.',
      ],
      'A run of three has two overlapping pairs.',
    ),
    program(
      'Write safe(path) for a string of L and R commands. Return False if L immediately follows R anywhere. Otherwise return True, even on an empty path.',
      `def safe(path):
    previous = ""
    for step in path:
        if previous == "R" and step == "L":
            return False
        previous = step
    return True`,
      cases(
        ['safe("LR")', 'True'],
        ['safe("LRRL")', 'False'],
        ['safe("")', 'True'],
        ['safe("RLLR")', 'False'],
      ),
      ['previous == "R"', 'previous == "L"'],
      'Reject the first forbidden pair. Wait until the scan ends to accept.',
    ),
    small(
      'Return True if the text contains two adjacent exclamation marks.',
      'urgent(text)',
      '"!!" in text',
      ['urgent("! !")', 'False'],
      ['urgent("go!!")', 'True'],
      'A substring test is enough when the forbidden sequence is fixed.',
    ),
  ),
  practice(
    'stream',
    'Skip or stop',
    'What happens to readings after a bad one?',
    'continue skips one turn. break ends the loop and leaves later values unread.',
    trace(
      `total = 0
for n in x:
    if n == 0:
        break
    if n < 0:
        continue
    total += n
print(total)`,
      ['[2,-1,4]', '6'],
      ['[3,0,9]', '3'],
      ['[0,8]', '0'],
      [
        'print(sum(v for v in [3,-1,4] if v >= 0))',
        '7',
        'The filter removes negative readings before sum consumes the remaining values.',
      ],
      'Mark the first zero. Only earlier positive readings count.',
    ),
    program(
      'Write steps(readings). Ignore negative numbers and sum all others until None. Zero is a reading, not the end.',
      `def steps(readings):
    total = 0
    for n in readings:
        if n is None:
            break
        if n < 0:
            continue
        total += n
    return total`,
      cases(
        ['steps([2,-1,3,None,7])', '5'],
        ['steps([0,4])', '4'],
        ['steps([None])', '0'],
        ['steps([])', '0'],
      ),
      ['break', 'continue'],
      'Check for None before comparing a reading to zero.',
    ),
    small(
      'Return the part of a message before the first # marker.',
      'visible(message)',
      'message.split("#",1)[0]',
      ['visible("go#x#y")', '"go"'],
      ['visible("all")', '"all"'],
      'Splitting once keeps the whole string if the marker is missing.',
    ),
  ),
  practice(
    'aliases',
    'Two names or two lists',
    'Will an edit through one name appear under the other?',
    'Assignment shares the list. A shallow copy gives a new outer list, while its nested objects are still shared.',
    trace(
      'items = [1]\ncopy = items if x else items[:]\ncopy.append(5)\nprint(items)',
      ['True', '[1, 5]'],
      ['False', '[1]'],
      ['None', '[1]'],
      [
        'a = [[2]]\nb = a[:]\nb[0].append(3)\nprint(a)',
        '[[2, 3]]',
        'Slicing copies the outer list only. Both lists still refer to the same inner list.',
      ],
      'Draw one box for each list created. Point both names at their boxes.',
    ),
    program(
      'Write add_item(order, item). Return a new list ending with item. Leave the input list unchanged, even if it was empty.',
      `def add_item(order, item):
    updated = order[:]
    updated.append(item)
    return updated`,
      `from project import add_item
def test_original():
    for initial in [[], ["tea","tea"]]:
        order = initial[:]
        result = add_item(order,"pear")
        assert result == initial + ["pear"]
        assert order == initial, "The original order changed"
`,
      ['order[:]', 'order'],
      'Make a separate list before calling append. Compare the original after the call.',
    ),
    small(
      'Return an independent reversed list of player names.',
      'lineup(names)',
      'names[::-1]',
      ['lineup(["Jo","Ali"])', '["Ali","Jo"]'],
      ['lineup([])', '[]'],
      'A reversed slice builds a new list without changing the old one.',
    ),
  ),
  practice(
    'rows',
    'One subtotal per row',
    'Where should a subtotal return to zero?',
    'The outer loop starts a row and owns its subtotal. The inner loop adds every entry in that row.',
    trace(
      `totals = []
for row in x:
    n = 0
    for value in row:
        n += value
    totals.append(n)
print(totals)`,
      ['[[1,2],[4]]', '[3, 4]'],
      ['[[3,4]]', '[7]'],
      ['[[],[1]]', '[0, 1]'],
      [
        'print([len(row) for row in ["ab", "", "xyz"]])',
        '[2, 0, 3]',
        'Each word contributes one length. The empty word contributes zero without disappearing.',
      ],
      'Reset inside the outer loop. Record a result even for an empty row.',
    ),
    program(
      'Write bright(rows). Return a list counting readings above 5 in each row, including empty rows.',
      `def bright(rows):
    result = []
    for row in rows:
        count = 0
        for value in row:
            if value > 5:
                count += 1
        result.append(count)
    return result`,
      cases(
        ['bright([[6,8],[5],[],[9]])', '[2,0,0,1]'],
        ['bright([])', '[]'],
        ['bright([[2,6],[7,1]])', '[1,1]'],
      ),
      ['value > 5', 'value >= 5'],
      'Increment only for qualifying readings. Append each count after the inner loop finishes.',
    ),
    small(
      'Return the longest word length, or 0 for no words.',
      'widest(words)',
      'max((len(w) for w in words), default=0)',
      ['widest(["aa","bee"])', '3'],
      ['widest([])', '0'],
      'Find the maximum over word lengths with a default for an empty collection.',
    ),
  ),
  practice(
    'garden',
    'Build a garden survey',
    'Can one tally survive a change of plot order?',
    'Keep a single dictionary for the whole survey. Normalise labels before looking them up and add each observation exactly once.',
    trace(
      `counts = {}
for label in x:
    name = label.strip()
    if name:
        counts[name] = counts.get(name, 0) + 1
print(counts.get("mint", 0))`,
      ['["mint"," mint "]', '2'],
      ['["mint","pea"]', '1'],
      ['[" ",""]', '0'],
      [
        'print(sum(plot.count("pea") for plot in [["pea"], [], ["pea","pea"]]))',
        '3',
        'Each plot contributes a local count, including zero for the empty plot. Sum combines them.',
      ],
      'A missing key starts at zero. Trimming a blank produces an empty string.',
    ),
    program(
      'Write survey(plots) from scratch. Each plot is a list of plant names. Strip outside spaces, ignore blanks and return a dictionary of counts across all plots. Keep the original case. Why does your loop stop?',
      `def survey(plots):
    counts = {}
    for plot in plots:
        for label in plot:
            name = label.strip()
            if name:
                counts[name] = counts.get(name, 0) + 1
    return counts`,
      cases(
        ['survey([["mint"," pea "], [], ["mint"," "]])', '{"mint":2,"pea":1}'],
        ['survey([])', '{}'],
        ['survey([[],["","  "]])', '{}'],
        ['survey([["mint"," "], [], ["mint"," pea "]])', '{"mint":2,"pea":1}'],
        ['survey([["Oak","oak","Oak"]])', '{"Oak":2,"oak":1}'],
      ),
      ['counts.get(name, 0) + 1', '1'],
      'Both loops exhaust finite lists. Set up one tally before either loop. Updating a key adds one regardless of plot order.',
    ),
    program(
      'A workshop sorts parts by colour. Write stock(bins) for lists of colour names. Return counts across bins, ignoring case and empty strings. Names contain no spaces.',
      `def stock(bins):
    counts = {}
    for parts in bins:
        for part in parts:
            if part:
                key = part.lower()
                counts[key] = counts.get(key, 0) + 1
    return counts`,
      cases(
        ['stock([["RED","blue"],["red",""]])', '{"red":2,"blue":1}'],
        ['stock([[],["Gold","gold"]])', '{"gold":2}'],
        ['stock([])', '{}'],
      ),
      ['part.lower()', 'part'],
      'Lowercase each colour before choosing a key so that the same part lands in one tally.',
    ),
  ),
]
