import type { Actor, Project } from './blocks'

// Each row is a fresh, editable investigation. Deliberate bugs match the lesson prompts.
// Split only the first space so labels and Scratch key names survive unchanged.
function actor(
  name: string,
  shape: number,
  script = '',
  x = 0,
  y = 0,
  size = 100,
  visible = true,
): Actor {
  return {
    name,
    shape,
    x,
    y,
    size,
    visible,
    direction: 90,
    blocks: script
      ? script.split('|').map((line): [string, string] => {
          const space = line.indexOf(' ')
          return space === -1 ? [line, ''] : [line.slice(0, space), line.slice(space + 1)]
        })
      : [],
  }
}
type Fixture = [title: string, cast: Actor[], stage?: string, scene?: number, notes?: string]

const steer = 'key right arrow|dx 20|key left arrow|dx -20|key up arrow|dy 20|key down arrow|dy -20'
const patrol = 'flag|forever|move 4|bounce|end'
const burst = 'repeat 3|next|wait 0.3|next|wait 0.3|end'
const pickup = 'flag|forever|if touch Pilot|change score,1|end|end'
const arrival = 'if touch Dock|say timer|end'
const flight = 'move 30|turn 120|move 30'

const fixtures: Fixture[] = [
  // Sprites
  ['First flight', [actor('Kite', 1, 'flag|move 20', -90, 60), actor('Buoy', 3, '', 100, -50)]],
  ['Face the breeze', [actor('Kite', 1, 'flag|point -90', -90, 40), actor('Buoy', 3, '', 90, 0)]],
  [
    'Wind indicators',
    [actor('Windsock', 1, 'click|next', -75, 50), actor('Flag', 3, 'click|dx 20', 75, 50)],
  ],
  [
    'Painted sky',
    [actor('Kite', 1, 'flag|glide 120,90,2', -110, 40)],
    'click|scene 3',
    2,
    'Click the sky and then run again. Compare the backdrop with the moving costume.',
  ],
  ['Wind Watch', [actor('Boat', 2, '', -90, -60), actor('Kite', 1, 'click|next', 30, 90)], '', 2],
  [
    'Missing buoy',
    [
      actor('Boat', 2, '', -120, -60),
      actor('Kite', 1, '', 0, 90),
      actor('Buoy', 3, '', 95, -45, 100, false),
    ],
    '',
    3,
  ],
  // Functions
  ['Quarter turn', [actor('Beacon', 3, 'flag|point 90|move 30|turn 90')]],
  ['Read the stack', [actor('Courier', 2, 'flag|x random(-150,150)|y random(-90,90)|turn 90|move 20')]],
  ['Across the bay', [actor('Ferry', 2, 'flag|go -80,0|go 80,0')]],
  ['Quick goodbye', [actor('Guide', 1, 'flag|hide|costume 1|say Hi|say Bye', -90, 0)]],
  ['Two cues', [actor('Bell', 3, 'flag|startSound|startSound|next')]],
  ['Pen lift', [actor('Pen', 1, 'flag|clear|penDown|move 80|penUp|move 80', -100, 0)]],
  [
    'Beacon Arrival',
    [actor('Courier', 2, 'flag|glide 85,-40,2|next|wait 1', -150, -40), actor('Beacon', 3, '', 145, 40)],
  ],
  [
    'Unheard arrival',
    [
      actor('Courier', 2, 'flag|hide|glide 85,-40,2|say Arrived|say Farewell', -150, -40),
      actor('Beacon', 3, 'sound', 145, 40),
    ],
  ],
  // Events
  [
    'Twin lights',
    [
      actor('Port', 3, 'flag|hide|wait 1|show', -100, 40),
      actor('Starboard', 3, 'flag|hide|wait 1|show', 100, 40),
    ],
    '',
    3,
  ],
  [
    'Sound pads',
    [actor('Left', 1, 'click|sound|next', -100), actor('Right', 3, 'click|sound|next', 100)],
  ],
  ['Reversed rudder', [actor('Pilot', 2, 'key left arrow|dx 10|key down arrow|dy -10')]],
  ['Three scales', [actor('Kite', 1, 'key 1|size 50|key 2|grow 50|key 3|size 100')]],
  [
    'Cross the threshold',
    [actor('Signal', 3, 'flag|resetTimer|above 3|grow 20|key space|resetTimer')],
    '',
    1,
    'Use a three-second threshold instead of a microphone. Press space to let the timer cross again.',
  ],
  [
    'Dusk reply',
    [actor('Guide', 1, 'backdrop 2|say Hello!')],
    'flag|wait 2|scene 3',
    1,
    'Noon is scene 2 and Dusk is scene 3.',
  ],
  [
    'Parcel Pilot',
    [
      actor('Parcel', 1, 'key right arrow|dx 20|key up arrow|dy 20', 0, 0, 35),
      actor('Stop A', 3, '', 20, 0, 25),
      actor('Stop B', 3, '', 20, 20, 25),
    ],
  ],
  [
    'Drifting scenery',
    [
      actor('Pilot', 2, 'key left arrow|dx 10', 0, -50),
      actor('Prop', 3, 'flag|dx 10|key left arrow|dx 10', -110, 65),
    ],
  ],
  // Values
  ['Frozen label', [actor('Guide', 1, 'flag|dx 10|say 8', 8, 0)]],
  ['Steps to scale', [actor('Walker', 3, 'flag|move size / 10|say x', 0, 0, 50)]],
  ['Two coordinates', [actor('Guide', 1, 'flag|say join(x,y)', 12, 3)]],
  [
    'Spin twice',
    [
      actor(
        'Spinner',
        1,
        'flag|resetTimer|point random(0,90)|speak direction,1|point random(0,90)|say direction',
      ),
    ],
  ],
  ['Last answer', [actor('Pilot', 2, 'flag|ask Which x?|ask Which y?|x answer|y answer')]],
  ['Sails and skies', [actor('Sail', 2, 'flag|ask Choose pose 1 or 2|scene answer')]],
  ['Talking Postcard', [actor('Guide', 1, 'flag|ask Where are you headed?|say Welcome Bay', -80, 0)]],
  [
    'Lost island',
    [actor('Guide', 1, 'flag|ask Which island?|ask Which boat?|say join(answer,answer)', -80, 0)],
  ],
  // Conditions
  ['Hover label', [actor('Buoy', 3, 'key space|if touch _mouse_|say Safe water|end')]],
  [
    'Which contact?',
    [
      actor('Ferry', 2, 'flag|if touch Buoy|say Found it|end'),
      actor('Parcel', 1, '', 10, 0, 50),
      actor('Buoy', 3, '', 150, 0),
    ],
  ],
  [
    'Colour crossing',
    [
      actor('Rover', 2, 'flag|repeat 60|move 4|if touch #880000|say Crossing|end|end', -120, 0),
      actor('Marker', 3, 'flag|costume 2'),
    ],
    '',
    1,
    'The orange marker uses #fa704c. Compare it to the sensor value.',
  ],
  ['Lantern size', [actor('Lantern', 3, 'flag|size 100|click|grow 15|if size = 120|next|end')]],
  [
    'Sea level',
    [actor('Gauge', 1, 'flag|ask What temperature?|if answer > 0|say Above|else|say Below|end')],
  ],
  [
    'Race clock',
    [
      actor(
        'Racer',
        2,
        'flag|resetTimer|key right arrow|dx 20|if edge|if timer < 5|say Fast|else|say Slow|end|end',
        -180,
        0,
      ),
    ],
  ],
  [
    'Wall crossing',
    [
      actor('Pilot', 2, 'key right arrow|dx 20|if touch Wall|x -10|end', -10, 0, 10),
      actor('Wall', 3, '', 0, 0, 10),
    ],
  ],
  [
    'Tide Gate',
    [
      actor(
        'Guide',
        1,
        'flag|ask Cargo or passenger?|if answer = cargo|speak Freight,2|else|speak Ferry,2|end|ask Calm or storm?|if answer = storm|say Stay ashore|end',
      ),
    ],
  ],
  [
    'Empty ticket',
    [
      actor(
        'Guide',
        1,
        'if answer = storm|say Stay ashore|end|flag|ask Cargo or passenger?|if answer = cargo|say Freight|else|say Passenger|end',
      ),
    ],
  ],
  // Loops
  ['Endless sweep', [actor('Beacon', 3, 'flag|forever|move 5|end', -140, 40)]],
  ['Upright patrol', [actor('Guard', 2, patrol)]],
  ['Wing beats', [actor('Bird', 1, 'flag|forever|move 3|next|bounce|end', -120, 70)]],
  ['Chase the pointer', [actor('Guide', 2, 'flag|facePointer|forever|move 4|end')]],
  ['Approach warning', [actor('Station', 3, 'flag|if distance < 100|say Near|end', -105, -65)]],
  ['Three flashes', [actor('Lantern', 3, 'flag|repeat 3|next|wait 0.3|next|speak Done,1|end')]],
  [
    'Growing marker',
    [actor('Marker', 3, 'flag|size 100|until size = 200|grow 10|wait 0.15|end|say Finished')],
  ],
  [
    'Lantern Parade',
    [actor('Float', 2, patrol, -150, -55), actor('Signal', 3, `flag|${burst}`, 100, 70)],
    '',
    3,
  ],
  [
    'Stale lights',
    [
      actor('Port', 3, 'flag|repeat 1|wait 0.5|next|end', -90),
      actor('Starboard', 3, 'flag|repeat 1|wait 0.5|next|end', 90),
    ],
    '',
    3,
  ],
  // Variables
  ['Visitor counter', [actor('Gate', 1, 'click|set score,0|change score,1|say score')]],
  [
    'Shared count',
    [actor('A', 1, 'click|change score,1|say score', -100), actor('B', 3, 'click|say score', 100)],
    'flag|set score,0',
    1,
    'Click A twice, then B. Compare this shared score to a sprite-only variable in Scratch.',
  ],
  ['Sticky pickup', [actor('Star', 3, pickup, 80, 0), actor('Pilot', 2, steer)], 'flag|set score,0'],
  [
    'Third point',
    [actor('Pilot', 2, 'flag|set score,2|click|change score,1|if score = 3|scene 3|say Victory!|end')],
  ],
  [
    'Rebound',
    [
      actor(
        'Ball',
        3,
        'flag|set speed,-6|repeat 10|dy speed|end|set speed,speed * -1|change speed,-2|repeat 10|dy speed|end|say speed',
        0,
        70,
      ),
    ],
  ],
  [
    'Live zoom',
    [
      actor(
        'Sail',
        2,
        'flag|set score,100|size score|key up arrow|if score < 150|change score,10|end|key down arrow|if score > 50|change score,-10|end',
      ),
    ],
    '',
    1,
    'The arrow keys simulate a bounded slider. Watch score and size separately.',
  ],
  [
    'Spiral',
    [
      actor(
        'Pen',
        1,
        'flag|set speed,1|penDown|repeat 75|move speed|turn 15|change speed,0.5|end|penUp',
        0,
        0,
        35,
      ),
    ],
  ],
  [
    'Harbour Salvage',
    [
      actor('Pilot', 2, steer, -100, 0),
      actor(
        'Marker',
        3,
        'flag|forever|if touch Pilot|x random(-160,160)|y random(-100,100)|end|end',
        80,
        0,
      ),
      actor('Board', 1, 'flag|say Score 0', -175, 120, 50),
    ],
  ],
  [
    'Double awards',
    [actor('Star', 3, `${pickup}|${pickup}`, 80, 0), actor('Pilot', 2, steer)],
    'flag|forever|set score,0|end',
  ],
  // Abstraction
  [
    'Missing route',
    [
      actor(
        'Ferry',
        2,
        'key left arrow|dx -20|' +
          arrival +
          '|key right arrow|dx 20|' +
          arrival +
          '|key up arrow|dy 20|' +
          arrival +
          '|key down arrow|dy -20',
      ),
      actor('Dock', 3, '', 0, -100),
    ],
  ],
  [
    'Name the check',
    [
      actor(
        'Ferry',
        2,
        `key right arrow|dx 20|call arrival|key left arrow|dx -20|${arrival}|define arrival`,
      ),
      actor('Dock', 3, '', 100, 0),
    ],
  ],
  [
    'One clock',
    [
      actor(
        'Ferry',
        2,
        'key left arrow|dx -20|call arrival|key right arrow|dx 20|call arrival|key up arrow|dy 20|call arrival|key down arrow|dy -20|call arrival|define arrival|if touch Dock|say round|end',
      ),
      actor('Dock', 3, '', 100, 0),
    ],
  ],
  [
    'Signal phases',
    [
      actor(
        'Signal',
        3,
        'flag|call expand|wait 1|call shrink|define expand|grow 20|define shrink|grow -20',
      ),
    ],
  ],
  [
    'Pulse count',
    [
      actor(
        'Signal',
        3,
        'flag|size 50|click|call pulse,4,1|define pulse|repeat count|grow 5|wait 0.2|end',
      ),
    ],
  ],
  [
    'Dress and travel',
    [
      actor(
        'Courier',
        2,
        'flag|call dress,0,2|click|call dress,5,1|define dress|costume outfit|repeat count|move 10|wait 0.2|end',
        -120,
        0,
      ),
    ],
  ],
  ['Refit the flight', [actor('Kite', 1, `click|${flight}|key space|${flight}`)]],
  [
    'Stale route',
    [
      actor(
        'Guide',
        1,
        'key left arrow|call label|next|key right arrow|say Old label|define label|say Revised label',
      ),
    ],
  ],
  // Building from Scratch
  [
    'Missed cue',
    [
      actor('Narrator', 1, 'flag|speak Ready,2|broadcast sail', -100, 70),
      actor('Pilot', 2, 'receive sails|move 60', -100, -60),
    ],
  ],
  [
    'Lift controls',
    [
      actor('Up', 1, 'click|broadcast rise', -135, 70),
      actor('Down', 3, 'click|broadcast rise', -135, -70),
      actor('Lift', 2, 'receive rise|dy 10|receive fall|dy -10', 95, 0),
    ],
  ],
  [
    'Gather the crew',
    [
      actor('Boat A', 2, 'receive meet|facePointer|glide mouseX,mouseY,1', -130, 30),
      actor('Boat B', 2, '', 130, 30),
    ],
    'click|broadcast meet',
  ],
  ['Drifting source', [actor('Star', 3, 'flag|clone|clone|glide 140,80,2', -120, -80)]],
  [
    'Hidden launch',
    [
      actor(
        'Light',
        3,
        'flag|set lives,3|set score,0|hide|wait 2|broadcast launch|receive launch|clone|cloneStart|glide 90,-80,2',
        -90,
        80,
      ),
      actor('Pilot', 2, 'flag|speak Catch the light,2', 0, -100),
    ],
  ],
  [
    'One delivery',
    [
      actor(
        'Light',
        3,
        'flag|hide|clone|cloneStart|show|forever|if touch Boat|change score,1|end|if edge|change lives,-1|end|end',
        230,
        0,
      ),
      actor('Boat', 2, steer, 210, 0),
    ],
    'flag|set score,0|set lives,3',
  ],
  [
    'Last life',
    [
      actor(
        'Light',
        3,
        'flag|set lives,3|hide|forever|clone|wait 1|end|cloneStart|show|glide 0,-145,1|change lives,-1|delete',
        0,
        140,
      ),
      actor('Guide', 1, 'flag|wait 0.1|until lives < 1|wait 0.1|end|say Game over', -110, 40),
    ],
  ],
  [
    'Lantern Relay',
    [
      actor(
        'Lantern',
        3,
        'receive play|hide|clone|cloneStart|glide 0,-80,2|call delivery|delete|define delivery|if touch Pilot|change score,1|end',
        0,
        125,
      ),
      actor('Pilot', 2, steer, -120, -80),
      actor('Guide', 1, 'flag|set score,0|scene 2|speak Ready,1|broadcast play', -150, 90),
    ],
  ],
  [
    'Two launchers',
    [
      actor(
        'Light',
        3,
        'receive launch|hide|clone|receive launch|clone|cloneStart|show|x random(-120,120)|glide 0,-90,2|change score,1|delete',
        0,
        120,
      ),
      actor('Guide', 1, 'flag|broadcast launch', -145, 40),
    ],
  ],
  // Final project rehearsals. Use independent examples so exploring a checkpoint never edits the previous one.
  [
    'Tour sketch',
    [
      actor('Guide', 1, 'flag|set score,0|click|change score,1|say score', -110, 50),
      actor('Boat', 2, 'flag|clone|cloneStart|glide 130,-80,2', -90, -80),
    ],
  ],
  [
    'Reset the opening',
    [
      actor('Guide', 1, 'flag|go -120,70|click|scene 3|hide', -120, 70, 100, false),
      actor('Boat', 2, 'flag|go 20,-60', 20, -60),
      actor('Beacon', 3, 'flag|go 130,60', 130, 60),
    ],
  ],
  [
    'Visit boundary',
    [
      actor(
        'Guide',
        1,
        'flag|set score,3|until score > 3|wait 0.1|end|call celebrate|click|change score,1|define celebrate|say Welcome back!|next',
      ),
    ],
  ],
  [
    'Reusable launch',
    [
      actor('Buoy', 3, 'receive launch|hide|clone|cloneStart|show|glide 120,80,2|delete', -90, -90),
      actor('Guide', 1, 'click|broadcast launch', -120, 65),
    ],
  ],
  [
    'Audit rehearsal',
    [
      actor('Guide', 1, 'flag|set score,0|click|change score,1|broadcast visit', -130, 90),
      actor(
        'Boat',
        2,
        'receive visit|call sail|define sail|repeat 5|dx 10|end|if score > 2|scene 3|end',
        -130,
        -80,
      ),
      actor('Buoy', 3, 'clone|cloneStart|show|glide 0,140,1|delete', 140, 0),
    ],
  ],
  [
    'Export rehearsal',
    [
      actor('Guide', 1, 'flag|speak Test this copy,2|broadcast begin', -120, 90),
      actor('Boat', 2, 'receive begin|glide 130,-70,2', -130, -70),
      actor('Beacon', 3, 'click|next', 130, 60),
    ],
    '',
    1,
    'Practise reopening this small example. For submission use your own completed project.',
  ],
]

