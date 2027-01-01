import { webCheck } from '../../engine/web/grade'
import type { ButtonLab, PageLab } from '../../engine/web/model'
import { editable, type Station } from './model'

function task(
  title: string,
  prompt: string,
  lab: PageLab | ButtonLab,
  starter: string,
  example: string,
  hint: string,
  why: string,
): Station {
  return {
    title,
    prompt,
    why,
    hint,
    work: { kind: 'web', lab },
    exercise: { starter, example, valid: editable, live: webCheck(lab, why, hint) },
  }
}
const css =
  'body { margin:0; color:#162640; background:#dbfbef; font:16px system-ui } main {padding:12px} [data-local-link] {color:#004991;text-decoration:underline}'
export const practicals: Record<string, Station> = {
  'cs50x-pages': task(
    'Complete index.html',
    'In main add a nav link named Trips to trips.html and label the city input City. Use for and id. The other page links back to index.html. Links are inert in preview.',
    {
      kind: 'html',
      html: '',
      css,
      test: (doc) => {
        const link = doc.querySelector('main nav a[data-local-link="trips.html"]')
        return (
          link?.textContent?.trim() === 'Trips' &&
          !!doc.querySelector('main input#city') &&
          doc.querySelector('main label[for="city"]')?.textContent?.trim() === 'City'
        )
      },
    },
    '<main>\n  <input id="city">\n</main>',
    '<main>\n  <nav><a href="trips.html">Trips</a></nav>\n  <label for="city">City</label>\n  <input id="city">\n</main>',
    'Use a relative href inside nav.',
    'The filename points to a sibling and the label names the input.',
  ),
  'cs50x-input-rule': task(
    'Build a passenger rule',
    'Make #seats a required number from 2 through 6. We try a blank, both limits, a middle value and values outside the range.',
    {
      kind: 'html',
      html: '',
      css,
      test: (doc) => {
        const input = doc.querySelector<HTMLInputElement>('input#seats')
        if (input?.type !== 'number' || input.disabled) return false
        return ['', '1', '2', '4', '6', '7'].every((v) => {
          input.value = v
          return input.checkValidity() === ['2', '4', '6'].includes(v)
        })
      },
    },
    '<label for="seats">Seats</label>\n<input id="seats">',
    '<label for="seats">Seats</label>\n<input id="seats" type="number" required min="2" max="6">',
    'Set min, max and required on the input.',
    'Both endpoints work. Repeat these checks on the server for direct submissions.',
  ),
  'cs50x-fluid': task(
    'Override the framework',
    'The supplied .card is 600px wide. Fill the viewport up to 480px and cap there. Try Compare.',
    {
      kind: 'css',
      html: '<section class="card">Ferry times</section>',
      css: `${css}.card {width:600px;background:#ffca76}`,
      test: (doc, w) => doc.querySelector('.card')?.getBoundingClientRect().width === Math.min(480, w),
    },
    '.card {\n\n}',
    '.card { width:100%; max-width:480px; }',
    'Combine a percentage width with a pixel cap.',
    'The later class rule replaces the fixed width and the maximum protects wide screens.',
  ),
  'cs50x-selections': task(
    'Undo a selection',
    'Each #add click appends A. #undo removes the newest choice if present. Show choices joined by commas in #list or None when empty. Use click listeners.',
    {
      kind: 'dom',
      html: '<button id="add">Add A</button><button id="undo">Undo</button><output id="list">None</output>',
      css,
      trials: [
        [],
        ['undo'],
        ['add'],
        ['add', 'add'],
        ['add', 'undo'],
        ['add', 'add', 'add', 'undo'],
        ['add', 'add', 'undo', 'undo', 'add'],
      ].map((clicks) => ({
        clicks,
        id: 'list',
        text:
          Array(clicks.reduce((n, id) => (id === 'add' ? n + 1 : Math.max(0, n - 1)), 0))
            .fill('A')
            .join(',') || 'None',
      })),
    },
    'const items = [];\nconst list = document.querySelector("#list");\n',
    `const items = [];
function render() {
  document.querySelector("#list").textContent = items.join(",") || "None";
}
document.querySelector("#add").addEventListener("click", () => { items.push("A"); render(); });
document.querySelector("#undo").addEventListener("click", () => { items.pop(); render(); });`,
    'Call the same render function after push and pop.',
    'A single rendering rule handles the empty list and repeated clicks.',
  ),
}
