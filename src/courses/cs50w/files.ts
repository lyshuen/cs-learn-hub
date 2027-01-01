import { script } from '../../engine/sql/script'
import { cart, coffee, paper, quay, ferry } from './designs'
import { trips } from './missions/launch'
import { commissionFor, reference } from './catalog'
import type { Files } from './projects'

const form = (ferry: boolean) => `<main>
  <small>${ferry ? 'Passenger desk' : 'My harbour guide'}</small>
  <h1>${ferry ? 'Ferry finder' : 'An afternoon out'}</h1>
  <label for="field">${ferry ? 'Group size' : 'My budget in coins'}</label>
  <input id="field" value="${ferry ? '3' : '8'}">
  <button id="send">${ferry ? 'Find boats' : 'Find activities'}</button>
  <output id="reply">Try a search</output>
</main>`

const formStyle = `label { display: block; margin-bottom: 5px; }
input {
  width: 5em; font: inherit; padding: 8px;
  border: 1px solid #7675ac; border-radius: 8px;
}
output { white-space: pre-line; }
body { background: #e0f9ef; }`

const playground: Files = {
  'index.html': `<main>
  <small>Signal station</small>
  <h1>Send a greeting</h1>
  <label for="name">Boat name</label>
  <input id="name" value="Kite">
  <button id="wave">Wave</button>
  <output id="message">Ready on the pier</output>
</main>`,
  'style.css': `${formStyle}
body { background: #ffeac1; }
button { background: #9f3645; }`,
  'main.js': `const boat = document.querySelector("#name");
const message = document.querySelector("#message");
const wave = document.querySelector("#wave");

wave.addEventListener("click", () => {
  message.textContent = "Welcome, " + boat.value + "!";
});`,
}

export const independent: Files = {
  'index.html': form(false),
  'style.css': formStyle,
  'main.js': `function describe(rows) {
  if (!rows.length) return "Try a bigger budget";
  return rows.map(row => row[0] + " · " + row[1] + " coins").join("\\n");
}`,
  'view.py': `def validate(raw):
    if raw.isascii() and raw.isdigit():
        return int(raw)
    return None`,
  'query.sql': `SELECT name, price FROM activities
WHERE price <= :value
ORDER BY price, name;`,
  'data.sql': `CREATE TABLE activities (name TEXT, price INTEGER);
INSERT INTO activities VALUES
  ('Ferry ride', 5),
  ('Pottery lesson', 12),
  ('Lighthouse tour', 8),
  ('Garden walk', 2);`,
  'brief.txt': `Who will use my app?
Visitors with a few spare hours.

What decision will it help them make?
Find an activity within their budget.

How will I check it?
Try 8, a small budget of 1 and an empty field.
Add another activity and check the order again.`,
}
export const appRoute = (slug: string) => (slug === 'launch' ? '/sailings/' : '/search/')
export const viewName = (slug: string) => (slug === 'launch' ? 'party' : 'validate')
export const fullStack = (slug: string) => slug === 'own' || slug === 'launch'

export function projectFiles(slug: string, solutions: ReadonlyMap<string, string>) {
  if (slug === 'own') return { ...independent }
  if (slug === 'playground') return { ...playground }
  const { deliveries } = commissionFor(slug)
  const files: Files = {}
  for (const { lesson, ticket: t, file: name } of deliveries) {
    files[name] = solutions.get(reference(lesson.id, t)) ?? t.starter
  }
  if (slug === 'basket')
    Object.assign(files, { 'index.html': cart.html, 'style.css': cart.css.slice(paper.length) })
  if (slug === 'dashboard')
    files['index.html'] = ferry.replace('</main>', quay.html.slice(quay.html.indexOf('<p id=')))
  if (slug === 'launch')
    Object.assign(files, {
      'index.html': form(true),
      'style.css': formStyle,
      'main.js': `function describe(rows) {
  if (!rows.length) return "No boats available";
  return rows.map(row => row[0] + " at " + row[1] + ":00 · " + row[2] + " seats").join("\\n");
}`,
      'data.sql': script(trips, '').trim(),
    })
  return files
}

export function design(slug: string, files: Files) {
  return { html: files['index.html'], css: `${slug === 'cafe' ? coffee : paper}\n${files['style.css']}` }
}