export function starter(n: number): Project {
  const fixture = fixtures[n - 1]
  if (!fixture) throw new RangeError('Unknown Scratch lesson')
  const [title, cast, stage = '', scene = 1, notes = prompts[n] ?? ''] = fixture
  return { title, scene, notes, actors: [actor('Stage', 1, stage), ...structuredClone(cast)] }
}

// Short replay experiments travel with the editable project, including when it is exported as a draft.
const prompts: Record<number, string> = {
  1: 'Run the kite, then give the buoy its own move. Which x values change?',
  2: 'Try leftRight before point. Compare the kite tail and heading on both runs.',
  3: 'Click each shape twice. One changes pose, the other changes position. Give the second shape its own pose change.',
  5: 'Give the new sprite its own job. Verify that moving it leaves both existing sprites in place.',
  6: 'Compare the actor list to the visible stage. Which actor is missing? Give it a separate starting position.',
  7: 'Record the final x, y and direction. Swap turn and move, then compare the new values.',
  8: 'Replay twice. The starting position changes. Does the order of the remaining actions change?',
  9: 'Leave the first go in place. Try glide with 80,0,2 in place of the second go.',
  10: 'First make the guide visible. Then swap the first say for speak and try Hi,2.',
  11: 'Both cues use the same chime here. Replace one startSound with sound and compare when the colour changes.',
  12: 'Watch where the stroke ends. Put penDown after the second move and add a third move.',
  13: 'Compare the chime before and after the glide. Which timing conveys arrival?',
  14: 'Find the sound on Beacon without an event. Give the courier a visible entrance, a timed greeting and a cue.',
  15: 'Increase only the wait on Starboard. Which light appears first?',
  16: 'Click each pad. Add an extra sound to the right pad for a two-beat response.',
  17: 'Press left once and note x. Press down once and note y. Correct the direction that disagrees with the key.',
  18: 'Press 1, 2, 2 and 3. Write down the size after each key press.',
  21: 'Try right and up. Return to the start by adding two more key handlers.',
  22: 'Press left once. Check both x values before changing the pilot or prop.',
  23: 'Replace the literal 8 with x. Change the starting position and compare both labels.',
  24: 'Try sizes 50, 100 and 150. Record the change in x for each.',
  25: 'Start with join(x,y). Try join(X ,x) and then display y separately.',
  26: 'Record both headings. Repeat five times. A pair of identical results is allowed.',
  27: 'Enter 4 then 9. Check both coordinates. Move the x setter before the second question and repeat.',
  28: 'Try 2 and watch the sky. Make the pose change instead, then ask separately for a scene from 1 to 3.',
  29: 'Type Pearl Port. Try a join that combines Welcome and the latest answer.',
  30: 'Type Pearl and Ferry. Show the first reply before the second question replaces it.',
  31: 'Press space with the pointer over the buoy and then away from it. Add a way to clear the previous label.',
  32: 'Switch the sensor from touch Buoy to touch Parcel. Move the parcel away and test again.',
  34: 'Click repeatedly and watch size. Compare increments of 15 and 10.',
  35: 'Test -1, 0 and 1. Decide which branch needs a second test.',
  36: 'Use the right arrow to reach the edge. Compare a quick crossing and one with a five-second pause.',
  37: 'Press right, then compare one step of 20 with ten steps of 2 that check contact after each move.',
  38: 'Test cargo and passenger with both calm and storm. Which decision controls the warning?',
  39: 'Send an empty answer, then cargo and passenger. Find the warning without a starting event.',
  40: 'Watch x at the edge. Add bounce inside the loop and check whether x changes direction.',
  41: 'Watch the sail on the return trip. Insert leftRight before the loop and compare.',
  42: 'Put a short wait after next. Try 0.1 and 0.4 seconds per pose.',
  43: 'Move the pointer after launch. Move facePointer inside the loop and try turning twice.',
  44: 'Approach the station after launch. Repeat the distance check and clear the warning on exit.',
  45: 'Count the Done messages. Move the timed message past end and compare.',
  46: 'Try an increment of 30. Stop if the loop misses 200. Compare with a condition of size > 199.',
  47: 'Wait until the third flash. Which actor keeps moving? Change just the burst count.',
  48: 'Run the flag twice. Compare the initial pose of each lamp before and after adding costume 1.',
  49: 'Click the gate three times. Which instruction must run once at the beginning?',
  51: 'Use the right arrow to reach the star. Watch score while stationary, then separate the actors after each pickup.',
  52: 'Click the boat once. Restart the flag. Do the score and scene both return to the opening?',
  53: 'This model simulates impact after ten downward steps. Try a speed of -1 and inspect the new vertical speed.',
  55: 'Restart after the last stroke. Restore the starting position, heading and pen state before drawing again.',
  56: 'Use arrows to collect the marker twice. Replace the static label with a running total.',
  57: 'Use arrows to reach the star. Trace all three writers to score before removing duplicates.',
  58: 'Move down to the dock. Compare that route with moving one step sideways while still touching the dock.',
  59: 'Press right until the ferry reaches the dock. Compare the empty definition with the test on the left route.',
  60: 'Move right to the dock. Change the shared time display and approach from another direction.',
  61: 'Time the peak. Swap the calls while keeping the pause in place.',
  62: 'Click to pulse four times. Change the count to zero, then two. Record the final size.',
  63: 'The flag passes zero steps and pose 2. Click to try five steps and pose 1.',
  64: 'Save a copy before refactoring. Compare a click with the space key from identical starting positions.',
  65: 'Press left and right. Compare the label after each key and find the copied wording.',
  66: 'Wait for the narrator to finish. Compare the sender and receiver spelling, then try a longer speech.',
  67: 'Click Up and Down in order. Compare the lift height before and after fixing the second cue.',
  68: 'Click empty stage space away from both boats. Keep the pointer still until the glide finishes.',
  69: 'Compare the clone counter with the number of visible stars after the glide.',
  70: 'After two seconds compare clone count with visible lights. Add show to the copy only.',
  71: 'Watch score and lives together. Decide which contact should win and retire the copy after one outcome.',
  72: 'Keep watching after Game over. Does the clone count reach zero and stay there?',
  73: 'Steer right six times while the lantern travels. Show the copy and inspect the score on delivery.',
  74: 'Watch the clone count immediately, then restart after two seconds. Compare score across both rounds.',
  75: 'Sketch three distinct roles. Give the missing actor an action of its own, then plan two visible scene changes.',
  76: 'The guide is hidden at the start. Restore the opening and test the guide click twice across restarts.',
  77: 'Watch score at three, then click the guide. Describe when the definition runs.',
  78: 'Click the guide twice before the first copy lands. Count the receivers, including any active copies.',
  79: 'Click the guide three times. Observe which actions happen, then inspect the detached clone instruction on Buoy.',
}
