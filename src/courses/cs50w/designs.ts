import type { PageCode } from './model'

// The same client page is used for drawing, grading, remixing and exporting.
export const paper = `*{box-sizing:border-box}body{margin:0;background:#eff5ff;color:#192950;font:16px/1.45 system-ui,sans-serif}
main{padding:22px;margin:auto;max-width:640px}h1,h2,h3,p{margin:0 0 12px}
h1{font-size:27px;line-height:1.2} h2{font-size:20px}
button{font:inherit;font-weight:700;padding:9px 16px;background:#343281;border:0;color:white;border-radius:8px;cursor:pointer}
button:focus-visible{outline:3px solid #94400a;outline-offset:3px}
button:disabled{background:#575d75;cursor:default}
output{display:block;font-weight:bold;margin:14px 0}
article,li{margin:5px 0;padding:8px;border-radius:7px;background:white}
small{font-weight:bold;color:#493e93}
`
export const coffee = `${paper}body{background:#ffedbf;color:#49241f;border-top:22px dashed #b53929}
main{padding:22px}button{background:#992e24} h1{font: bold 32px Georgia,serif}
small{color:#883525} .price{font-weight:bold}`
export const menu = `<main>
  <small>Open daily • Pier 6</small>
  <h1>Harbour Café</h1>
  <p>Toast and tea · $5</p>
  <button>Order breakfast</button>
</main>`
export const ferry = `<main>
  <h1>Departures</h1>
  <section class="board">
    <article>09:10 · Pier 2</article>
    <article>11:20 · Pier 5</article>
    <article>14:30 · Pier 7</article>
  </section>
</main>`
export const cart: PageCode = {
  html: `<main>
  <small>West pier market</small>
  <h1>Peach basket</h1>
  <p>In your basket</p>
  <output id="count">0</output>
  <button id="add">Add</button>
  <button id="remove">Remove</button>
  <p id="note">Pick a peach</p>
</main>`,
  css: `${paper}body{background:#ffe4d9;color:#4e2439}button{background:#8a2f4d}#count{font-size:28px}#note{margin-top:12px}`,
}
export const quay: PageCode = {
  html: `<main>
  <small>Live board</small>
  <h1>Night ferry</h1>
  <p id="pier">Next stop</p>
  <p id="warning">Fog advisory</p>
  <button id="east">East</button>
  <button id="west">West</button>
  <button id="reset">Reset</button>
</main>`,
  css: `${paper}body{background:#112f4c;color:#ecfbff}small{color:#8af3dd}button{background:#a1edde;color:#103348}#warning{color:#ffcb89}`,
}
