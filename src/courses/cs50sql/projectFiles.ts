import { strToU8, unzipSync, zipSync } from 'fflate'
import { keys, fields, empty, readDraft, type Draft } from './projectDraft'
export const sample: Draft = {
  ...empty,
  design: `# Radio returns
A club volunteer needs a list of open slips, not a judgement about loss.
A radio can have zero or many slips. Each slip must refer to one radio.
I keep the return label so previous loans remain available for review.
An index on radio can help a lookup but adds work on insert.
Run the report, then mark one slip returned and run it again.
The first list contains 8 and 9. Only 9 remains afterwards.
A blank date cannot tell us why a radio is outstanding.`,
  diagram: 'radios.id → slips.radio',
  schema: `-- Each slip records one issue. Preserve the link to the radio.
CREATE TABLE radios(id INTEGER PRIMARY KEY, model TEXT NOT NULL);
CREATE TABLE slips(id INTEGER PRIMARY KEY, radio INTEGER NOT NULL REFERENCES radios(id), returned TEXT);
CREATE INDEX by_radio ON slips(radio);`,
  data: `INSERT INTO radios VALUES(1,'Reed'),(2,'Juniper');
INSERT INTO slips VALUES(8,1,NULL),(9,2,NULL),(10,1,'Mon');
-- Correct a label while retaining the earlier slip.
UPDATE slips SET returned='Tue' WHERE id=10;`,
  queries: `-- A volunteer collects radios for open slips only.
SELECT s.id,r.model FROM slips s JOIN radios r ON r.id=s.radio WHERE s.returned IS NULL ORDER BY s.id;`,
  change: "UPDATE slips SET returned='Wed' WHERE id=8;",
  prediction: 'Only slip 9 for Juniper should remain.',
  reject1: 'INSERT INTO slips VALUES(99,75,NULL);',
  reject2: 'INSERT INTO slips VALUES(8,1,NULL);',
}
const instructions = `CS Learn Hub SQL project · version 1
Read the SQL before executing it. Use a new, empty SQLite file.
Enable foreign keys with PRAGMA foreign_keys=ON in your local SQLite session.
Run schema.sql, sample.sql and queries.sql in that order.
Start from empty again. Run schema.sql, sample.sql, changed.sql and queries.sql.
Compare with prediction.txt. Read DESIGN.md and diagram.txt.
Try each invalid file separately after loading schema.sql and sample.sql.
A constraint error is expected for each. Review the reason.
The Hub's self-review is private and excluded from this handover.
`
export function exportCase(d: Draft) {
  return zipSync(
    Object.fromEntries([
      ['README.txt', strToU8(instructions)],
      ...keys.map((k) => [fields[k][0], strToU8(d[k])]),
    ]),
    { level: 0 },
  )
}
export function importCase(bytes: Uint8Array): Draft {
  const message = 'Choose an uncompressed Case database ZIP exported by this workshop, up to 96 KB.'
  if (bytes.length > 96000) throw Error(message)
  try {
    const allowed = new Set<string>(['README.txt', ...keys.map((k) => fields[k][0])])
    const files = unzipSync(bytes, {
      filter: (file) => {
        if (
          !allowed.delete(file.name) ||
          file.compression !== 0 ||
          file.size !== file.originalSize ||
          file.size > 18000
        )
          throw Error()
        return true
      },
    })
    const read = (file: string) => new TextDecoder('utf-8', { fatal: true }).decode(files[file])
    if (allowed.size || !read('README.txt').startsWith('CS Learn Hub SQL project · version 1\n'))
      throw Error()
    const d = { ...empty }
    for (const k of keys) d[k] = read(fields[k][0])
    const draft = readDraft(JSON.stringify(d))
    if (draft) return draft
  } catch {
    /* Reject a partial or incompatible archive as a whole. */
  }
  throw Error(message)
}
