import { ticket, type Ticket, type Lab, type Call, type PythonLab } from '../model'
import { py } from '../python'
import { table } from '../../../engine/sql/model'

const python = (
  prompt: string,
  fn: string,
  code: string,
  cases: PythonLab['cases'],
  why: string,
  preserveList = false,
) => py('apply', 'Python exercise', prompt, fn, 'pass', code, cases, why, why, why, preserveList)
const program = (prompt: string, start: string, answer: string, why: string, lab: Lab) =>
  ticket('apply', 'Implementation', prompt, start, answer, why, why, why, lab)
function js(prompt: string, params: string, answer: string, cases: Call[], why: string) {
  const code = (body: string) => `function solve(${params}) {\n  ${body}\n}`
  return program(prompt, code(''), code(answer), why, { kind: 'js', fn: 'solve', cases })
}
function sql(
  prompt: string,
  answer: string,
  why: string,
  rules: Extract<Lab, { kind: 'sql' }>['rules'],
) {
  return program(prompt, '', answer, why, {
    kind: 'sql',
    file: {
      tables: [
        table(
          'tools',
          ['id INTEGER PRIMARY KEY', 'label TEXT', 'active INTEGER'],
          [
            [1, 'Saw', 1],
            [2, 'Drill', 0],
            [3, 'Saw', 1],
          ],
        ),
        table(
          'loans',
          ['id INTEGER PRIMARY KEY', 'tool INTEGER REFERENCES tools(id)'],
          [
            [1, 1],
            [2, 1],
            [3, 2],
          ],
        ),
      ],
      change: "INSERT INTO tools VALUES(4,'O''Neil',1),(5,'Saw',0); INSERT INTO loans VALUES(4,4);",
    },
    rules,
  })
}
export const programs: Record<string, Ticket> = {
  clean: python(
    'Return the trimmed destination in title case, or Unknown for a blank field.',
    'clean(text)',
    "return text.strip().title() or 'Unknown'",
    [
      ["' west BAY '", "'West Bay'"],
      ["'   '", "'Unknown'"],
      ["'P I'", "'P I'"],
    ],
    'Strip before choosing the fallback and keep word boundaries.',
  ),
  records: python(
    'Count distinct (route, pier) pairs given as tuples.',
    'count(pairs)',
    'return len(set(pairs))',
    [
      ["[('A',1),('A',1),('A',2),('B',1)]", '3'],
      ['[]', '0'],
      ["[('B',0)]", '1'],
    ],
    'A set keeps one instance of each complete pair.',
  ),
  ties: python(
    'Return (id, minute) tuples ordered by minute then id. Keep duplicates.',
    'order(rows)',
    'return sorted(rows, key=lambda r: (r[1], r[0]))',
    [
      ['[(9,20),(1,30),(3,20)]', '[(3,20),(9,20),(1,30)]'],
      ['[]', '[]'],
      ['[(2,10),(2,10),(3,0)]', '[(3,0),(2,10),(2,10)]'],
    ],
    'Give sorted a tuple key with the primary field first.',
  ),
  helpers: python(
    'Parse the text as an integer and call the supplied pricing function rate(count). Return None for invalid or nonpositive counts.',
    'quote(text, rate)',
    `try:
    n = int(text)
except ValueError:
    return None
return rate(n) if n > 0 else None`,
    [
      ["'2', lambda n: n*4", '8'],
      ["'3', lambda n: n+7", '10'],
      ["'0', lambda n: 3", 'None'],
      ["'bad', lambda n: n", 'None'],
    ],
    'Validate input separately so that different pricing policies work.',
  ),
  booking: python(
    'Read item.seats as integer text. Return a positive count or 0 on a bad value.',
    'seats(item)',
    `try:
    return max(0, int(item.seats))
except ValueError:
    return 0`,
    ['5', '-2', 'none', '11'].map((n) => [
      `type('Booking', (), {'seats':'${n}'})()`,
      String(Math.max(0, Number(n) || 0)),
    ]),
    'Use the object field and handle a conversion failure.',
  ),
  wrapper: python(
    'Dispatch strings id:minute. Accept positive integer ids and minutes 0–59, first valid occurrence per id. Reject other rows and repeats. Return (ids ordered by minute then id, rejection count). Keep the input unchanged.',
    'dispatch(rows)',
    `seen = {}
for row in rows:
    try:
        key, minute = map(int, row.split(':'))
    except ValueError:
        continue
    if key > 0 and 0 <= minute < 60:
        seen.setdefault(key, minute)
return (sorted(seen, key=lambda k: (seen[k], k)), len(rows)-len(seen))`,
    [
      ["['3:1','2:1','2:0','bad','1:60','1:2']", '([2,3,1],3)'],
      ['[]', '([],0)'],
      ["['4:59','7:0','0:5','5:-1','8:2:3']", '([7,4],3)'],
    ],
    'Separate validation, deduplication and sorting. Never sort the visitor’s input in place.',
    true,
  ),
  shell: sql(
    'Rename only tool 1 to Plane. Preserve every other value.',
    "UPDATE tools SET label='Plane' WHERE id=1",
    'Use a stable key instead of the repeated label.',
    { inspect: 'SELECT * FROM tools;SELECT * FROM loans' },
  ),
  filter: sql(
    'Return tool ids with label matching the bound :value, ordered by id.',
    'SELECT id FROM tools WHERE label=:value ORDER BY id',
    'Bind the value separately so apostrophes keep their meaning.',
    { ordered: true, bind: ['Saw', "O'Neil"] },
  ),
  foreign: sql(
    'List every tool id and its loan count including zero.',
    'SELECT t.id,COUNT(l.id) FROM tools t LEFT JOIN loans l ON l.tool=t.id GROUP BY t.id',
    'Count the matched child id after preserving the parent.',
    {},
  ),
  backfill: sql(
    'Add a TEXT column called state. Populate it with open for active tools and closed otherwise. Preserve all rows.',
    "ALTER TABLE tools ADD COLUMN state TEXT; UPDATE tools SET state=CASE WHEN active=1 THEN 'open' ELSE 'closed' END;",
    'Backfill the new field from the existing flag.',
    {
      inspect: 'SELECT id,label,active,state FROM tools; SELECT * FROM loans',
      terms: ['ALTER', 'TABLE', 'UPDATE'],
    },
  ),
  lookup: sql(
    'Add one index to serve the active list filtered by active and ordered by label then id. Keep the rows intact.',
    'CREATE INDEX by_label ON tools(active,label)',
    'Put the equality key first. SQLite includes the row id at the end of this index.',
    {
      inspect: 'SELECT * FROM tools',
      workload: {
        table: 'tools',
        budget: 1,
        queries: ['SELECT id,label FROM tools WHERE active=1 ORDER BY label,id'],
      },
    },
  ),
  owner: python(
    'A return requires staff status, an open loan and a matching assigned desk. Return a bool.',
    'allowed(staff, open_loan, desk, assigned)',
    'return staff and open_loan and desk == assigned',
    [
      ['True,True,2,2', 'True'],
      ['False,True,2,2', 'False'],
      ['True,False,2,2', 'False'],
      ['True,True,1,2', 'False'],
    ],
    'All three conditions must hold on the server.',
  ),
  scope: js(
    'Use an arrow function to return the doubled quantities from a list of numbers.',
    'items',
    'return items.map(x => x * 2)',
    [
      [[[1, 3]], [2, 6]],
      [[[]], []],
      [[[0, -2]], [0, -4]],
    ],
    'Map returns one transformed value per input.',
  ),
  render: js(
    'Return one text label per [id, name] pair in the format 7 · Bay. Keep literal text.',
    'rows',
    'return rows.map(([id, name]) => id + " · " + name)',
    [
      [
        [
          [
            [7, 'Bay'],
            [3, '<Dock>'],
          ],
        ],
        ['7 · Bay', '3 · <Dock>'],
      ],
      [[[]], []],
    ],
    'Build labels as strings and render them as text.',
  ),
  preference: js(
    'Parse the saved JSON text. Return its theme only for light or dark, otherwise return light.',
    'raw',
    'try { return JSON.parse(raw).theme === "dark" ? "dark" : "light" } catch { return "light" }',
    [
      [['{"theme":"dark"}'], 'dark'],
      [['bad'], 'light'],
      [['null'], 'light'],
      [['{"theme":"red"}'], 'light'],
    ],
    'Guard the parse and accept only known choices.',
  ),
  fetch: js(
    'Return loading while waiting, error for a failed response, then empty or ready by row count.',
    'waiting, ok, rows',
    'return waiting ? "loading" : !ok ? "error" : rows.length ? "ready" : "empty"',
    [
      [[true, false, []], 'loading'],
      [[false, false, []], 'error'],
      [[false, true, []], 'empty'],
      [[false, true, [1]], 'ready'],
    ],
    'Do not infer success from the number of rows.',
  ),
  latest: js(
    'Given replies [revision, value, accepted], return the newest accepted value. Start with 0 at revision 0. Keep the first reply per accepted revision.',
    'replies',
    'let v = 0, n = 0; for (const [r,x,ok] of replies) if (ok && r > n) { v=x; n=r } return v',
    [
      [
        [
          [
            [2, 7, true],
            [1, 4, true],
          ],
        ],
        7,
      ],
      [
        [
          [
            [1, 3, true],
            [2, 8, false],
            [1, 6, true],
          ],
        ],
        3,
      ],
      [[[]], 0],
      [
        [
          [
            [3, 1, false],
            [2, 4, true],
          ],
        ],
        4,
      ],
    ],
    'Reject failed and stale replies before replacing confirmed state.',
  ),
  pages: js(
    'Merge two arrays of journey ids. Return each id once in first-seen order.',
    'first, next',
    'return [...new Set([...first,...next])]',
    [
      [
        [
          [2, 1],
          [1, 3],
        ],
        [2, 1, 3],
      ],
      [[[], []], []],
      [[[4], [4, 4]], [4]],
    ],
    'Stable keys allow an overlapping page to be replayed.',
  ),
  derive: js(
    'Given [id, route] rows and a selected route, return matching ids in order. An empty selection shows all.',
    'rows, route',
    'return rows.filter(r => !route || r[1] === route).map(r => r[0])',
    [
      [
        [
          [
            [2, 'B'],
            [1, 'A'],
          ],
          'A',
        ],
        [1],
      ],
      [[[[3, 'C']], 'B'], []],
      [
        [
          [
            [1, 'D'],
            [2, 'A'],
          ],
          '',
        ],
        [1, 2],
      ],
    ],
    'Derive the visible records from one list and one selection.',
  ),
  red: program(
    'Write check(cancel) with assertions. cancel(items, id) returns all ids except the requested id, in order. Include an absent id.',
    'def check(cancel):\n    pass',
    'def check(cancel):\n    assert cancel([1,2,3],2)==[1,3]\n    assert cancel([1],8)==[1]',
    'An unchanged list and an overbroad deletion are both regressions.',
    {
      kind: 'test',
      good: 'lambda items, key: [i for i in items if i != key]',
      bad: [
        'lambda items, key: items',
        'lambda items, key: []',
        'lambda items, key: [i for i in items if i != key] if key in items else []',
      ],
    },
  ),
}
