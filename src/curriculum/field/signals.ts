import { arrange, panel } from './model'

export const signals = [
  panel(
    [
      '0',
      'conditions',
      'encoding',
      'One symbol, several bytes',
      'How can a single letter fill two boxes?',
      'A code point names a symbol. UTF-8 writes that number as one or more bytes.',
      'One visible symbol always takes one byte.',
      'A sign has room for six bytes. AB⚓ fits because the two plain letters use one byte each and the anchor uses three. What happens if you replace B with another anchor? The number of symbols stays the same.',
    ],
    ['#UTF-8 bytes', 'What explains the size?'],
    [
      [
        'The harbour sign',
        'A uses one byte. How many bytes does AAA take?',
        '3',
        'Three ASCII letters',
        'UTF-8 keeps ASCII codes in a single byte each.',
        {
          hint: 'How many times does the same letter appear?',
          guide: 'Draw an empty byte box for each A. Count the boxes you filled.',
        },
      ],
      [
        'A painted café',
        'The precomposed é uses two bytes. Size Café without its terminator.',
        '5',
        'One two-byte letter',
        'The three plain letters use three bytes, then é adds two.',
        {
          hint: 'Which letter takes more space than the others?',
          guide:
            'Mark the plain letters with a single box each. Give the accented letter its own wider group of boxes.',
        },
      ],
      [
        'Pack two flags',
        'The symbol ⚓ occupies three bytes. Store ⚓A⚓ in UTF-8. Count only its text bytes.',
        '7',
        'Two three-byte symbols',
        'Each anchor needs three bytes, plus one for A.',
        {
          hint: 'Which symbol appears twice, and how much space does one copy use?',
          guide:
            'Make a row for each kind of symbol. Multiply its byte size by its count, then add the rows.',
        },
      ],
      [
        'Hidden accent',
        'The letter e uses one byte. A combining accent uses two more. Size e followed by that accent.',
        '3',
        'One base and a mark',
        'Two code points can look like one letter.',
        {
          hint: 'Can the accent take up space even when it sits on top of the letter?',
          guide: 'Write separate sizes for the base and the mark before combining them.',
        },
      ],
      [
        'One dinghy',
        'A single boat emoji uses four bytes. Size two of them.',
        '8',
        'Two four-byte symbols',
        'Two copies occupy twice the encoded length.',
        {
          hint: 'Does copying the emoji change how many bytes each copy takes?',
          guide: 'Draw a group of four byte boxes and make a second identical group.',
        },
      ],
      [
        'New line',
        'The line feed is one ASCII control. Size A followed by a line feed.',
        '2',
        'Two ASCII codes',
        'A control character still takes space.',
        {
          hint: 'What tells the display to move down a line?',
          guide: 'Imagine deleting the line feed while leaving A. What byte would disappear?',
        },
      ],
      [
        'Choose a codebook',
        'A local codebook packs four symbols into two bits apiece. UTF-8 stores one byte per A. How many UTF-8 bytes store AAAA?',
        '4',
        'Four ASCII letters',
        'The local message fits a byte only when the reader knows its table.',
        {
          hint: 'Which encoding did the question ask you to measure?',
          guide: 'Cover the local codebook rule. Apply the UTF-8 size of A to every occurrence.',
        },
      ],
    ],
  ),
  panel(
    [
      '0',
      'conditions',
      'channels',
      'Mix light at a pixel',
      'Can two colours share the same address?',
      'An RGB triple sets red, green and blue intensity. The coordinates choose where to paint.',
      'Changing a colour moves its pixel.',
      'In a strip four pixels wide, index 4 starts the next row. In a strip five wide, the same index ends the first row. Sketch both strips and paint that cell red. Which information determines its position?',
    ],
    ['Colour', '#Pixel index'],
    [
      [
        'First lamp',
        'Read (255, 0, 0) at row 0 column 0. Count pixels from zero across rows of four.',
        'Red',
        '0',
        'Only the first channel glows.',
        {
          hint: 'Which of the three channels carries light?',
          guide: 'Label the slots R, G and B. The very first cell has no cells before it.',
        },
      ],
      [
        'Harbour lights',
        'Red and green at full intensity make yellow. Find (255,255,0) at row 1 column 1 in a four-wide strip.',
        'Yellow',
        '5',
        'Skip four cells, then one more.',
        {
          hint: 'How many whole rows come before row 1?',
          guide: 'Identify the two lit channels. Skip one full row and count across from column zero.',
        },
      ],
      [
        'New camera',
        'Blue and green together make cyan. A camera writes three pixels per row. Identify (0,255,255) at row 2 column 1, starting from zero.',
        'Cyan',
        '7',
        'Two complete rows take six slots before the final offset.',
        {
          hint: 'Did the camera keep the previous row width?',
          guide:
            'Label the two active channels. For the index, multiply the new width by the row number and add the column.',
        },
      ],
      [
        'Dark water',
        'Locate (0,0,0) at column 2 in row 1 of a five-wide image. Start at zero.',
        'Black',
        '7',
        'No channel emits light.',
        {
          hint: 'What would the screen show with every light off?',
          guide:
            'Separate the light settings from the address. Count the cells in the row above and the cells to the left.',
        },
      ],
      [
        'Last snowflake',
        'All three channels are 255. Find the last pixel of a two by three picture, starting at zero.',
        'White',
        '5',
        'Six pixels have indices zero to five.',
        {
          hint: 'Is the index of the last pixel the same as the number of pixels?',
          guide:
            'Full light in all channels mixes together. Label the cells starting at zero and stop on the last one.',
        },
      ],
      [
        'Green pennant',
        'Identify (0,255,0) in the third column of the first row, counting indices from zero.',
        'Green',
        '2',
        'The middle channel is green.',
        {
          hint: 'Which slot is active in the RGB triple?',
          guide:
            'Point at the first, second and third cells while counting from zero. No complete rows come before them.',
        },
      ],
      [
        'Blue ladder',
        'Four rows of two. Find (0,0,255) in the first column of the last row. Indices start at zero.',
        'Blue',
        '6',
        'Three rows precede the last one.',
        {
          hint: 'How many rows have you passed when you reach the last row?',
          guide:
            'Match the active slot to R, G or B. Each earlier row contributes two cells, and the first column adds no offset.',
        },
      ],
    ],
  ),
  arrange(
    [
      '0',
      'conditions',
      'directions',
      'Instructions without guesswork',
      'Where does a literal helper get stuck?',
      'A plan needs a precise starting state, ordered actions and a stopping rule.',
      'A computer fills in unstated intentions.',
      'Imagine a helper told to walk forward until it reaches a wall. If it starts against the wall, moving before checking causes a collision. Write a plan that also works when the wall is several steps away.',
    ],
    [
      [
        'Find a label',
        'Read the first box and stop on a match. Build the successful path.',
        ['Open box', 'Read label', 'Compare with target', 'Report match'],
        'Discard unread box',
        'Inspect the label before deciding.',
        {
          hint: 'Could you tell whether to stop before seeing the label?',
          guide:
            'Trace what you know after opening the box, then after reading it. Which observation permits a stop?',
        },
      ],
      [
        'Check a row',
        'Start at the left edge. The first lamp is dark. Test it, switch it on and advance.',
        ['Face leftmost lamp', 'Test lamp', 'Turn on', 'Move right'],
        'Skip first lamp',
        'Moving first skips the starting lamp.',
        {
          hint: 'Where will you be standing if you advance immediately?',
          guide: 'Keep a finger on the current lamp until you have checked its state and dealt with it.',
        },
      ],
      [
        'Shorter crossing',
        'Start ashore with no key. Only the east booth has a key. Sail with the fewest actions.',
        ['Visit east booth', 'Collect key', 'Unlock boat', 'Sail'],
        'Visit west booth',
        'The extra visit cannot alter the lock.',
        {
          hint: 'Which visit changes whether you can unlock the boat?',
          guide:
            'Work backwards from sailing. What must be unlocked, and where can you obtain the missing item?',
        },
      ],
      [
        'Mark a map',
        'On a blank map, trace a northbound line from the pier. Begin with pen raised.',
        ['Move to pier', 'Lower pen', 'Move north', 'Raise pen'],
        'Erase line',
        'Moving to the start before drawing avoids a stray mark.',
        {
          hint: 'When would moving the pen leave an unwanted mark?',
          guide:
            'Separate travel to the pier from drawing the route. Change the pen state between those movements.',
        },
      ],
      [
        'Count parcels',
        'Count a single parcel, starting with an unset counter.',
        ['Set count to 0', 'Read parcel', 'Add 1', 'Show count'],
        'Add 2',
        'An initial value gives the first update meaning.',
        {
          hint: 'What does the counter hold before the first parcel?',
          guide: 'Write the starting count first. Then trace the change caused by just one parcel.',
        },
      ],
      [
        'Halve the work',
        'In a sorted list compare the middle item with a larger target and discard the ruled-out side.',
        ['Read middle', 'Compare target', 'Keep upper half'],
        'Keep lower half',
        'Sorted order lets one comparison remove many possibilities.',
        {
          hint: 'Which values are already too small?',
          guide: 'Draw the sorted row. Cross out every item no greater than the tested middle value.',
        },
      ],
      [
        'Stop at land',
        'Read depth once. A zero requires a stop and a report after stopping.',
        ['Read depth', 'Test for zero', 'Stop motor', 'Send report'],
        'Advance one mile',
        'Check the danger before moving.',
        {
          hint: 'What must be true before it is safe to move?',
          guide: 'Trace the zero reading. Put the urgent action before the message about it.',
        },
      ],
    ],
  ),
  panel(
    [
      '0',
      'conditions',
      'blocks',
      'Build a reusable block',
      'How can one block draw two different wakes?',
      'A parameter receives a fresh value on each call. The body runs once for each repeat.',
      'The first call fixes the block forever.',
      'Imagine a block that moves n spaces and rings a bell once. Calling it with 2 and then 5 covers the same distance as calling it once with 7. Would a listener hear the same thing?',
    ],
    ['#Total movement', '#Number of calls'],
    [
      [
        'Two wakes',
        'Glide(n) moves n spaces. Run Glide(2), then Glide(3).',
        '5',
        '2',
        'Add the distances of both calls.',
        {
          hint: 'Which numbers describe distance, and which pieces of text represent calls?',
          guide: 'Make a row for each Glide. Add the distance column and count the rows separately.',
        },
      ],
      [
        'Repeated hops',
        'Hop(n) moves twice by n. Run Hop(4) once.',
        '8',
        '1',
        'One invocation can contain two movements.',
        {
          hint: 'Does moving twice require writing Hop twice?',
          guide:
            'Expand the body on paper. Count the movements inside it separately from the times you entered it.',
        },
      ],
      [
        'New route',
        'Drift(n) moves n then backs up one. Run Drift(5), Drift(2), Drift(4).',
        '8',
        '3',
        'Each call subtracts one, so the three moves contribute four, one and three.',
        {
          hint: 'How often does the backward step happen?',
          guide:
            'Write one row for each Drift. Subtract the backward step in each row before adding the results.',
        },
      ],
      [
        'No wind',
        'Glide(n) moves n. Call Glide(0) and Glide(6).',
        '6',
        '2',
        'A call with zero still runs.',
        {
          hint: 'Does the block run when it receives zero?',
          guide: 'Keep the zero row in your call log even if the position stays the same.',
        },
      ],
      [
        'Double loop',
        'Repeat twice a pair of Glide(1) and Glide(2). Each moves its argument.',
        '6',
        '4',
        'Two pairs make four separate calls.',
        {
          hint: 'What exactly is inside one pass through the loop?',
          guide:
            'Write out the pair once and copy it underneath. Count each Glide and add its argument.',
        },
      ],
      [
        'Return journey',
        'Move(n) adds n to position. Call Move(4), Move(-4) from zero.',
        '0',
        '2',
        'The moves cancel without erasing the calls.',
        {
          hint: 'Can the position return to its start even though the program ran?',
          guide:
            'Follow each signed move on a number line. Count each arrow even when it retraces another.',
        },
      ],
      [
        'Fix a gap',
        'Hop(n) moves n twice. Call Hop(1), Hop(3), Hop(2).',
        '12',
        '3',
        'Twice the sum of the inputs gives the distance.',
        {
          hint: 'Where does the doubling happen?',
          guide:
            'Expand each Hop into two moves. Total their distances, then count the original block calls.',
        },
      ],
    ],
  ),
  arrange(
    [
      '0',
      'conditions',
      'relay',
      'Coordinate two actors',
      'Can a second alert arrive too soon?',
      'Mark an alert pending before sending it. An acknowledgement closes only the matching alert.',
      'A delayed reply always refers to the newest alert.',
      'Imagine two crossings using the same bell. A second ring could mean a new arrival or a repeat from the first crossing. What extra information could you send so the receiver can tell the difference?',
    ],
    [
      [
        'Early bell',
        'The bell may respond instantly. Arm the sender, send one alert and finish on reply.',
        ['Set pending', 'Send alert', 'Receive reply', 'Clear pending'],
        'Clear before reply',
        'The reply must find an active request.',
        {
          hint: 'What could happen if the reply arrives during the send?',
          guide:
            'Mark the instant at which a reply could first arrive. The sender must be prepared by then.',
        },
      ],
      [
        'Wait for light',
        'The beacon starts dark. Make it signal only after it is ready.',
        ['Start receiver', 'Announce ready', 'Receive ready', 'Flash light'],
        'Flash before ready',
        'The receiver publishes readiness before the sender proceeds.',
        {
          hint: 'What observation gives permission to flash?',
          guide:
            'Draw separate lines for the beacon and the sender. Connect the readiness signal to the waiting action.',
        },
      ],
      [
        'Beacon relay',
        'A second signal arrives while the first is pending. Queue it, finish the first and send the second once.',
        ['Queue second', 'Accept first reply', 'Mark second pending', 'Send second'],
        'Drop second',
        'A queue preserves the new alert during the wait.',
        {
          hint: 'Where can the new alert wait while the first is active?',
          guide:
            'Keep separate entries for the active alert and the waiting alert. Free the active slot before reusing it.',
        },
      ],
      [
        'Old echo',
        'Alert 3 is active. Compare the old reply first, then accept the current one.',
        ['Read reply 2', 'Ignore stale reply', 'Read reply 3', 'Clear alert 3'],
        'Clear on reply 2',
        'Check the identifier before clearing state.',
        {
          hint: 'Which request is the reply about?',
          guide:
            'Write the active ID beside each incoming ID. Only a matching pair can close the request.',
        },
      ],
      [
        'One delivery',
        'An alert is repeated after delivery. Save its ID before receipt is acknowledged.',
        ['Deliver parcel', 'Record ID', 'Acknowledge', 'Ignore duplicate'],
        'Deliver duplicate',
        'The record distinguishes a retry from a new delivery.',
        {
          hint: 'How will you recognise this alert if it comes back?',
          guide:
            'Imagine losing the acknowledgement. What record must already exist when the retry arrives?',
        },
      ],
      [
        'Reset the stage',
        'Stop a loop, reset the counter and start a new show on a clean stage.',
        ['Stop old script', 'Clear counter', 'Show ready', 'Start new script'],
        'Run both loops',
        'Leaving the first loop active causes double updates.',
        {
          hint: 'Could the old loop still change a freshly reset counter?',
          guide:
            'Draw the lifetime of each loop. Find a moment with neither loop running for the reset.',
        },
      ],
      [
        'Two listeners',
        'Both boats must confirm. Blue answers first. Wait for both before closing.',
        ['Broadcast', 'Record blue', 'Record red', 'Close event'],
        'Close after blue',
        'The completion condition needs two distinct replies.',
        {
          hint: 'Whose reply is still missing after Blue answers?',
          guide:
            'Give each boat a checkbox. Only close the event when every distinct boat has checked in.',
        },
      ],
    ],
  ),
]
