import type { PracticeCase } from '../../engine/types'

interface Coaching {
  practice: PracticeCase & { code: string }
  hint: string
  guide: string
  project: string
  variation?: { traceGuide: string; prompt: string; hint: string; guide: string }
}

export const coaching: Record<string, Coaching> = {
  'p-variables': {
    practice: {
      code: 'code = "03"\ncount = int("2")\nprint(code, count + 1)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Decide whether each value is an identifier or a quantity before converting it.',
      answer: '03 3',
      misconception: '3 3',
      feedback: 'Only the second string passed through int.',
      reason: 'The first argument keeps its leading zero. The second becomes a number before addition.',
      exactCase: true,
    },
    hint: 'Which value must keep its original spelling?',
    guide:
      'Underline the part that changes when one passenger joins. Convert only the quantities in that calculation.',
    project:
      'Build a ticket printer for a route code and a group size. Test code 004 and a party of nine adding one person. The route must keep three characters.',
  },
  'p-run': {
    practice: {
      code: 'print("2+1", 2+1)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Read quoted text literally. Evaluate an expression before printing its value.',
      answer: '2+1 3',
      misconception: '3 3',
      feedback: 'The first plus sign is inside the quotes.',
      reason:
        'The first argument is text. The second is evaluated, and print separates them with a space.',
      exactCase: true,
    },
    hint: 'How many output lines should a successful run produce?',
    guide:
      'Draft one call per line. Pair every opening quote and parenthesis before comparing the printed order.',
    project:
      'Create a two-line opening notice. Break one closing quote, record the error, then repair it and compare the output with the original.',
    variation: {
      traceGuide:
        'Put a dot under each space inside the quotes. Join the two pieces without inserting a separator, then erase the quote marks.',
      prompt:
        'Which addition is inside quotation marks? Predict the complete line including its spaces.',
      hint: 'Mark where the first quoted string ends.',
      guide:
        'Copy the quoted characters unchanged. Work out the second argument separately and put one space between the two results.',
    },
  },
  'p-dialogue': {
    practice: {
      code: 'a = "Bay"\nb = "9"\nprint(b, a)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Store inputs in arrival order and choose display order separately.',
      answer: '9 Bay',
      misconception: 'Bay 9',
      feedback: 'Follow the arguments of print after both assignments.',
      reason: 'The second value appears first because b is the first argument.',
      exactCase: true,
    },
    hint: 'Do the prompts belong in the output?',
    guide:
      'Name both inputs before writing the display line. Trace what the first printed word refers to.',
    project:
      'Read a destination and departure time. Print the time first with no input prompts. Try a two-word destination and check its internal space.',
    variation: {
      traceGuide:
        'Write each name under its variable. Read the variables in the order inside print and leave a space between them.',
      prompt: 'Does joining two strings insert a space? Predict the exact combined word.',
      hint: 'Look for a space inside either quoted word.',
      guide:
        'Write the two sequences of characters side by side. Only the characters between the quotes contribute to the joined value.',
    },
  },
  'p-tidy': {
    practice: {
      code: 'print(" sea ".strip().upper() + "!")',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Each string method returns a new value. Follow the chain from left to right.',
      answer: 'SEA!',
      misconception: 'SEA !',
      feedback: 'Trace strip before adding punctuation.',
      reason:
        'The outer spaces disappear before the word changes case. The mark sits against the final letter.',
      exactCase: true,
    },
    hint: 'Where could a space survive next to punctuation?',
    guide:
      'Clean just the name first. Insert that cleaned value into the greeting and compare the last two characters.',
    project:
      'Write a label helper for a two-word name with extra spaces on both sides. Check that the inside space survives and punctuation touches the name.',
    variation: {
      traceGuide:
        'Write the result of strip on paper. Lowercase just the letters, then put the square brackets around that result.',
      prompt:
        'Which characters are removed by each call? Predict what remains after the comma is handled.',
      hint: 'Which mark becomes the last character after the spaces go?',
      guide: 'Apply strip first. Pass the resulting string to rstrip and inspect only its right edge.',
    },
  },
  'p-precision': {
    practice: {
      code: 'print(f"{10 / 3 * 3:.2f}")',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Keep the numeric value through the calculation. Format only the final result.',
      answer: '10.00',
      misconception: '9.99',
      feedback: 'Did you round the first third before multiplying?',
      reason:
        'The full quotient is reused. The format specifier produces two decimal places at the end.',
      exactCase: true,
    },
    hint: 'When does the cost need to become text?',
    guide:
      'Trace a total of ten split into thirds with all three used. Compare rounding once with rounding each share first.',
    project:
      'Write a cost splitter returning two decimal places. Try one third and three thirds of ten. The full order should recover the original total.',
    variation: {
      traceGuide:
        'Divide far enough to see the third decimal digit. Use it to round the second digit and keep both places.',
      prompt:
        'Which result counts full pairs and which counts leftovers? Predict both numbers in order.',
      hint: 'How many whole pairs can you remove from seven?',
      guide:
        'Write seven as twice a whole number plus a remainder smaller than two. Output those two numbers in that order.',
    },
  },
  'p-functions': {
    practice: {
      code: 'def plus(n):\n    return n + 1\nprint(plus(3) * 2)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Replace a call with its returned value before evaluating the surrounding expression.',
      answer: '8',
      misconception: '7',
      feedback: 'The multiplication waits for plus to finish.',
      reason: 'The helper returns 4. The caller doubles it.',
      exactCase: true,
    },
    hint: 'Which function needs a number, and which needs a label?',
    guide:
      'Trace the raw sensor text into the calculation. Write down the type returned before placing the call in a formatted string.',
    project:
      'Create a correction helper and a separate display helper. Try a negative reading and zero. Verify that another calculation can reuse the correction.',
  },
  'p-defaults': {
    practice: {
      code: 'def tag(s, end="!"):\n    return s + end\nprint(tag("Go", ""))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A default takes effect when the argument is omitted. An empty string is still an argument.',
      answer: 'Go',
      misconception: 'Go!',
      feedback: 'The caller supplied the second argument explicitly.',
      reason: 'An empty suffix adds no characters. Omitting the suffix would use the mark.',
      exactCase: true,
    },
    hint: 'How can a caller deliberately request no punctuation?',
    guide:
      'Compare calls with one argument and two arguments. Let Python supply the default and preserve an explicitly empty mark.',
    project:
      'Make a greeting with a default ending. Test an omitted ending, a question mark and an empty ending. Confirm the caller receives text for each.',
    variation: {
      traceGuide:
        'Expand the list into arguments. Cross out the default only if a value actually reaches the name parameter.',
      prompt: 'Trace the inner print and the outer print separately. What appears on each line?',
      hint: 'Track the text a function emits separately from its return value.',
      guide:
        'Record the inner print first. On the next line, show what the outer call receives when the function reaches the end.',
    },
  },
  'p-packets': {
    practice: {
      code: 'print("  green pea ".strip().title(), f"{5/2:.2f}")',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Clean the label and compute the portion independently before composing the line.',
      answer: 'Green Pea 2.50',
      misconception: 'Green Pea 2.5',
      feedback: 'The format requests a fixed number of decimal places.',
      reason: 'Title case handles both words. Formatting preserves the final zero.',
      exactCase: true,
    },
    hint: 'Which part of the packet label could lose a fraction?',
    guide:
      'Test the name and the share separately with a two-word crop and an odd mass split in two. Then compare the separator and unit.',
    project:
      'Build a spice label showing grams per jar. Test 7 grams in two jars and a name padded with spaces. Check both decimals and the unit.',
    variation: {
      traceGuide:
        'Prepare two pieces separately. Box the cleaned plant name and round the weight to tenths, then copy the literal separator and unit.',
      prompt: 'Count the digits after the point requested by format. Write the exact output.',
      hint: 'The format string supplies a precision after the point.',
      guide:
        'Divide first, then pad the fractional part to the requested width even if the last digit is zero.',
    },
  },
  'p-conditions': {
    practice: {
      code: 'n = 10\nif n < 10:\n    print("small")\nelse:\n    print("large")',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Mark the equality cases before choosing the order of branches.',
      answer: 'large',
      misconception: 'small',
      feedback: 'Compare the value with the strict sign at equality.',
      reason: 'Ten is equal to the boundary, so the expression selects the other branch.',
      exactCase: true,
    },
    hint: 'Which band owns each endpoint?',
    guide:
      'Mark 14, 15, 40 and 41 on a line. After excluding the low band, which upper test keeps the last middle value?',
    project:
      'Write a traffic light for three battery bands. Test the values immediately below, at and above each transition. Give each reading one colour.',
  },
  'p-command': {
    practice: {
      code: 'verb, n = "  GO   -2 ".split()\nprint(verb.lower(), int(n) + 1)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Split on whitespace before interpreting each token according to its job.',
      answer: 'go -1',
      misconception: 'go -21',
      feedback: 'Check the type of n after conversion.',
      reason: 'The split discards extra whitespace. Integer addition moves negative two toward zero.',
      exactCase: true,
    },
    hint: 'What type does splitting give the second word?',
    guide:
      'Trace a negative step with extra spaces. Normalize the first word separately and inspect the type of the second in the returned pair.',
    project:
      'Parse a two-word movement command. Test mixed case, tabs and a negative step. Add one to the returned step to confirm it is numeric.',
    variation: {
      traceGuide:
        'Split on runs of whitespace. Lowercase the first piece and read the second as a decimal number before printing.',
      prompt: 'Which side of the colon is at index 1? Predict the printed characters.',
      hint: 'The separator disappears when the string is split.',
      guide:
        'Draw the two tokens in boxes labelled 0 and 1. Follow the index before deciding which characters to print.',
    },
  },
  'p-dispatch': {
    practice: {
      code: 'def change(op):\n    if op == "stay":\n        return 0\nprint(change("wait"))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Preserve a distinct result for a command the program does not recognize.',
      answer: 'None',
      misconception: '0',
      feedback: 'The return line runs only inside the matching branch.',
      reason: 'Falling off the end returns None. A recognized command could legitimately return zero.',
      exactCase: true,
    },
    hint: 'Can a valid change also have a value of zero?',
    guide:
      'Compare an unknown command with adding zero. Then trace whether taking a positive amount should increase or decrease the balance.',
    project:
      'Write a stock helper for receiving and issuing items. Check an unknown action and a valid zero change. Callers should be able to tell them apart.',
    variation: {
      traceGuide:
        'Circle the matching key and follow it to its value. Use the final argument only if you found no match.',
      prompt: 'Check equality at the cutoff. Which word does the conditional expression print?',
      hint: 'Does the comparison allow equality?',
      guide:
        'Evaluate the condition first. A true condition selects the expression before if, and a false one selects the expression after else.',
    },
  },
  'p-logic': {
    practice: {
      code: 'member, guest, open_now = True, False, False\nprint((member or guest) and open_now)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Group alternative permissions together before applying a rule everyone must satisfy.',
      answer: 'False',
      misconception: 'True',
      feedback: 'Membership satisfies only the parenthesized expression.',
      reason: 'The permission group is true, but the final and requires opening hours too.',
      exactCase: true,
    },
    hint: 'Does the time rule cover both routes to admission?',
    guide:
      'Try a member after closing and a guest at opening. Evaluate eligibility and time separately before combining them.',
    project:
      'Write a library entry rule for staff or ticket holders during open hours. Test both groups at closing time and a visitor with neither credential.',
  },
  'p-threshold': {
    practice: {
      code: 'n = 4\nprint(0 < n <= 4)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Check one value on each side of the limit and the limit itself.',
      answer: 'True',
      misconception: 'False',
      feedback: 'Inspect the second comparison at equality.',
      reason: 'Four is positive and equals the allowed maximum, so both tests pass.',
      exactCase: true,
    },
    hint: 'Which end of the range includes equality?',
    guide:
      'Write the expected decisions for zero, the limit and one above it. Combine the lower and upper tests into a Boolean expression.',
    project:
      'Make a capacity checker for a lift. Test zero, a negative count, the final allowed passenger and one extra. Verify the return type is bool.',
    variation: {
      traceGuide:
        'Write two comparisons with x in the middle. Mark each true or false and combine the marks with and.',
      prompt:
        'List the range values first. Which survive the strict comparison? Include the list brackets.',
      hint: 'Turn the range into a short row of candidate values.',
      guide:
        'Begin at five and stop before eight. Cross out anything equal to or above the filter limit.',
    },
  },
  'p-room': {
    practice: {
      code: 'def desk(closed, n):\n    if closed:\n        return "later"\n    return "small" if n < 3 else "large"\nprint(desk(True, 1))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Apply a rule that overrides every other decision before testing individual categories.',
      answer: 'later',
      misconception: 'small',
      feedback: 'An earlier return ends the call.',
      reason: 'The closure test succeeds, so the size decision is never reached.',
      exactCase: true,
    },
    hint: 'Which decision makes the room type irrelevant?',
    guide:
      'Draw a row for a closed room and one for each open instrument. Test the last seat and the first overflow in each open room.',
    project:
      'Route bookings to two studios with different capacities. Include closure and an unknown instrument. Check that closure wins even for a perfect fit.',
    variation: {
      traceGuide:
        'Test closed first and cross out the unused branch. Only compare size with the limit if the room is open.',
      prompt:
        'Does the dictionary contain the requested key? Predict what get prints when given a fallback.',
      hint: 'Check the spelling of the key against the stored keys.',
      guide: 'The first argument to get is the key. The second supplies the result when no key matches.',
    },
  },
  'p-countdown': {
    practice: {
      code: 'left = 6\nruns = 0\nwhile left > 0:\n    left -= 3\n    runs += 1\nprint(runs)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Choose a quantity that decreases on every pass and stop when nothing remains.',
      answer: '2',
      misconception: '3',
      feedback: 'Check the condition before counting a trip with nothing left.',
      reason: 'The remaining amounts are 6, 3 and 0. Only the first two enter the loop.',
      exactCase: true,
    },
    hint: 'Should an empty load trigger a trip?',
    guide:
      'Trace an exact load and a load with one extra crate. Record the remainder before each departure.',
    project:
      'Build a shuttle counter. Try no riders, a full bus and one rider over capacity. Verify that each iteration makes progress and the empty input takes zero trips.',
    variation: {
      traceGuide:
        'Make columns for x and turns. Start at 5 and 0, subtract two and add one per row, then test the new x before another row.',
      prompt: 'Which value makes the while condition fail? Predict the number printed after the loop.',
      hint: 'Where is print indented relative to the loop?',
      guide:
        'Start at three and subtract once per successful test. Print only after the first failed comparison.',
    },
  },
  'p-choose-loop': {
    practice: {
      code: 'out = ""\nfor word in ["Bay", "", "Rock"]:\n    if word:\n        out += word[0]\nprint(out)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Iterate directly over a collection when each item gets one turn.',
      answer: 'BR',
      misconception: 'B',
      feedback: 'The blank entry skips one body. It does not end the loop.',
      reason: 'The two nonempty words supply their first characters in order.',
      exactCase: true,
    },
    hint: 'Can every string safely supply its first letter?',
    guide:
      'Start with an empty result. Trace a blank between two colours and decide when it is safe to use index zero.',
    project:
      'Write a monogram maker for a list of names. Include empty entries at both ends and in the middle. Check that later names still contribute.',
    variation: {
      traceGuide:
        'Write each word on a separate line with its character count. Add the counts without including any list punctuation.',
      prompt: 'Halve the number once per pass. What value remains when the condition first fails?',
      hint: 'Track the quotient after each division.',
      guide:
        'Write down the values after dividing eight by two repeatedly. Recheck the strict condition before each new division.',
    },
  },
  'p-steps': {
    practice: {
      code: 'print(list(range(4, 1, -1)))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'An inclusive journey needs a stop one step beyond its destination.',
      answer: '[4, 3, 2]',
      misconception: '[4, 3, 2, 1]',
      feedback: 'The stop is excluded even when counting down.',
      reason: 'The step moves down by one. The loop stops before 1.',
      exactCase: true,
    },
    hint: 'Which direction takes you toward the last floor?',
    guide:
      'Pick the sign of one step. Move the exclusive stop past the destination by that step and test equal start and end.',
    project:
      'Create an inclusive floor display for a lift. Try a climb, a descent and a trip to the same floor. Each list should include the destination once.',
    variation: {
      traceGuide:
        'Start with 6 and subtract two repeatedly. Stop before writing any value less than or equal to x.',
      prompt:
        'Begin below zero and add the step each time. Predict the entire list up to the excluded stop.',
      hint: 'A positive step can cross zero.',
      guide:
        'Advance twice from the negative starting value. Check whether a further move lands on the excluded stop.',
    },
  },
  'p-loops': {
    practice: {
      code: 'total = 0\nfor n in [1, 0, 4]:\n    if n == 0:\n        break\n    total += n\nprint(total)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Separate ending the scan from ignoring one item.',
      answer: '1',
      misconception: '5',
      feedback: 'The last value comes after the stopping signal.',
      reason: 'The first value contributes one. Zero ends the scan before four can contribute.',
      exactCase: true,
    },
    hint: 'Which weight makes every later parcel irrelevant?',
    guide:
      'Mark the end of the shipment first. In the remaining prefix, count qualifying parcels without adding their weights.',
    project:
      'Build a parcel counter with a stop value and a minimum weight. Try a stop at the start and a heavy parcel after the stop. Neither should increase the count.',
  },
  'p-transitions': {
    practice: {
      code: 'path = "RLL"\nprint(path[:2] == "RL")',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Adjacent pairs let you detect an order that individual letters cannot show.',
      answer: 'True',
      misconception: 'False',
      feedback: 'Read the first two positions in their original order.',
      reason: 'The slice ends before index two, so it contains R followed by L.',
      exactCase: true,
    },
    hint: 'Which earlier command matters when the next command arrives?',
    guide:
      'Trace one letter, two identical letters and both possible mixed pairs. Check the previous letter before replacing it.',
    project:
      'Write a detector for an unsafe pair of adjacent traffic signals. Test an empty path, one letter and the forbidden pair at both ends.',
    variation: {
      traceGuide:
        'For each letter, compare it with the previous letter before replacing last. Tally only equal neighbors.',
      prompt:
        'Look for contiguous characters in the given order. What Boolean does the membership test print?',
      hint: 'Try each possible starting index, including the middle ones.',
      guide:
        'Slide a two-character window across the text. A matching window can overlap the pair you checked before it.',
    },
  },
  'p-stream': {
    practice: {
      code: 's = 0\nfor x in [0, 3, None, 5]:\n    if x is None:\n        break\n    s += x\nprint(s)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Check for the end marker explicitly when zero is valid data.',
      answer: '3',
      misconception: '0',
      feedback: 'Zero does not satisfy an identity test for None.',
      reason: 'Zero contributes nothing but keeps the stream open. None ends it before five.',
      exactCase: true,
    },
    hint: 'Which item cannot be compared with a number?',
    guide:
      'Test for the end marker before doing arithmetic. Then decide whether a negative value skips a reading or ends the stream.',
    project:
      'Sum nonnegative meter changes until a missing reading. Try a leading zero and a negative between positive readings. Ignore everything after the first missing value.',
    variation: {
      traceGuide:
        'Mark each value as stop, skip or add. A skip leaves total unchanged and still lets you inspect the next number.',
      prompt: 'Cross out values rejected by the filter before calculating the printed total.',
      hint: 'The filter runs before the sum sees each item.',
      guide: 'Write the nonnegative values in a new row and add only the entries in that row.',
    },
  },
  'p-aliases': {
    practice: {
      code: 'a = [2]\nb = a\nb.append(5)\nprint(len(a))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Draw one box per list and one arrow per name. Follow the arrows when a method changes a list.',
      answer: '2',
      misconception: '1',
      feedback: 'Both names still point to the same list.',
      reason:
        'Assigning a list to another name shares the object. The append is visible through both names.',
      exactCase: true,
    },
    hint: 'Does the input need to survive unchanged?',
    guide:
      'Write the old and new order side by side. Create a separate outer list before changing the new one and test an empty order.',
    project:
      'Build a shopping-list helper that adds one item without changing the original list. Make two different orders from the same starting list and compare all three.',
    variation: {
      traceGuide:
        'Draw the original list once. Follow the true branch to decide where the copy arrow points before adding 5.',
      prompt:
        'Track the inner list separately from the outer slice. What does printing the original list show?',
      hint: 'How many separate inner lists did the slice create?',
      guide:
        'Draw two outer boxes with arrows to their first elements. An append changes the object at the end of the arrow.',
    },
  },
  'p-collections': {
    practice: {
      code: 'counts = {"tea": 2}\nprint(counts.get("rice", 0) + 3)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Pick a dictionary key that matches what the report groups together.',
      answer: '3',
      misconception: '5',
      feedback: 'Check which key the lookup requests.',
      reason: 'Rice has no entry, so get supplies zero. The existing tea value stays separate.',
      exactCase: true,
    },
    hint: 'Which column must match for two quantities to combine?',
    guide:
      'Mark the supply column in two different teams. Start a missing total at zero and update the entry for that supply only.',
    project:
      'Build a stock report from multiple departments. Combine repeated products and return zero for an unknown product. Check the result against a hand tally.',
  },
  'p-rows': {
    practice: {
      code: 'rows = [[6, 5], [], [9]]\ncounts = []\nfor row in rows:\n    count = 0\n    for x in row:\n        if x > 5:\n            count += 1\n    counts.append(count)\nprint(counts)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Reset a subtotal once per row and keep a result even for an empty row.',
      answer: '[1, 0, 1]',
      misconception: '[1, 1]',
      feedback: 'The empty row still occupies a place in the output.',
      reason:
        'Each true comparison contributes one. The middle sum is zero and the value five does not qualify.',
      exactCase: true,
    },
    hint: 'Where should a row counter start over?',
    guide:
      'Trace a row containing exactly five followed by an empty row. Append one count after finishing each inner scan.',
    project:
      'Count passing scores in each class. Include an empty class and a score exactly on the threshold. Check that output length equals the class count.',
    variation: {
      traceGuide:
        'Start a fresh subtotal at the beginning of each row. Copy each completed subtotal into the result list once.',
      prompt: 'How many output entries does the empty string contribute? Predict the list of lengths.',
      hint: 'An empty string is still an element of the input.',
      guide:
        'Keep a place in the output for every word. Write its character count there even if there are no characters.',
    },
  },
  'p-garden': {
    practice: {
      code: 'd = {}\nfor name in [" pea", "pea ", " "]:\n    key = name.strip()\n    if key:\n        d[key] = d.get(key, 0) + 1\nprint(d["pea"])',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Normalize each observation before using it as a dictionary key.',
      answer: '2',
      misconception: '1',
      feedback: 'Two differently padded names become the same key.',
      reason: 'Both plant names become pea. The blank becomes empty and adds no record.',
      exactCase: true,
    },
    hint: 'Which name becomes empty only after cleaning?',
    guide:
      'Keep one tally across plots. Trace a repeated name with different outside spaces and skip names that vanish after cleaning.',
    project:
      'Survey plants across three beds. Include an empty bed, a repeated plant and a blank label. Compare the sum of the counts with the number of usable labels.',
    variation: {
      traceGuide:
        'Write both keys after stripping spaces. When a key recurs, add one to its existing count.',
      prompt: 'Count matches inside each plot before combining them. What number is printed?',
      hint: 'Make one tally per plot, including the empty plot.',
      guide:
        'Count exact matches for pea inside each list. Add the three subtotals only after recording them separately.',
    },
  },
  'p-diagnose': {
    practice: {
      code: 'try:\n    int("sea")\nexcept ValueError as err:\n    print(type(err).__name__)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Read the exception class first, then locate the operation that raised it.',
      answer: 'ValueError',
      misconception: 'NameError',
      feedback: 'The text is quoted, so Python has a value to convert.',
      reason: 'The name int exists. The failure comes from trying to interpret letters as an integer.',
      exactCase: true,
    },
    hint: 'Which part of the report names the error category?',
    guide:
      'Compare invalid syntax, an unknown variable and an invalid number. Match the exception class before interpreting the source line.',
    project:
      'Create three tiny failing programs with missing punctuation, an undefined name and a bad conversion. Record the exception and the smallest repair for each.',
    variation: {
      traceGuide:
        'Check whether both characters are decimal digits. If conversion succeeds, print the integer without its original formatting.',
      prompt:
        'Which operation fails before the first print finishes? Predict the caught exception name.',
      hint: 'Does the argument evaluate successfully before print is called?',
      guide:
        'The handler receives the error object. Follow type and then __name__ to obtain the class name without a traceback.',
    },
  },
  'p-exceptions': {
    practice: {
      code: 'try:\n    print(["A"][int("1")])\nexcept IndexError:\n    print("index")\nexcept ValueError:\n    print("value")',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Separate parsing a position from looking it up in a sequence.',
      answer: 'index',
      misconception: 'value',
      feedback: 'The text converts to an integer successfully.',
      reason: 'The only valid index is zero, so the lookup fails after conversion succeeds.',
      exactCase: true,
    },
    hint: 'Can a valid integer still select a nonexistent position?',
    guide:
      'Trace a letter, the first position and the position equal to the length. Name the operation that can fail at each stage.',
    project:
      'Write a menu lookup distinguishing an unreadable choice from a missing entry. Test a letter, zero and the first index beyond the menu.',
  },
  'p-narrow': {
    practice: {
      code: 'try:\n    n = int("0")\nexcept ValueError:\n    print("bad")\nelse:\n    print(n)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Protect the operation you can recover from. Keep unrelated failures visible.',
      answer: '0',
      misconception: 'bad',
      feedback: 'A zero is a valid integer even though its truth value is false.',
      reason: 'The conversion succeeds, so Python runs the else block with the number zero.',
      exactCase: true,
    },
    hint: 'Could the callback raise the same error for a different reason?',
    guide:
      'Place only the conversion in the protected block. Trace what should happen when conversion succeeds but saving fails.',
    project:
      'Create a reader that passes valid counts to a supplied recorder. Test bad text, zero and a recorder that raises its own error. Only a bad conversion should be handled locally.',
    variation: {
      traceGuide:
        'First decide whether int finishes normally. If so, carry its result into the else block and do the arithmetic there.',
      prompt: 'Is a specific conversion error also a general exception? Predict the Boolean.',
      hint: 'An instance can belong to a broader class as well.',
      guide:
        'Draw the exception family with Exception above its more specific error classes. isinstance accepts an ancestor too.',
    },
  },
  'p-retry': {
    practice: {
      code: 'for raw in ["0", "3", "8"]:\n    n = int(raw)\n    if 1 <= n <= 5:\n        print(n)\n        break',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'An attempt must pass conversion and range checks before the loop can finish successfully.',
      answer: '3',
      misconception: '0',
      feedback: 'The first number parses, but it fails the lower bound.',
      reason: 'The first acceptable value is three. The break stops the loop before eight.',
      exactCase: true,
    },
    hint: 'Which failures should let the next attempt run?',
    guide:
      'Make a table with columns for readable, in range and selected. Stop at the first row passing both checks and consider an exhausted list.',
    project:
      'Read proposed recording lengths from a list. Include text, zero and both valid endpoints. Return a distinct result when no attempt succeeds.',
  },
  'p-end-input': {
    practice: {
      code: 'print(len("A\\n\\n".splitlines()))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'An empty line is still a line. End of input means no line was delivered.',
      answer: '2',
      misconception: '1',
      feedback: 'There is a blank line after the line containing A.',
      reason:
        'The second newline completes an empty line. No additional line appears after that final terminator.',
      exactCase: true,
    },
    hint: 'Can strip tell you whether input raised an exception?',
    guide:
      'Mark where a line is actually obtained. Handle the exception there, then classify the stripped text that was received.',
    project:
      'Write a one-line reader with separate outcomes for an empty stream, a whitespace line and a word. Run it with each fixture and record whether a line was read.',
    variation: {
      traceGuide:
        'Take one item if available. Write its representation with quotes if it is a string, even when it looks numeric.',
      prompt: 'How is the blank second line represented in a Python list? Include quotes and brackets.',
      hint: 'Trace each newline as the end of a line.',
      guide:
        'Put a marker between the two newline characters. Use Python’s representation of an empty string for any line with no characters.',
    },
  },
  'p-rain': {
    practice: {
      code: 'total = 0.0\nfor text in [" ", "1.5", "0.5"]:\n    if text.strip():\n        total += float(text)\nprint(total)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Keep separate counts for rejected measurements and usable readings. Ignore blank lines before conversion.',
      answer: '2.0',
      misconception: '2',
      feedback: 'Inspect the numeric type of the running total.',
      reason: 'Both decimal readings contribute. Printing the float retains a decimal point.',
      exactCase: true,
    },
    hint: 'Which lines should change neither the total nor the error count?',
    guide:
      'Trace a blank, a negative, zero and a decimal. Decide what changes for each before adding the input loop and its stopping condition.',
    project:
      'Build a daily rainfall reader with a total and rejected-line count. Feed it blanks, 0, 2.5, -1 and mist. Compare the final counts with a hand log.',
    variation: {
      traceGuide:
        'Cross out negative readings. Check whether the remaining list has any entries before finding their sum.',
      prompt: 'Conversion happens before addition. What exact numeric display does print produce?',
      hint: 'Both conversions explicitly request the same numeric type.',
      guide:
        'Add the fractional parts by hand. Even a whole-number result of float addition displays a decimal point.',
    },
  },
  'p-modules': {
    practice: {
      code: 'from statistics import mean\nargs = ["trip.py", "4", "8"]\nprint(mean(int(x) for x in args[1:]))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A command line includes the script name before its data arguments.',
      answer: '6',
      misconception: '12',
      feedback: 'The sum still needs to be shared among the readings.',
      reason: 'The slice excludes the script. The two durations total twelve and average six.',
      exactCase: true,
    },
    hint: 'Which entry cannot be a journey duration?',
    guide:
      'Separate the script name first. Check for no values before converting the remaining entries and computing their mean.',
    project:
      'Write a command-line average for journey times. Try two times, no times and a nonnumber. Describe which cases must stop before computing the average.',
  },
  'p-imports': {
    practice: {
      code: 'def double(n):\n    return n * 2\nprint(double(4))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Top-level statements run during import. A main guard keeps interactive work out of that path.',
      answer: '8',
      misconception: '4',
      feedback: 'Trace the multiplication inside the helper before printing.',
      reason: 'Defining the function does no calculation. The call supplies four and returns eight.',
      exactCase: true,
    },
    hint: 'What should happen if a test imports your file?',
    guide:
      'Keep the reusable definition at module level. Place reading and printing on the direct-run path and test both ways of loading the file.',
    project:
      'Make a conversion module and a second file that imports it. The import should be silent. Run the first file directly and check that it reads exactly one input.',
    variation: {
      traceGuide:
        'Compare the two strings character by character. If they differ, join the literal import prefix and the module name.',
      prompt: 'Which whole number has the largest square no greater than 24? Predict the output.',
      hint: 'Look for a square immediately below the requested number.',
      guide:
        'Compare the squares of four and five with 24. Choose the largest candidate whose square still fits.',
    },
  },
  'p-samples': {
    practice: {
      code: 'from statistics import median\nprint(median([9, 1, 4]))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Test properties of a draw that must hold regardless of which values were picked.',
      answer: '4',
      misconception: '1',
      feedback: 'Find the middle after sorting, rather than the item at the middle position now.',
      reason: 'Sorted order is 1, 4, 9. The middle observation is four.',
      exactCase: true,
    },
    hint: 'Which part of the output should stay fixed across different draws?',
    guide:
      'Compute the summary from the complete input. For the draw, check size, membership and uniqueness without predicting its order.',
    project:
      'Create a random three-person team from six names. Check that every selected name came from the roster and nobody appears twice. Test several runs.',
    variation: {
      traceGuide:
        'Sort the three observations and point to the one with equally many values on each side.',
      prompt: 'How many distinct labels remain after construction of the set? Predict its length.',
      hint: 'Repeated letters share one place in a set.',
      guide:
        'Cross out later copies of each label. Count the remaining labels without depending on their order.',
    },
  },
  'p-argv': {
    practice: {
      code: 'args = ["label.py", "   "]\nprint(bool(args[1].strip()))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Check the argument count before indexing. Clean a supplied argument before deciding whether it is usable.',
      answer: 'False',
      misconception: 'True',
      feedback: 'The argument exists, but strip removes all its characters.',
      reason: 'The cleaned string is empty and therefore false in a Boolean test.',
      exactCase: true,
    },
    hint: 'Can a command have the right length but no usable argument?',
    guide:
      'Trace missing, blank, valid and extra arguments. Separate the status code from the text returned on each path.',
    project:
      'Write a command parser for one place name. Test missing input, a quoted place with spaces, a whitespace-only value and two separate arguments. Check both status and message.',
    variation: {
      traceGuide:
        'Count the program name when checking length. For a valid call, keep the slice as a list starting at index one.',
      prompt: 'Which list entry is excluded when counting user arguments? Predict the number.',
      hint: 'The list includes the program name.',
      guide:
        'Count all entries first. Remove the single program-name slot to obtain the number supplied by the user.',
    },
  },
  'p-packages': {
    practice: {
      code: 'names = {"PIL": "Pillow"}\nprint(names["PIL.Image".split(".")[0]])',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A dotted import gives a module path. A package manifest can map its first component to a different distribution name.',
      answer: 'Pillow',
      misconception: 'PIL',
      feedback: 'The first component is the lookup key. Follow it to the stored value.',
      reason: 'Splitting produces PIL and Image. The manifest maps PIL to Pillow.',
      exactCase: true,
    },
    hint: 'Which part of the missing module message belongs to the import path?',
    guide:
      'Extract the quoted path first. Split off the top-level name before looking it up and handle an absent mapping separately.',
    project:
      'Design a small offline dependency checker with two known mappings. Test a dotted module and an unknown import. Report uncertainty when no mapping exists.',
    variation: {
      traceGuide:
        'Look on the left of each dictionary entry for the import name. Copy the corresponding package spelling if you find it.',
      prompt: 'Split at the double equals sign. Which part is at position one?',
      hint: 'Treat the two equals signs as one separator.',
      guide:
        'Label the part before the separator zero and the part after it one. Use the selected substring without quotes.',
    },
  },
  'p-libraries': {
    practice: {
      code: 'reply = {"bikes": {"Bay": 0}}\nprint(reply["bikes"].get("Bay", -1))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Verify that a request succeeded before reading a nested value. A measured zero can be meaningful.',
      answer: '0',
      misconception: '-1',
      feedback: 'The default applies only when the key is missing.',
      reason:
        'Bay has an explicit count of zero. Looking up an unknown station would give the fallback.',
      exactCase: true,
    },
    hint: 'Is the station missing, or is its recorded count zero?',
    guide:
      'Check the response status, then the outer collection, then the station key. Compare a zero count with a missing station.',
    project:
      'Write a bike display using local replies for a failed request, an unknown stop and a stop with zero bikes. Give each a distinct result.',
  },
  'p-reply': {
    practice: {
      code: 'reply = {"status": 200, "seats": 0}\nprint("known" if "seats" in reply else "missing")',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Treat transport failure, missing data and invalid data as different decisions.',
      answer: 'known',
      misconception: 'missing',
      feedback: 'Check membership in the dictionary separately from the value’s truthiness.',
      reason: 'The key exists even though zero would fail a truth test.',
      exactCase: true,
    },
    hint: 'Does a successful status establish the type of the count?',
    guide:
      'Stop on a failed response. For successful replies, inspect presence, exact type and range separately. Try zero and False as different inputs.',
    project:
      'Classify local seat reports for offline, missing, negative and zero counts. Add a Boolean and verify it cannot masquerade as an integer.',
    variation: {
      traceGuide:
        'Test whether the entire response is None before looking inside it. For a dictionary, look for the status key.',
      prompt: 'After JSON decoding, which Python value is stored under seats? Predict its display.',
      hint: 'Follow the lookup after decoding has finished.',
      guide:
        'The decoded object maps a field name to a numeric value. A direct lookup returns the stored value even if it is false in a condition.',
    },
  },
  'p-sky': {
    practice: {
      code: 'cloud = {"Bay": 0, "Hill": 80}\nprint(cloud.get("Bay", 100))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A successful reply can still lack the requested location. Inspect one layer at a time.',
      answer: '0',
      misconception: '100',
      feedback: 'Check whether Bay already has a measurement.',
      reason:
        'The fallback is unused because the requested key exists. Clear skies are represented by zero.',
      exactCase: true,
    },
    hint: 'Which layer could be missing even when the status is good?',
    guide:
      'Sketch the status, cloud mapping and place entry as three checks. Try a known clear sky before testing an unknown place.',
    project:
      'Build an offline observatory board from local reply dictionaries. Test clear skies, complete cloud cover, a missing town and a failed reply. Preserve both valid extremes.',
    variation: {
      traceGuide:
        'Check whether Bay appears among the keys before inspecting its reading. An existing key bypasses the fallback.',
      prompt: 'Trace each pair into the new dictionary. Which number is attached to Hill?',
      hint: 'Read each pair as a name followed by a value.',
      guide: 'Build a two-row lookup table. Find the row for Hill and print just its value.',
    },
  },
  'p-pure': {
    practice: {
      code: 'def free(n):\n    return 1 <= n <= 3\nprint(free(2) and free(4))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Pass every required input to a helper and return its decision so a test can observe it.',
      answer: 'False',
      misconception: 'True',
      feedback: 'Both calls must succeed for and to stay true.',
      reason: 'Two fits but four exceeds the capacity. The combined result is false.',
      exactCase: true,
    },
    hint: 'Would this helper still work if no keyboard or screen were available?',
    guide:
      'Evaluate closure and group size using parameters alone. Check that the caller receives a Boolean even for a closed room.',
    project:
      'Extract a pure booking rule from a menu. Test it with a closed room, an empty group and both size endpoints. Reuse the same helper without input or print.',
    variation: {
      traceGuide:
        'Replace n with the argument in the multiplication. Carry the returned product back to the single print call.',
      prompt: 'Write the line printed inside show first. What does the outer print then report?',
      hint: 'How many print calls actually run?',
      guide:
        'The inner function prints before control returns. Then evaluate whether its implicit return value is None for the outer line.',
    },
  },
  'p-assertions': {
    practice: {
      code: 'values = [4, 9, 2]\nprint(min(values) == values[0])',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A good assertion fails on a plausible mistake even when other results are correct.',
      answer: 'False',
      misconception: 'True',
      feedback: 'The first item is not necessarily the minimum.',
      reason: 'Two is smaller than the first item. An unsorted example exposes the mistake.',
      exactCase: true,
    },
    hint: 'Would a test still pass if someone returned the first and last readings?',
    guide:
      'Choose a list whose extremes sit away from the positions a shortcut would use. Compare the two reported values separately.',
    project:
      'Test a range function with shuffled readings, one reading and repeated extremes. Break it by returning the endpoints and identify the test that catches the defect.',
  },
  'p-partitions': {
    practice: {
      code: 'one = 1\nprint(one == True, one is True)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Probe both sides of a decision boundary. Equality alone can hide a wrong return type.',
      answer: 'True False',
      misconception: 'True True',
      feedback: 'Equality and object identity ask different questions.',
      reason:
        'One compares equal to True but is an integer. Identity distinguishes the actual Boolean object.',
      exactCase: true,
    },
    hint: 'Which adjacent ages must receive different decisions?',
    guide:
      'Draw two rows straddling the cutoff. For each, check the exact Boolean expected. Consider whether returning the integer one would slip through.',
    project:
      'Write tests for a gate that opens at age 16. Run them against a version that opens late and another returning integers. Keep a case that fails for each bug.',
    variation: {
      traceGuide:
        'For the first comparison, use the numeric value of True. For the second, compare the types of the two objects.',
      prompt: 'Is a nonempty string false just because it spells False? Predict the converted integer.',
      hint: 'Is the string empty, regardless of its spelling?',
      guide:
        'Convert text to a Boolean using its length. The integer conversion then maps the Boolean to zero or one.',
    },
  },
  'p-tests': {
    practice: {
      code: 'def boxes(n):\n    return (n + 2) // 3\nprint(boxes(4))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Choose an example that distinguishes a correct implementation from a specific shortcut.',
      answer: '2',
      misconception: '1',
      feedback: 'One box holds only three items. Account for the remainder.',
      reason:
        'Four items occupy one full box and part of a second. Floor division alone would drop the extra item.',
      exactCase: true,
    },
    hint: 'Which order would expose a missing partial box?',
    guide:
      'Group examples into empty, exact multiples and one past a multiple. Match each assertion to a different failure mode.',
    project:
      'Design a test suite for trays of six. Include 0, 6 and 7 items. Show why testing exact multiples alone misses a rounding-down bug.',
  },
  'p-raises': {
    practice: {
      code: 'try:\n    int("bad")\nexcept ValueError:\n    print("caught")\nelse:\n    print("returned")',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A test for an exception must also fail if the call quietly returns.',
      answer: 'caught',
      misconception: 'returned',
      feedback: 'The else path requires a successful conversion.',
      reason: 'An invalid numeral raises ValueError, so control moves to the matching handler.',
      exactCase: true,
    },
    hint: 'What would your test do if the invalid input returned zero?',
    guide:
      'Put only the invalid call inside the expected-error check. Include a separate valid case and require the specified exception type.',
    project:
      'Test a helper that rejects negative counts but accepts zero. Try a version that returns a sentinel and a version that raises the wrong exception. Both should fail.',
    variation: {
      traceGuide:
        'Try reading the string as a decimal integer. Follow the except branch only if that conversion fails.',
      prompt: 'Does one of these exception classes inherit from the other? Predict the Boolean.',
      hint: 'Sharing a parent does not establish a parent-child relationship.',
      guide:
        'Draw TypeError and ValueError as siblings below Exception. The question asks whether the first class is a descendant of the second.',
    },
  },
  'p-discovery': {
    practice: {
      code: 'names = ["test_fee", "fee_test", "check"]\nprint(sum(n.startswith("test_") for n in names))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A runner that finds no tests has provided no evidence about correctness.',
      answer: '1',
      misconception: '2',
      feedback: 'The rule checks a prefix. A matching suffix is different.',
      reason: 'Only test_fee begins with the required prefix.',
      exactCase: true,
    },
    hint: 'Can zero failures mean two different things?',
    guide: 'Start by checking the number discovered. Only then distinguish failures from a clean run.',
    project:
      'Build a tiny report for no tests, one failing test and all passing tests. Rename a test so the runner overlooks it. Verify the report changes.',
    variation: {
      traceGuide:
        'Underline the opening characters of each name through the underscore. Keep matching names in a list in their original order.',
      prompt: 'Look at the final characters of the filename. Predict the Boolean returned by endswith.',
      hint: 'Examine only the end of the filename.',
      guide:
        'Compare the final three characters, including the dot, against the suffix argument. The start of the name is irrelevant.',
    },
  },
  'p-returns-desk': {
    practice: {
      code: 'days = [6, 7, 8]\nprint([d for d in days if d <= 7])',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Test the last allowed day and the first refused day as separate cases.',
      answer: '[6, 7]',
      misconception: '[6]',
      feedback: 'The boundary itself is included.',
      reason: 'Six and seven both satisfy the comparison. Eight is the first rejected day.',
      exactCase: true,
    },
    hint: 'Which test would catch rejecting the final eligible day?',
    guide:
      'Write separate expectations for the day before the deadline, the deadline itself and the following day. Check that a negative day raises the specified error.',
    project:
      'Write a return-policy suite for a ten-day window. Test both ends and the day after expiry. Run it against a rule that excludes the last day.',
    variation: {
      traceGuide:
        'Evaluate the lower bound first. At the upper bound, check whether the comparison symbol allows equality.',
      prompt: 'Which three day numbers does this range generate? Print the list including brackets.',
      hint: 'The stop argument is outside the result.',
      guide:
        'Write consecutive integers starting at 13 and stop just before 16. Use square brackets for the list.',
    },
  },
  'p-files': {
    practice: {
      code: 'lines = ["name", "Kai", "", "Kai"]\nvisits = 0\nfor line in lines[1:]:\n    if line.strip():\n        visits += 1\nprint(visits)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Separate the header from the data. Decide whether repeated names represent separate visits.',
      answer: '2',
      misconception: '1',
      feedback: 'The second Kai is a separate visit.',
      reason: 'The slice removes the header. Both nonblank occurrences count.',
      exactCase: true,
    },
    hint: 'Which lines represent visits even when the name has appeared before?',
    guide:
      'Skip the heading once. Mark blank lines after cleaning them, then tally the remaining lines without deduplicating.',
    project:
      'Create a visitor log with a header, a blank and a repeat visitor. Read the log and write the visit count to another file. Reopen both to confirm the original stayed intact.',
  },
  'p-count-lines': {
    practice: {
      code: 'lines = ["A", "   ", "B", ""]\ncount = 0\nfor line in lines:\n    if line.strip():\n        count += 1\nprint(count)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Strip a line before deciding whether it contains any visible content.',
      answer: '2',
      misconception: '3',
      feedback: 'A string of spaces is nonempty until it is stripped.',
      reason: 'Only A and B retain characters after cleaning.',
      exactCase: true,
    },
    hint: 'Which line looks empty but still contains characters?',
    guide:
      'Trace a line with only indentation and a final line with no newline. Count the cleaned content without requiring a trailing separator.',
    project:
      'Write a line counter for a field notebook. Test an empty file, a tab-only line and a final entry without a newline. Compare the count with a manual tally.',
    variation: {
      traceGuide:
        'Strip each line and mark a one for nonempty text or a zero for empty text. Add the marks.',
      prompt:
        'Represent every line, including the blank one. Predict the list with Python string quotes.',
      hint: 'Two newline boundaries can enclose a line with no characters.',
      guide:
        'Split at each line break. Keep the middle empty string and show each element with Python list punctuation.',
    },
  },
  'p-sort-key': {
    practice: {
      code: 'print(sorted(["12", "3"], key=int)[0])',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Use a numeric key for ordering while leaving the original text intact.',
      answer: '3',
      misconception: '12',
      feedback: 'Compare the numbers supplied by the key function.',
      reason:
        'The key converts strings for comparison. The smaller numeric value belongs to the original string 3.',
      exactCase: true,
    },
    hint: 'Should a rank of ten come before a rank of two?',
    guide:
      'Sort the complete pairs using a converted rank as the key. Extract the names afterward, keeping the input order of ties.',
    project:
      'Sort a leaderboard with ranks 10, 2 and 2 stored as strings. Keep the two tied players in arrival order. Verify the original rows are unchanged.',
    variation: {
      traceGuide:
        'Write the numeric sorting key beside each string. Reorder by the keys, then cover the keys to read the original values.',
      prompt:
        'There is no numeric key here. Predict the order of these two strings, including list punctuation.',
      hint: 'What are the first characters that differ?',
      guide:
        'Compare the leading digits as characters. A shorter numeric value need not come first when the inputs remain strings.',
    },
  },
  'p-csv': {
    practice: {
      code: 'row = {"kg": "12", "status": "in"}\nprint(int(row["kg"]) + 1)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Read fields by heading so column order does not change their meaning.',
      answer: '13',
      misconception: '121',
      feedback: 'The weight is converted before addition.',
      reason: 'Reading the field produces text. Converting it allows the arithmetic increment.',
      exactCase: true,
    },
    hint: 'Which field decides whether a row belongs in the total?',
    guide:
      'Inspect the status first and convert only the included mass. Try reversing the columns on paper before choosing how to access them.',
    project:
      'Read a stock CSV containing a quoted product name with a comma and a pending delivery. Reorder the headings and check that the received total stays fixed.',
  },
  'p-roundtrip': {
    practice: {
      code: 'import csv\nrow = next(csv.reader([\'7,"Bay, East"\']))\nprint(len(row))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A CSV round trip succeeds when a fresh reader reconstructs the original fields.',
      answer: '2',
      misconception: '3',
      feedback: 'One comma is inside a quoted field.',
      reason: 'The reader returns an ID and a single location that includes a comma.',
      exactCase: true,
    },
    hint: 'Who should handle the punctuation inside a name?',
    guide:
      'Write headings in the requested order and pass complete field values to the writer. Reopen with a fresh dictionary reader and compare the records.',
    project:
      'Save two labels including a comma and a leading-zero ID. Reopen the file, check the header order and compare both records field by field.',
    variation: {
      traceGuide:
        'Draw a boundary only at commas outside the quotation marks. Count the resulting fields in the first record.',
      prompt: 'Match the keys and values by position. Which string does the name lookup print?',
      hint: 'The positions connect each heading with its value.',
      guide: 'Write the headings in one row and their values directly below. Read the entry under name.',
    },
  },
  'p-pixels': {
    practice: {
      code: 'rgb = bytes([1, 2, 3, 4, 5, 6])\nprint(list(rgb[3:6]))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'One RGB pixel occupies three consecutive bytes. Convert both pixel boundaries into byte offsets.',
      answer: '[4, 5, 6]',
      misconception: '[3, 4, 5]',
      feedback: 'The first byte has index zero.',
      reason: 'Index three starts the second pixel. The stop at six keeps exactly three channel values.',
      exactCase: true,
    },
    hint: 'What unit do the slice bounds use?',
    guide:
      'Draw two RGB triples and label all six byte positions. Scale both endpoints and keep the right edge exclusive.',
    project:
      'Crop the middle of three coloured pixels stored as bytes. Verify the exact channel order, then test equal bounds and check that the result is empty bytes.',
    variation: {
      traceGuide:
        'Count the byte values, including zeros. Draw a divider after every third value and count the complete groups.',
      prompt:
        'A byte sequence iterates as integers. Predict the list of character codes for these two bytes.',
      hint: 'The byte literal contains two adjacent capital letters.',
      guide:
        'The ASCII value for A is 65. Advance by one for each following letter, then show the values as a list.',
    },
  },
  'p-ledger': {
    practice: {
      code: 'rows = [("P", "9"), ("Q", "12")]\nprint(sorted(rows, key=lambda r: int(r[1]))[0][0])',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Filter records before ordering them. Keep each row together while comparing its priority.',
      answer: 'P',
      misconception: 'Q',
      feedback: 'Compare the priorities as integers before selecting the first item.',
      reason: 'Nine comes before twelve, so the original P record leads.',
      exactCase: true,
    },
    hint: 'Which rows should reach the sorting step?',
    guide:
      'Separate reading, selecting and writing. Check one row that should be excluded and two priorities whose text order differs from numeric order.',
    project:
      'Produce a repairs file from mixed inspection results. Reorder input headings, include a tie and verify that a file with no repairs still has its output headings.',
    variation: {
      traceGuide:
        'Look at the second field of each pair first. Copy only the first field of matching pairs into a list.',
      prompt:
        'When sort keys tie, which record stays first? Predict the letter selected by the final indexing.',
      hint: 'Which comparison key is supplied by the lambda?',
      guide:
        'Both keys are the same number. Preserve the original order and follow each index in succession.',
    },
  },
  'p-regex': {
    practice: {
      code: 'import re\nprint(bool(re.fullmatch(r"A\\.1", "Ax1")))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A dot in a pattern usually matches a character. Escape it when the punctuation itself is required.',
      answer: 'False',
      misconception: 'True',
      feedback: 'The backslash makes the dot literal.',
      reason: 'The middle character must be a period. An unescaped dot would also accept x.',
      exactCase: true,
    },
    hint: 'Which punctuation must be treated literally?',
    guide:
      'Divide the label into an allowed initial, a separator and a fixed-width number. Test a substituted separator and an extra trailing character.',
    project:
      'Write a whole-label checker for a stock code with a literal dot. Try a letter in place of the dot, one extra digit and a non-ASCII numeral. Keep one valid control.',
  },
  'p-full-field': {
    practice: {
      code: 'import re\nprint(bool(re.fullmatch(r"[A-Z]{2}", "AB7")))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A match inside longer text does not validate the whole field.',
      answer: 'False',
      misconception: 'True',
      feedback: 'Trace what remains after the two capital letters.',
      reason: 'The digit remains unmatched. A full match requires the entire field to be consumed.',
      exactCase: true,
    },
    hint: 'Can a valid fragment hide extra characters?',
    guide:
      'Write the required widths beside each section. Test a lowercase letter, a non-ASCII digit and a suffix separately.',
    project:
      'Validate seat IDs with two uppercase ASCII letters and a fixed-width number separated by a dash. Test extra text on each side and a missing dash.',
    variation: {
      traceGuide:
        'Match one capital letter followed by one digit. Check for leftover characters before converting the match to a Boolean.',
      prompt: 'This call searches inside a sentence. Which exact substring does group return?',
      hint: 'Look for one capital immediately followed by a digit.',
      guide:
        'Scan left to right until both positions match. group returns only that span, excluding punctuation around it.',
    },
  },
  'p-groups': {
    practice: {
      code: 'import re\nm = re.fullmatch(r"([A-Z]+)/([0-9]+)", "RX/007")\nprint(m.group(2))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Capturing groups preserve matched text, including leading zeros.',
      answer: '007',
      misconception: '7',
      feedback: 'The captured digits are still a string.',
      reason:
        'The second group contains all three characters. Conversion would discard the leading zeros.',
      exactCase: true,
    },
    hint: 'Which captured piece needs to appear first in the output?',
    guide:
      'Label the letter and digit groups by position. Reverse their display order only after the whole ticket matches.',
    project:
      'Reformat a batch of valid ticket IDs while retaining all leading zeros. Add an invalid ticket and make sure it is rejected before accessing any groups.',
  },
  'p-captures': {
    practice: {
      code: 'hour, minute = map(int, "09:60".split(":"))\nprint(hour < 24 and minute < 60)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Separate the shape of a clock string from the numeric ranges of its components.',
      answer: 'False',
      misconception: 'True',
      feedback: 'The minute limit is exclusive.',
      reason: 'The fields have the expected width but the minute is outside the allowed range.',
      exactCase: true,
    },
    hint: 'Could two correctly shaped fields describe an impossible time?',
    guide:
      'Validate the complete shape first. Convert both captures and check the highest allowed hour and minute independently.',
    project:
      'Build a clock parser. Try midnight, the last minute of the day, 24:00 and an unpadded hour. Return a numeric pair only for valid times.',
    variation: {
      traceGuide:
        'Box the two digits inside the group and check the trailing letter separately. Convert just the boxed characters.',
      prompt: 'Test the upper endpoint of the chained comparison. Predict the Boolean.',
      hint: 'Evaluate the conversion before either inequality.',
      guide:
        'A chained comparison requires both inequalities. Check whether the upper limit itself satisfies the second one.',
    },
  },
  'p-validators': {
    practice: {
      code: 'from datetime import date\ntry:\n    date(2023, 2, 29)\nexcept ValueError:\n    print("invalid")\nelse:\n    print("valid")',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A separator count, a text pattern and a calendar check establish different facts.',
      answer: 'invalid',
      misconception: 'valid',
      feedback: 'Check whether the year permits the extra day in February.',
      reason:
        '2023 has no February 29. The calendar rejects that combination even though each number looks plausible.',
      exactCase: true,
    },
    hint: 'Which test could accept a date that never occurred?',
    guide:
      'Keep the three decisions separate. Trace a malformed label and a well-shaped impossible date before assembling the tuple.',
    project:
      'Compare a separator check, a shape check and a calendar check using a leap day, a non-leap day and text with two hyphens. Record where their answers differ.',
    variation: {
      traceGuide:
        'Check the leap-year rule for 2024 before deciding whether February has that day. On success, select just the day number.',
      prompt: 'Does counting separators inspect the month? Predict the number alone.',
      hint: 'Count occurrences of the separator only.',
      guide:
        'Mark each dash once. The count method never tries to construct a date from the remaining characters.',
    },
  },
  'p-shelf': {
    practice: {
      code: 'label = "D04"\nprint(label if 1 <= int(label[1:]) <= 8 else "bad")',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Use the numeric value for the allowed range and the original text for the printed label.',
      answer: 'D04',
      misconception: 'D4',
      feedback: 'The conversion affects the comparison only.',
      reason: 'The numeric part passes. Printing the original label retains its leading zero.',
      exactCase: true,
    },
    hint: 'What must survive after checking the shelf number?',
    guide:
      'Check letter case and width first. Try the lowest label, the upper endpoint and one beyond it. Keep the original spelling for the accepted case.',
    project:
      'Write a shelf scanner for one aisle and a limited range of numbered bins. Test bin zero, the highest bin, an unpadded label and a lowercase aisle. Preserve valid spelling.',
    variation: {
      traceGuide:
        'Set aside the first character. Use the remaining digits as a number for the bounds check, then reread which variable the true branch prints.',
      prompt:
        'What does findall return for two matching labels? Write the whole list in encounter order.',
      hint: 'Each match starts with a capital and consumes two more characters.',
      guide:
        'Scan past the gap after the first match. Keep the leading zeros and put the matched strings in a list in reading order.',
    },
  },
  'p-reservation': {
    practice: {
      code: 'r = {"seats": 2}\nsaved = (r["seats"],)\nr["seats"] = 5\nprint(saved[0])',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A record can be editable while a separate tuple preserves an earlier observation.',
      answer: '2',
      misconception: '5',
      feedback: 'The tuple captured the old integer before the edit.',
      reason: 'The dictionary now refers to five. The tuple still contains the earlier two.',
      exactCase: true,
    },
    hint: 'Which representation should remain fixed when the booking changes?',
    guide:
      'Create the named fields first. Capture their current values in the specified order, then change the live record and inspect the snapshot.',
    project:
      'Build a reservation editor with a before-and-after display. Change only the seat count. The original snapshot should still show the first count.',
    variation: {
      traceGuide:
        'Replace x with its string value inside get. Scan the field names for an exact match and follow it to the stored value.',
      prompt: 'Count tuple positions from zero. Which field is printed?',
      hint: 'Tuple indexing uses the same starting position as list indexing.',
      guide: 'Write the index zero under the name and follow the next position to the seat field.',
    },
  },
  'p-objects': {
    practice: {
      code: 'class Box:\n    def __init__(self):\n        self.items = []\na, b = Box(), Box()\na.items.append("key")\nprint(len(b.items))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Give each instance its own mutable collection when changes must stay separate.',
      answer: '0',
      misconception: '1',
      feedback: 'The append changes only the list reached through a.',
      reason: 'Each constructor call creates a separate list, so the second box stays empty.',
      exactCase: true,
    },
    hint: 'Which bag owns the collection being changed?',
    guide:
      'Sketch two instances, each with a list created during initialization. Trace adding a whole word to just one of them.',
    project:
      'Create two backpacks and add a multi-letter item to one. Check that it counts as one item and that the second bag is still empty. Test insertion order with another item.',
  },
  'p-construct': {
    practice: {
      code: 'class Tag:\n    def __str__(self):\n        return self.name\nt = Tag()\nt.name = "Oak"\nt.name = "Elm"\nprint(t)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A readable representation should reflect the current attributes whenever it is requested.',
      answer: 'Elm',
      misconception: 'Oak',
      feedback: 'Read the attribute at the time of printing.',
      reason: 'The later assignment replaces the name. The string method reads that current value.',
      exactCase: true,
    },
    hint: 'What should change if someone edits the seat after construction?',
    guide:
      'Initialize the two attributes. Let the string method build its text from the current attributes and test after a reassignment.',
    project:
      'Create a printable event pass with an editable seat. Move the passenger and print the same instance again. Check that the text reflects the new seat without rebuilding the object.',
    variation: {
      traceGuide:
        'Draw a separate box for each constructor call and put the argument in its n field. Read the boxes in print order.',
      prompt: 'Which special method supplies the displayed text for this instance? Predict its output.',
      hint: 'Look for the text returned by __str__.',
      guide:
        'Printing the instance requests its string representation. Copy the returned characters without their string delimiters.',
    },
  },
  'p-properties': {
    practice: {
      code: 'class Pass:\n    allowance = 8\nclass Plus(Pass):\n    allowance = 12\nprint(Plus().allowance)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Compute a derived quantity from the allowance on the actual instance.',
      answer: '12',
      misconception: '8',
      feedback: 'Check the subclass before following the base class.',
      reason: 'The subclass supplies its own allowance, so this instance reads twelve.',
      exactCase: true,
    },
    hint: 'Should a lighter bag ever produce negative excess?',
    guide:
      'Write down the allowance for each ticket type. Compare a bag below, at and above each allowance, then keep only the excess.',
    project:
      'Make a standard pass and an upgraded pass with different included weights. Compare their extra-weight properties for the same bag. Verify neither result can go below zero.',
  },
  'p-invariant': {
    practice: {
      code: 'size = 3\ncandidate = 0\nif 1 <= candidate <= 6:\n    size = candidate\nprint(size)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Validate a proposed update before overwriting the last acceptable value.',
      answer: '3',
      misconception: '0',
      feedback: 'The assignment runs only when the candidate passes both bounds.',
      reason: 'Zero fails the guard, leaving three as the stored value.',
      exactCase: true,
    },
    hint: 'Which line would destroy the old size if validation fails?',
    guide:
      'Use the same validation path during creation and later changes. Check the candidate before writing the backing attribute. Read it again after a rejected update.',
    project:
      'Create a class with a bounded property. Reject an invalid construction and an invalid reassignment. After the second rejection, verify the last valid value is intact.',
    variation: {
      traceGuide:
        'Keep the initial value of old on paper. Replace it only after checking both inclusive bounds.',
      prompt: 'Which element breaks the range check? Predict what all returns.',
      hint: 'One false item is enough to determine all.',
      guide:
        'Check each number against both inclusive limits. Stop at the first one outside the permitted interval.',
    },
  },
  'p-factory': {
    practice: {
      code: 'class Base:\n    @classmethod\n    def make(cls):\n        return cls()\nclass Leaf(Base):\n    pass\nprint(type(Leaf.make()).__name__)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A class method receives the class used for the call, including a subclass.',
      answer: 'Leaf',
      misconception: 'Base',
      feedback: 'The method is inherited but invoked through Leaf.',
      reason: 'The class argument refers to Leaf, so calling it constructs a Leaf.',
      exactCase: true,
    },
    hint: 'Which operation needs neither an instance nor a class?',
    guide:
      'Separate text cleaning from object creation. Try the constructor helper through a subclass and check the resulting type.',
    project:
      'Build a tag cleaner and a factory from raw text. Verify the cleaner works without an object and that calling the factory through a subclass returns that subclass.',
    variation: {
      traceGuide:
        'Pass the argument directly to clean. Remove surrounding spaces before capitalizing the remaining letters.',
      prompt: 'Follow the class used at the call site. Which class name is printed?',
      hint: 'Which class appears to the left of the call?',
      guide:
        'A class method receives the class used by the caller. Follow cls to its name instead of the file where the method was written.',
    },
  },
  'p-lengths': {
    practice: {
      code: 'class Size:\n    def __init__(self, n):\n        self.n = n\na = Size(3)\nb = Size(a.n + 2)\nprint(a.n, b.n)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'An addition method can construct a fresh object without changing either operand.',
      answer: '3 5',
      misconception: '5 5',
      feedback: 'The second construction stores the sum in a separate instance.',
      reason: 'The original holds three. A new object holds five.',
      exactCase: true,
    },
    hint: 'What type should the caller receive from either addition form?',
    guide:
      'Define one calculation for the combined length. Have both interfaces use it and compare the operands before and after the call.',
    project:
      'Implement distance addition with a named method and the plus operator. Check equal results, distinct object identity and unchanged starting values.',
    variation: {
      traceGuide:
        'Track the centimeters stored in each operand. Follow the addition into the new object and read the field selected by print.',
      prompt: 'Add the two decimal values. What form does Python use to print the resulting float?',
      hint: 'Which numeric type do both inputs have?',
      guide:
        'The fractional parts combine to a whole unit. Preserve the floating-point display when writing the result.',
    },
  },
  'p-calendar': {
    practice: {
      code: 'a = set(range(9, 11))\nb = set(range(11, 13))\nprint(len(a.intersection(b)))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Two half-open bookings can touch at a boundary without sharing any time.',
      answer: '0',
      misconception: '1',
      feedback: 'The first range excludes its stop hour.',
      reason: 'The first booking contains 9 and 10. The second starts at 11, leaving no shared hour.',
      exactCase: true,
    },
    hint: 'Can a second booking start exactly when the first ends?',
    guide:
      'Draw a new interval entirely before, touching and crossing an existing booking. Reject invalid durations before storing anything.',
    project:
      'Build a day planner that accepts adjacent appointments and rejects overlaps. Try an interval inside an existing one and one with zero duration. Confirm a rejected request leaves the calendar unchanged.',
    variation: {
      traceGuide:
        'Draw both time intervals. Check that each starts before the other ends and combine those two results.',
      prompt: 'List the hours in each half-open range. How many hours occur in both?',
      hint: 'The last hour of each range is excluded.',
      guide:
        'List the occupied whole hours for each range separately. Count only the entries appearing in both lists.',
    },
  },
  'p-scope': {
    practice: {
      code: 'def count(xs):\n    total = 0\n    for x in xs:\n        total += x\n    return total\nprint(count([2]), count([3]))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Local state starts fresh on each call. Pass changing limits as arguments.',
      answer: '2 3',
      misconception: '2 5',
      feedback: 'The second call initializes a new local total.',
      reason: 'The first total disappears when the call ends. The next call starts at zero.',
      exactCase: true,
    },
    hint: 'Which value would leak between datasets if kept globally?',
    guide:
      'Put the starting tally inside the function. Test a nonempty list followed by an empty one, including a value exactly at the limit.',
    project:
      'Build a reusable warning counter for two sensors with different thresholds. Call it twice in reverse order and verify that the results follow the inputs alone.',
    variation: {
      traceGuide:
        'Use separate rows for the parameter and the outer count. Update the calculation in the function row and read the second print argument from the outer row.',
      prompt: 'Trace the initialization each time start runs. Predict the two printed results.',
      hint: 'Where is the local variable initialized?',
      guide:
        'Each invocation starts with its own assignment. Trace the second call from its first line instead of the previous result.',
    },
  },
  'p-annotations': {
    practice: {
      code: 'def twice(n: int) -> int:\n    return n * 2\nprint(twice("3"))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Type annotations document a contract. Python still executes the operation on the value actually passed.',
      answer: '33',
      misconception: '6',
      feedback: 'The annotation did not convert the supplied string.',
      reason:
        'The runtime operand is text. Multiplication repeats it twice even though the annotation says int.',
      exactCase: true,
    },
    hint: 'Which parts of the function describe its purpose and which compute the value?',
    guide:
      'Write the parameter and result annotations first. Put a short description inside the function, then test a call with zero.',
    project:
      'Annotate a unit converter and give it a one-sentence docstring. Inspect its annotations and try an unexpected input. Explain which checks you still need at runtime.',
    variation: {
      traceGuide:
        'Substitute the argument into the return expression. Follow the multiplication using the actual input type.',
      prompt:
        'Where does Python store a function’s first string literal? Predict the text printed by the attribute lookup.',
      hint: 'The string is the first statement inside the function.',
      guide:
        'Read the documentation attribute without calling the function. Copy the punctuation inside the triple quotes.',
    },
  },
  'p-options': {
    practice: {
      code: 'import argparse\np = argparse.ArgumentParser(prog="demo")\np.add_argument("--size", type=int, default=2)\nprint(p.parse_args(["--size", "4"]).size + 1)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A parser can apply a default or convert an explicit argument. Test those paths separately.',
      answer: '5',
      misconception: '3',
      feedback: 'The supplied value overrides the default.',
      reason: 'The parser converts the supplied text to four, then arithmetic adds one.',
      exactCase: true,
    },
    hint: 'Is the parser reading the supplied list or the surrounding process?',
    guide:
      'Write two calls on paper, one with an empty list and one with an explicit flag. Check the returned type before trying invalid text.',
    project:
      'Add a numeric column option to a report tool. Test no option, a valid number and bad text. Compare the documented default with the value actually returned.',
    variation: {
      traceGuide:
        'Search for the exact key limit. If present, use the value beside that key and ignore the default.',
      prompt: 'Ignore parsing for this example. Which raw argument is at index one?',
      hint: 'There is no parser call in this variation.',
      guide:
        'Index zero holds the flag. Follow the next position to the raw value and print the characters without quotes.',
    },
  },
  'p-unpack': {
    practice: {
      code: 'def repeat(s, n=1):\n    return s * n\nprint(repeat(*["a"], **{"n": 3}))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A single star expands positional values. Two stars bind named values.',
      answer: 'aaa',
      misconception: 'a',
      feedback: 'The named mapping replaces the default repeat count.',
      reason: 'The list supplies the first argument. The mapping sets n to three.',
      exactCase: true,
    },
    hint: 'Which values have positions and which already have parameter names?',
    guide:
      'Rewrite one example as an ordinary call. Ensure each parameter gets a value only once and try an empty keyword mapping.',
    project:
      'Forward arguments to a label helper. Try a positional name alone and a named repeat count. Compare each result with a direct call.',
    variation: {
      traceGuide:
        'Write out the arguments after expanding the list. Fill any unassigned optional parameter from its default before adding.',
      prompt:
        'Which parameter matches the key in the mapping? Predict the returned value printed by the caller.',
      hint: 'Look for a parameter whose name matches the dictionary key.',
      guide: 'Expand the mapping into a named argument. Trace the function body using that value for a.',
    },
  },
  'p-comprehensions': {
    practice: {
      code: 'print([n // 2 for n in [1, 4, 5] if n >= 2])',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Test the filter on each input before evaluating the output expression for that item.',
      answer: '[2, 2]',
      misconception: '[0, 2, 2]',
      feedback: 'The first item fails the filter before division.',
      reason: 'Only four and five qualify. Each gives two complete pairs.',
      exactCase: true,
    },
    hint: 'Which items have enough stock for at least one pair?',
    guide:
      'Cross out the unavailable items. For each survivor distinguish the number of pairs from the price of a pair and convert price text before arithmetic.',
    project:
      'Build a catalogue of products that can be sold in pairs. Test one, two and five remaining units. Compare a comprehension with an ordinary loop and require identical order.',
  },
  'p-generators': {
    practice: {
      code: 'def totals():\n    yield 0\n    yield 4\nit = totals()\nprint(next(it), next(it))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Yield pauses execution and preserves the running state until the next request.',
      answer: '0 4',
      misconception: '4 0',
      feedback: 'The first request stops at the earliest yield.',
      reason: 'The first value is zero. The second request resumes after that yield and produces four.',
      exactCase: true,
    },
    hint: 'When does the caller need its very first value?',
    guide:
      'Sketch the outputs for an empty input, then one negative and one positive reading. Separate initialization from updates before placing each yield.',
    project:
      'Write a running donation generator. Yield an initial balance and update only for positive donations. Consume one result at a time and verify that ignored entries produce no extra output.',
  },
  'p-lazy': {
    practice: {
      code: 'it = iter([1, 4, 7])\nfor n in it:\n    if n % 2 == 0:\n        break\nprint(next(it, None))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Stop consuming the iterator as soon as the answer is known.',
      answer: '7',
      misconception: '4',
      feedback: 'The loop has already consumed the value that caused the break.',
      reason: 'One and four have been read. The next request retrieves seven.',
      exactCase: true,
    },
    hint: 'Which item must remain available to the caller?',
    guide:
      'Trace a first match followed by a distinctive marker. Return from inside the scan and then check what the caller can read next.',
    project:
      'Write a helper that takes the first positive item from an iterator. Check the next unread item afterward. Try an empty source and a source with no match.',
    variation: {
      traceGuide:
        'Cross off every value consumed while looking for a positive number, including the match. Resume at the first uncrossed value.',
      prompt:
        'Does building the list stop when its first element is wanted? Predict both printed values.',
      hint: 'Does the list comprehension finish before the index operation?',
      guide:
        'Draw the source and completed list side by side. The second print argument asks the original iterator for another item or its fallback.',
    },
  },
  'p-trail': {
    practice: {
      code: 'it = iter([-1, 0, 2, 9])\nseen = []\nfor n in it:\n    if n >= 0:\n        seen.append(n)\n    if len(seen) == 2:\n        break\nprint(next(it))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Track the number of accepted values separately from the number of source items read.',
      answer: '9',
      misconception: '2',
      feedback: 'The second accepted value has already been read.',
      reason: 'Zero and two fill the quota. The iterator still has nine available.',
      exactCase: true,
    },
    hint: 'What should happen before reading anything when the quota is zero?',
    guide:
      'Track accepted items and the next unread position side by side. Skip None before comparing numbers and stop immediately at the quota.',
    project:
      'Build a one-pass trail reader with a limit. Test a zero quota, None between two readings and a short stream. Check the returned values and the next unread item.',
    variation: {
      traceGuide:
        'Move the first x items into a list. Keep the iterator at its new position for the second part of print.',
      prompt:
        'Which values survive the identity check? Predict the exact list including zero if it qualifies.',
      hint: 'Compare each item to None by identity.',
      guide:
        'Remove only the missing entry. A measured zero is a number and keeps its position relative to the other readings.',
    },
  },
  'p-project': {
    practice: {
      code: 'rows = [("Bay", 2), ("Bay", 3)]\nprint(sum(n for name, n in rows if name == "Bay"))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Separate aggregation from formatting so the intermediate data can be tested alone.',
      answer: '5',
      misconception: '3',
      feedback: 'The last delivery should not overwrite the previous one.',
      reason: 'Both rows match. The report needs their combined quantity.',
      exactCase: true,
    },
    hint: 'What should remain numeric until the final report is assembled?',
    guide:
      'Trace two deliveries to the same shop. Inspect the total before passing it to a display helper and handle a shop with no matches.',
    project:
      'Start a seed-swap program. Sketch one function for cleaning names, one for computing the remaining stock and one for rendering a line. Write an example of each helper’s input and output.',
  },
  'p-capstone-scope': {
    practice: {
      code: 'crop = "  "\nprint("ready" if crop.strip() else "check")',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Define one user, one input and a result that can be observed without opening the source.',
      answer: 'check',
      misconception: 'ready',
      feedback: 'Look at what remains after removing the surrounding whitespace.',
      reason: 'The cleaned name is empty. The volunteer needs a correction before proceeding.',
      exactCase: true,
    },
    hint: 'Which apparently present crop name has no usable letters?',
    guide:
      'Make a small table for a valid crop, a blank and a count outside the allowed range. Identify what the volunteer must see for each.',
    project:
      'Write a one-paragraph seed-swap brief for one volunteer. Include an accepted request, a rejected one, the expected display and one feature you will deliberately leave out.',
    variation: {
      traceGuide:
        'Remove whitespace at both ends. Decide whether any characters remain before applying not.',
      prompt: 'Which value belongs to the input key rather than the user key? Predict the word.',
      hint: 'The two keys describe different parts of the brief.',
      guide: 'Find the pair whose key matches the bracketed string. Print only its associated value.',
    },
  },
  'p-capstone-design': {
    practice: {
      code: 'def clean(s):\n    return s.strip().lower()\nprint(clean(" MINT "))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Give each helper one responsibility and a return value that the next helper can consume.',
      answer: 'mint',
      misconception: 'MINT',
      feedback: 'Removing spaces is only the first transformation.',
      reason:
        'The name loses its outer spaces and then changes case. Both operations return new strings.',
      exactCase: true,
    },
    hint: 'Which intermediate result belongs to each helper?',
    guide:
      'Write a sample call for each function. Check the cleaned name, an overdrawn count and the displayed line separately before composing them.',
    project:
      'Implement the three seed-swap helpers from your plan. Test a padded name, a request larger than the supply and an ordinary display. Keep keyboard input outside the helpers.',
    variation: {
      traceGuide:
        'Mark the first and last letters that survive trimming. Convert every letter between those marks, including the ends, to lowercase.',
      prompt: 'After subtraction, which candidate does max choose? Predict the remaining quantity.',
      hint: 'Compute the difference before applying the lower bound.',
      guide:
        'Place the difference and zero on a number line. The value farthest to the right is the maximum.',
    },
  },
  'p-capstone-build': {
    practice: {
      code: 'crop, raw = "PEA 03".split()\nprint(crop.lower(), int(raw))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Keep interaction in main so helpers can be called by tests without requesting input.',
      answer: 'pea 3',
      misconception: 'pea 03',
      feedback: 'The count is converted before display.',
      reason:
        'The code lowercases the crop and represents the quantity as an integer. Leading zeros in a number disappear.',
      exactCase: true,
    },
    hint: 'Which operations should run only when the program starts directly?',
    guide:
      'Trace a single input from splitting through conversion to output. Make sure importing your helpers cannot start a prompt.',
    project:
      'Connect your seed-swap helpers to one real input in main. Run the program with a known example, then import the helpers from a test. Verify that importing never starts the conversation.',
    variation: {
      traceGuide:
        'Split the record into two fields. Normalize the name separately from the conversion and increment of the count.',
      prompt: 'Do these two module names match? Predict the result of the equality test.',
      hint: 'Compare the exact characters in the two strings.',
      guide: 'This is a literal equality check. Neither side is replaced by the name of a running file.',
    },
  },
  'p-capstone-revise': {
    practice: {
      code: 'def remaining(n):\n    return max(0, n)\nprint(remaining(-2) == 0)',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'A regression test should distinguish a repaired behaviour from the old bug.',
      answer: 'True',
      misconception: 'False',
      feedback: 'Trace the guard before comparing the result.',
      reason: 'The guard clamps the negative value to zero, so the equality check succeeds.',
      exactCase: true,
    },
    hint: 'Which specific input would expose each broken helper?',
    guide:
      'Use mixed case and outside spaces together. Add an overdrawn count and an exact display check. Verify that each test reaches the helper it names.',
    project:
      'Keep a passing seed-swap example. Introduce a small defect in one helper at a time, confirm a test catches it, then restore the helper. Record which defect each test detects.',
    variation: {
      traceGuide:
        'Calculate the proposed balance after subtracting three. Compare that balance with zero and select the larger value.',
      prompt: 'Does changing case also remove a trailing space? Predict the comparison result.',
      hint: 'Check the length of each side after lowercasing.',
      guide:
        'The case changes but the trailing space remains. Equality checks all characters, including invisible ones.',
    },
  },
  'p-capstone-handoff': {
    practice: {
      code: 'parts = ["run", "PEA 2", "pea: 2"]\nprint(len("\\n".join(parts).splitlines()))',
      prompt: 'What does this print? Enter one line exactly as displayed.',
      cue: 'Keep the command, original input and expected result distinct so another person can reproduce a run.',
      answer: '3',
      misconception: '2',
      feedback: 'Count the lines of content rather than the separators.',
      reason:
        'Two newline separators create three lines. Their order distinguishes instructions, input and expected output.',
      exactCase: true,
    },
    hint: 'Which line must preserve the volunteer’s original spelling?',
    guide:
      'Write the terminal instruction, a sample entry and its transformed result as separate strings. Check the line count and trailing newline after joining.',
    project:
      'Prepare a private handoff for the seed-swap program. List files, external requirements, a run command, sample input, expected output and a limitation. Repeat the run from the instructions alone.',
    variation: {
      traceGuide:
        'Check the truth value of each string separately. Choose the ready branch only if all entries are nonempty.',
      prompt: 'Which suffix is being checked on the filename? Predict the Boolean.',
      hint: 'Include the dot in the suffix comparison.',
      guide:
        'Read the last three characters and compare them with the supplied suffix. No program is executed by this method.',
    },
  },
}
