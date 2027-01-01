import { strToU8, zipSync } from 'fflate'
import { script } from '../../engine/sql/script'
import { commissions } from './catalog'
import { appRoute, design, fullStack, viewName } from './files'
import type { Files } from './projects'

// The downloaded example serves a fixed set of files on loopback. The Hub
// never starts this server or executes code extracted from a portfolio.
function server(slug: string) {
  return `"""Local Web Studio practice project. Review your files before running."""
from contextlib import closing
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlsplit
import json
import sqlite3
from view import ${viewName(slug)} as validate

ROOT = Path(__file__).parent
PAGES = {
    "/": ("index.html", "text/html"),
    "/style.css": ("style.css", "text/css"),
    "/main.js": ("main.js", "text/javascript"),
    "/client.js": ("client.js", "text/javascript"),
}


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


class App(BaseHTTPRequestHandler):
    def respond(self, status, data, kind="application/json"):
        body = (json.dumps(data) if kind == "application/json" else data).encode()
        self.send_response(status)
        self.send_header("Content-Type", kind + "; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        url = urlsplit(self.path)
        if url.path in PAGES:
            name, kind = PAGES[url.path]
            return self.respond(200, read(name), kind)
        if url.path != "${appRoute(slug)}":
            return self.respond(404, "Page not found.")
        raw = parse_qs(url.query, keep_blank_values=True).get("value", [""])[0]
        try:
            value = validate(raw[:200])
            if value is None:
                return self.respond(400, "Check the value and try again.")
            with closing(sqlite3.connect(":memory:")) as db:
                db.executescript(read("data.sql"))
                rows = db.execute(read("query.sql"), {"value": value}).fetchall()
            self.respond(200, rows)
        except Exception as error:
            print(error)
            self.respond(500, "Check your Python and SQL files.")


if __name__ == "__main__":
    with HTTPServer(("127.0.0.1", 8765), App) as server:
        print("Open http://127.0.0.1:8765/ and press Ctrl+C to stop.")
        server.serve_forever()
`
}
function client(slug: string) {
  return `document.getElementById("send").addEventListener("click", async () => {
  const output = document.getElementById("reply");
  const query = new URLSearchParams({ value: document.getElementById("field").value });
  try {
    const response = await fetch("${appRoute(slug)}?" + query);
    const data = await response.json();
    output.textContent = response.ok ? describe(data) : data;
  } catch {
    output.textContent = "Check the server and main.js.";
  }
});
`
}
export function sourceFiles(slug: string, files: Files) {
  const { brief, deliveries = [] } = commissions.find((c) => c.slug === slug) ?? {}
  const title = brief?.name ?? (slug === 'playground' ? 'Front-end playground' : 'My own app')
  const output: Files = { ...files }
  const notes = [
    title,
    'Made with CS Learn Hub · Web Studio',
    'Inspect every file before running it. Downloaded code runs outside the studio sandbox.',
  ]
  if (brief) notes.push(brief.request, ...deliveries.map((d) => d.ticket.prompt))
  if ('index.html' in files) {
    const page = design(slug, files)
    const scripts = ['prices.js', 'main.js', 'client.js'].filter(
      (name) => name in files || (name === 'client.js' && fullStack(slug)),
    )
    output['index.html'] = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="style.css">
</head>
<body>
${page.html}
${scripts.map((name) => `<script src="${name}"></script>`).join('\n')}
</body>
</html>
`
    output['style.css'] = page.css
    if (fullStack(slug)) {
      output['app.py'] = server(slug)
      output['client.js'] = client(slug)
      notes.push(
        'For a local preview, extract these files together. Use Python 3 to run python3 app.py in this folder, then visit http://127.0.0.1:8765/ on this computer. Stop with Ctrl+C. Use a single SELECT in query.sql. Each search starts with a fresh in-memory database. This example is for local practice only.',
      )
    } else notes.push('Open index.html locally to preview the page.')
  } else {
    if (slug === 'database' && brief) {
      const lab = deliveries.find((d) => d.file === 'models.sql')?.ticket.lab
      if (lab?.kind === 'sql') output['data.sql'] = script(lab.file, '')
      notes.push('Start with data.sql in a fresh SQLite database for each exercise.')
    }
    if (Object.keys(files).some((f) => f.endsWith('.txt')))
      notes.push(
        'The text files describe simulations in Web Studio. They are for reading and experimentation in the studio. Never run simulated commands against a real repository or service.',
      )
    if (Object.keys(files).some((f) => f.endsWith('.py')))
      notes.push(
        'These files define Python functions. Call each function with sample arguments to try it.',
      )
  }
  output['README.txt'] = `${notes.join('\n\n')}\n`
  return output
}
export function archive(slug: string, files: Files) {
  const output = sourceFiles(slug, files)
  return zipSync(Object.fromEntries(Object.entries(output).map(([key, value]) => [key, strToU8(value)])))
}
export function download(slug: string, files: Files) {
  const url = URL.createObjectURL(
    new Blob([new Uint8Array(archive(slug, files))], { type: 'application/zip' }),
  )
  const link = document.createElement('a')
  link.download = `web-studio-${slug}.zip`
  link.href = url
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 30000)
}
