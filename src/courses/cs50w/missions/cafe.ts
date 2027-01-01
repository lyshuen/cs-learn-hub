import { element, styleOf } from '../../../engine/web/preview/frame'
import { ticket, type Brief } from '../model'
import { coffee, menu } from '../designs'

function html(
  id: string,
  title: string,
  prompt: string,
  starter: string,
  answer: string,
  hint: string,
  guide: string,
  why: string,
  test: (doc: Document) => boolean,
) {
  return ticket(id, title, prompt, starter, answer, hint, guide, why, {
    kind: 'html',
    html: '',
    css: coffee,
    test,
  })
}
function css(
  id: string,
  title: string,
  prompt: string,
  starter: string,
  answer: string,
  hint: string,
  guide: string,
  why: string,
  test: (s: CSSStyleDeclaration, d: Document, w: number) => boolean,
  selector = 'button',
) {
  return ticket(id, title, prompt, starter, answer, hint, guide, why, {
    kind: 'css',
    html: menu,
    css: coffee,
    test: (doc, w) => {
      return test(styleOf(doc, selector), doc, w)
    },
  })
}
function fits(d: Document) {
  const b = element(d, 'button').getBoundingClientRect(),
    main = element(d, 'main').getBoundingClientRect()
  return (
    b.width > 40 &&
    b.height > 15 &&
    b.left >= main.left &&
    b.right <= main.right &&
    d.documentElement.scrollWidth <= d.documentElement.clientWidth
  )
}
const first = menu.replace('<h1>Harbour Café</h1>', '<p>Harbour Café</p>')
const heading = (d: Document, s: string, v: string) =>
  d.querySelectorAll(s).length === 1 && d.querySelector(s)?.textContent?.trim() === v

