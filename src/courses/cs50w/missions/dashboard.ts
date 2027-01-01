import { styleOf } from '../../../engine/web/preview/frame'
import { ferry, paper, quay } from '../designs'
import { ticket, type Brief } from '../model'
import { buttons, on, text } from './basket'

const board = buttons(quay)
const stop = "const pier = document.querySelector('#pier');\n"
const alert = "const warning = document.querySelector('#warning');\n"
const east = on('east', "pier.textContent = 'East pier';")
const west = on('west', "pier.textContent = 'West pier';")
const reset = on('reset', "pier.textContent = 'Next stop';")
const hide = on('east', 'warning.hidden = true;')
const show = on('west', 'warning.hidden = false;')
const flow = '.board { display: flex; }'
const column = '.board { display: flex; flex-direction: column; }'
function layout(
  id: string,
  title: string,
  prompt: string,
  start: string,
  end: string,
  hint: string,
  guide: string,
  why: string,
  verify: (s: CSSStyleDeclaration, w: number, d: Document) => boolean,
) {
  return ticket(id, title, prompt, start, end, hint, guide, why, {
    kind: 'css',
    html: ferry,
    css: paper,
    test: (d, w) => verify(styleOf(d, '.board'), w, d),
  })
}
export const dashboard: Brief = {
  topic: 'User interfaces',
  name: 'Live departures',
  client: 'Sam',
  reply: 'I can check either pier and get back to the starting view in one tap.',
  request: 'Passengers need to scan the board from the pier or check just one stop on a phone.',
  lessons: [
    {
      id: 'layout',
      title: 'Arrange the departures',
      question: 'How can one timetable adapt to a narrow screen?',
      keywords: 'CSS grid flexbox flex direction gap responsive media query UI user interfaces',
      outcome: 'Use layout rules and breakpoints to change a board’s geometry',
      misconception: 'Changing the order of elements in CSS also changes the reading order',
      note: 'The .board section holds three article elements. display: flex puts them in a row by default. display: grid lets you set columns with grid-template-columns. Switch between the phone and desktop to inspect the result.',
      takeaway:
        'Breakpoints change layout without duplicating the content. The DOM order remains the reading order.',
      deeper:
        'Grid describes rows and columns. Flexbox distributes space along an axis. When users zoom, a layout may need the same accommodation as a narrow screen.',
      bridge: 'Can you change just the selected pier without reloading the page?',
      follow: 'Replace a flexible row with two equal grid columns.',
      work: [
        layout(
          'row',
          'Lay out the times',
          'Give .board a flex row with 8px gaps between departures.',
          flow,
          '.board { display: flex; gap: 8px; }',
          'Spacing belongs to the container.',
          'Add gap: 8px inside the existing rule.',
          'A gap sets spacing between siblings without adding an outer margin.',
          (s) => s.display === 'flex' && s.flexDirection === 'row' && s.columnGap === '8px',
        ),
        layout(
          'vertical',
          'Build a vertical display',
          'Stack the flex items from top to bottom with a 12px gap.',
          flow,
          '.board { display: flex; flex-direction: column; gap: 12px; }',
          'Change the main axis.',
          'Set flex-direction to column and gap to 12px.',
          'The same items can flow down a narrow display.',
          (s) => s.display === 'flex' && s.flexDirection === 'column' && s.rowGap === '12px',
        ),
        layout(
          'switch',
          'Respond to the viewport',
          'Use a flex column at 480px or less and a row above it. Keep a 10px gap at all sizes.',
          flow,
          '.board { display: flex; gap: 10px; }\n@media (max-width: 480px) {\n  .board { flex-direction: column; }\n}',
          'Set a wide default first.',
          'Keep the gap in the base rule and override flex-direction inside a media query.',
          'Only the direction needs an override. The times stay in chronological order.',
          (s, w) =>
            s.display === 'flex' &&
            s.flexDirection === (w <= 480 ? 'column' : 'row') &&
            s.rowGap === '10px' &&
            s.columnGap === '10px',
        ),
        layout(
          'grid',
          'Pair the departures',
          'Use CSS grid with two equal columns on .board.',
          '.board { display: grid; }',
          '.board { display: grid; grid-template-columns: 1fr 1fr; }',
          'The unit fr divides available space.',
          'Define two 1fr tracks.',
          'The third departure starts a second row.',
          (s) => {
            const cols = s.gridTemplateColumns.split(' ')
            return (
              s.display === 'grid' &&
              cols.length === 2 &&
              Math.abs(parseFloat(cols[0]) - parseFloat(cols[1])) < 1
            )
          },
        ),
        layout(
          'wrap',
          'Allow a wrap',
          'Let a horizontal flex row continue onto a new line when it runs out of room.',
          flow,
          '.board { display: flex; flex-wrap: wrap; }',
          'A row can have more than one line.',
          'Set flex-wrap to wrap.',
          'Wrapping permits another line when items cannot fit.',
          (s) => s.display === 'flex' && s.flexDirection === 'row' && s.flexWrap === 'wrap',
        ),
        layout(
          'center',
          'Centre the departures',
          'Horizontally centre a column of flex items.',
          column,
          '.board { display: flex; flex-direction: column; align-items: center; }',
          'With a column, horizontal is the cross axis.',
          'Use align-items: center.',
          'Cross-axis alignment centres the individual items.',
          (s) => s.display === 'flex' && s.flexDirection === 'column' && s.alignItems === 'center',
        ),
        layout(
          'card',
          'Highlight only the first ride',
          'Set the first article’s font weight to 700. Leave the rest at 400.',
          'article { font-weight: 700; }',
          'article:first-child { font-weight: 700; }',
          'Limit the selector to the first sibling.',
          'Combine article with :first-child.',
          'The pseudo-class selects the first element without changing the content.',
          (_s, _w, d) =>
            Array.from(
              d.querySelectorAll('article'),
              (a) => d.defaultView?.getComputedStyle(a).fontWeight,
            ).join() === '700,400,400',
        ),
      ],
    },
    {
      id: 'state',
      title: 'Update a live board',
      question: 'How do you switch piers without refreshing the page?',
      keywords:
        'single page application state JavaScript DOM hidden render user interface event click reset',
      outcome: 'Keep the selected view and its status consistent across a sequence of events',
      misconception: 'A page must reload whenever the selection changes',
      note: 'Here the selected stop belongs to the browser. The labels have IDs #pier and #warning. Buttons are #east, #west and #reset. Run your script and click them in different orders. The preview uses the studio’s click model.',
      takeaway: 'Every state change should update the parts of the interface that depend on it.',
      deeper:
        'A real dashboard can fetch data in the background. Responses may arrive out of order. This exercise uses local data to isolate navigation and rendering. The portfolio traces a request one step at a time.',
      bridge: 'How can we test a bug that needs three clicks to appear?',
      follow: 'Changing the notice can be independent of changing the current pier.',
      work: [
        board(
          'east',
          'Show East',
          'Clicking East should put East pier in #pier. Do not change the initial label.',
          stop + on('west', "pier.textContent = 'East pier';"),
          stop + east,
          text('pier', [
            ['', 'Next stop'],
            ['east', 'East pier'],
            ['west', 'Next stop'],
          ]),
          'Look at which control is connected.',
          'Choose #east in the listener.',
          'The browser can change just one paragraph.',
        ),
        board(
          'switch',
          'Show either stop',
          'Let East and West show East pier and West pier respectively, even after switching back.',
          stop + east,
          `${stop + east}\n${west}`,
          text('pier', [
            ['east', 'East pier'],
            ['west', 'West pier'],
            ['east west east', 'East pier'],
            ['east west', 'West pier'],
          ]),
          'What happens on a return trip?',
          'Attach a second listener to #west.',
          'Both events change the same selected state.',
        ),
        board(
          'restore',
          'Offer a way home',
          'Display East pier or West pier on selection. Reset must restore Next stop after either selection.',
          `${stop}// Listen for all three clicks.`,
          stop + [east, west, reset].join('\n'),
          text('pier', [
            ['', 'Next stop'],
            ['west', 'West pier'],
            ['east', 'East pier'],
            ['west east reset', 'Next stop'],
            ['east reset west', 'West pier'],
            ['west reset', 'Next stop'],
          ]),
          'Try Reset after each possible route.',
          'Give #reset its own listener and restore the initial label.',
          'The reset works regardless of which stop came before it.',
        ),
        board(
          'fog',
          'Show the advisory',
          'Hide #warning on East and make it visible again on West.',
          alert + hide,
          `${alert + hide}\n${show}`,
          [
            { clicks: [], id: 'warning', hidden: false },
            { clicks: ['east'], id: 'warning', hidden: true },
            { clicks: ['east', 'west'], id: 'warning', hidden: false },
          ],
          'Hidden is a boolean property.',
          'Set hidden to false on West.',
          'Selection determines whether the alert is visible.',
        ),
        board(
          'toggle',
          'Toggle a single panel',
          'Make each Reset click reverse whether #warning is hidden.',
          alert + on('reset', 'warning.hidden = true;'),
          alert + on('reset', 'warning.hidden = !warning.hidden;'),
          [
            { clicks: [], id: 'warning', hidden: false },
            { clicks: ['reset'], id: 'warning', hidden: true },
            { clicks: ['reset', 'reset'], id: 'warning', hidden: false },
          ],
          'A second click must undo the first.',
          'Use ! with the current value.',
          'Negating a boolean switches it each time.',
        ),
        board(
          'status',
          'Show a route update',
          'Write Delayed into #warning on West and Clear on East.',
          alert,
          `${alert + on('west', "warning.textContent = 'Delayed';")}\n${on('east', "warning.textContent = 'Clear';")}`,
          text('warning', [
            ['west', 'Delayed'],
            ['west east', 'Clear'],
            ['east west', 'Delayed'],
          ]),
          'The alert is its own text element.',
          'Update warning.textContent in both click listeners.',
          'The alert follows the most recent selection.',
        ),
        board(
          'disable',
          'Suspend West service',
          'Make East disable the West button. Reset should enable it again.',
          "const west = document.querySelector('#west');",
          `const west = document.querySelector('#west');\n${on('east', 'west.disabled = true;')}\n${on('reset', 'west.disabled = false;')}`,
          [
            { clicks: [], id: 'west', disabled: false },
            { clicks: ['east'], id: 'west', disabled: true },
            { clicks: ['east', 'reset'], id: 'west', disabled: false },
          ],
          'Change the target button from the other two handlers.',
          'Assign a boolean to west.disabled.',
          'Reset reopens a route without replacing the button.',
        ),
      ],
    },
  ],
}