export const cafe: Brief = {
  topic: 'HTML and CSS',
  name: 'Harbour Café',
  client: 'Maya',
  reply: 'I can reach the order button on my phone without scrolling sideways.',
  request: 'Can you make my menu easy to read and order from, even on a small phone?',
  lessons: [
    {
      id: 'menu',
      title: 'Give the menu structure',
      question: 'How can a browser tell a heading from a line of text?',
      keywords:
        'HTML semantic elements head body markup tags headings buttons navigation labels accessibility list form',
      outcome: 'Choose HTML elements for their meaning and nest related content',
      misconception: 'Large or bold text automatically becomes a heading',
      note: 'HTML tags describe a job. <p> starts a paragraph and </p> ends it. Use <h1> for a page title. Edit a tag pair and watch the menu change.',
      takeaway: 'Headings describe structure. A real button has keyboard behaviour built in.',
      deeper:
        'A heading helps people navigate by section. Styling a paragraph to look like a heading does not give it that role. The preview supports a small set of page elements.',
      bridge: 'Can customers still reach the button on a phone?',
      follow: 'Help a second client label a different control.',
      work: [
        html(
          'sign',
          'Hang the café sign',
          'Change both p tags around Harbour Café to h1 tags. Keep the breakfast and the order button.',
          first,
          menu,
          'Look at the line with the café name.',
          'Replace its opening tag with <h1> and its closing tag with </h1>.',
          'One level-one heading identifies the menu. The other paragraph still describes the meal.',
          (d) =>
            heading(d, 'main h1', 'Harbour Café') &&
            heading(d, 'main p', 'Toast and tea · $5') &&
            heading(d, 'main button', 'Order breakfast'),
        ),
        html(
          'special',
          'Add a section',
          'Inside main, put the heading Lunch at level two immediately before the soup paragraph.',
          '<main><h1>Menu</h1>\n  <p>Soup</p>\n</main>',
          '<main><h1>Menu</h1>\n  <h2>Lunch</h2>\n  <p>Soup</p>\n</main>',
          'Menu already names the whole page.',
          'Insert <h2>Lunch</h2> above the paragraph.',
          'A level-two heading marks a section inside the main topic.',
          (d) =>
            heading(d, 'main h1', 'Menu') &&
            heading(d, 'main h2', 'Lunch') &&
            heading(d, 'main h2 + p', 'Soup'),
        ),
        html(
          'order',
          'Open the order counter',
          'Build a main area with Harbour Café as the page heading, a level-two heading Breakfast immediately before the paragraph Toast and tea · $5 and an enabled button labelled Order breakfast.',
          '<main>\n  <p>Harbour Café</p>\n  <p>Toast and tea · $5</p>\n  <strong>Order breakfast</strong>\n</main>',
          menu
            .replace('  <small>Open daily • Pier 6</small>\n', '')
            .replace('<p>Toast', '<h2>Breakfast</h2>\n  <p>Toast'),
          'Look at the job of each line.',
          'Use h1 for the café, h2 for Breakfast, p for the meal and button for the action.',
          'The menu now has a navigable heading and a focusable control. It can be styled next.',
          (d) =>
            heading(d, 'main h1', 'Harbour Café') &&
            heading(d, 'main h2', 'Breakfast') &&
            heading(d, 'main h2 + p', 'Toast and tea · $5') &&
            heading(d, 'main button:not([disabled])', 'Order breakfast'),
        ),
        html(
          'label',
          'Name the pickup box',
          'Link a Pickup label to the existing input with id dock. Use the label’s for attribute.',
          '<label>Pickup</label>\n<input id="dock">',
          '<label for="dock">Pickup</label>\n<input id="dock">',
          'The label needs a target.',
          'Match for to the input id.',
          'Selecting a linked label focuses the field.',
          (d) => heading(d, 'label[for="dock"]', 'Pickup') && !!d.querySelector('input#dock'),
        ),
        html(
          'list',
          'List two drinks',
          'Make one unordered list with Tea and Cocoa as separate items in that order.',
          '<p>Tea</p><p>Cocoa</p>',
          '<ul><li>Tea</li><li>Cocoa</li></ul>',
          'Each drink needs its own list item.',
          'Put two li elements inside ul.',
          'An unordered list identifies the drinks as members of one group.',
          (d) =>
            Array.from(d.querySelectorAll('ul > li'), (e) => e.textContent?.trim()).join('|') ===
            'Tea|Cocoa',
        ),
        html(
          'time',
          'Show closing time',
          'Write Closes at 6 pm in one paragraph. Use strong for just 6 pm.',
          '<p>Closes at 6 pm</p>',
          '<p>Closes at <strong>6 pm</strong></p>',
          'Nest the important part.',
          'Wrap the time in <strong> and </strong>.',
          'The sentence remains a paragraph with one important phrase.',
          (d) => heading(d, 'p', 'Closes at 6 pm') && heading(d, 'p strong', '6 pm'),
        ),
        html(
          'sold',
          'Close a sold-out order',
          'Disable the Sold out button. Keep the Buy tea button available.',
          '<button>Sold out</button>\n<button>Buy tea</button>',
          '<button disabled>Sold out</button>\n<button>Buy tea</button>',
          'One button still needs to work.',
          'Put disabled in the first opening tag only.',
          'A boolean attribute disables the control by being present.',
          (d) =>
            heading(d, 'button[disabled]', 'Sold out') &&
            heading(d, 'button:not([disabled])', 'Buy tea'),
        ),
      ],
    },
    {
      id: 'mobile',
      title: 'Fit the order button',
      question: 'Why does the order button run off a phone screen?',
      keywords:
        'style rules selectors cascade media queries responsive design width max-width padding layout CSS',
      outcome: 'Use relative dimensions and a breakpoint to fit a control at two sizes',
      misconception: 'A fixed pixel width fits every phone',
      note: 'CSS gives a selector a set of properties. button targets the order control. The page already has a theme. Preview a 320px phone and a 760px desktop. Width percentages use the available space inside main.',
      takeaway:
        'A relative width adapts to its container. A maximum width keeps a control readable on a larger screen.',
      deeper:
        'The preview uses border-box sizing. The width includes padding and borders. A media query tests the viewport, which can be wider than the content area.',
      bridge: 'How do you save a good version before making changes?',
      follow: 'Try a different way of adapting the same button.',
      work: [
        css(
          'fit',
          'Rescue the phone layout',
          'Set the button width to fill its container on both screens. Switch previews to see why 420px fails.',
          'button { width: 420px; }',
          'button { width: 100%; }',
          'The phone is only 320 pixels wide.',
          'Replace 420px with 100%.',
          'The button can now shrink with its container.',
          (s, d) => fits(d) && Math.abs(parseFloat(s.width) - (element(d, 'main').clientWidth - 44)) < 1,
        ),
        css(
          'space',
          'Give fingers room',
          'Set the button padding to 14px on top and bottom and 20px on both sides.',
          'button { padding: 20px 14px; }',
          'button { padding: 14px 20px; }',
          'The first value applies vertically.',
          'Write vertical padding before horizontal padding.',
          'Padding adds room inside the control without moving the label outside it.',
          (s) =>
            s.paddingTop === '14px' &&
            s.paddingBottom === '14px' &&
            s.paddingLeft === '20px' &&
            s.paddingRight === '20px',
        ),
        css(
          'cap',
          'Fit both counters',
          'Fill the available width on the phone. Limit the desktop button to exactly 360px. Keep it inside the menu at both sizes.',
          'button { width: 520px; }',
          'button { width: 100%; max-width: 360px; }',
          'The wide screen needs an upper bound.',
          'Use width: 100% with max-width: 360px.',
          'A percentage handles the small menu while the maximum caps the larger one.',
          (s, d) =>
            fits(d) &&
            Math.abs(parseFloat(s.width) - Math.min(360, element(d, 'main').clientWidth - 44)) < 1,
        ),
        css(
          'size',
          'Read the daily special',
          'Set the paragraph text to 20px on phones up to 480px wide and 18px on wider screens.',
          'p { font-size: 18px; }',
          'p { font-size: 18px; }\n@media (max-width: 480px) { p { font-size: 20px; } }',
          'Use the narrow screen as the exception.',
          'Place the override after the common rule inside @media (max-width: 480px).',
          'The later matching rule wins on small screens.',
          (s, _d, w) => s.fontSize === (w <= 480 ? '20px' : '18px'),
          'p',
        ),
        css(
          'corners',
          'Round the action',
          'Give every corner of the order button a radius of 16px.',
          'button { border-radius: 0; }',
          'button { border-radius: 16px; }',
          'The border can be rounded without changing padding.',
          'Set border-radius on button.',
          'A single radius value sets all four corners.',
          (s) => s.borderRadius === '16px',
        ),
        css(
          'align',
          'Move the title',
          'Centre the page heading. Leave the paragraph aligned to the left.',
          'main { text-align: center; }',
          'h1 { text-align: center; }',
          'Text alignment can pass down to children.',
          'Target h1 instead of main.',
          'A more focused selector avoids changing the other text.',
          (s, d) => s.textAlign === 'center' && ['left', 'start'].includes(styleOf(d, 'p').textAlign),
          'h1',
        ),
        css(
          'height',
          'Increase the target',
          'Set a minimum height of 52px on the button so it can still grow.',
          'button { height: 52px; }',
          'button { min-height: 52px; }',
          'A fixed height can clip longer labels.',
          'Replace height with min-height.',
          'A minimum leaves space for longer translations.',
          (s) => s.minHeight === '52px',
        ),
      ],
    },
  ],
}
