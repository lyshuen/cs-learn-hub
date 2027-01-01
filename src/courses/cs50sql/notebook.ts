import { files } from './catalog'
import { limit } from './model'

export const emptyFile = { tables: [], change: '' }
export const blueprint = `-- My case: what went missing?
-- Choose a question and explain who needs an answer.
CREATE TABLE places (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);
CREATE TABLE clues (
  item TEXT NOT NULL,
  place INTEGER REFERENCES places(id)
);
INSERT INTO places VALUES (1,'Pier'), (2,'Loft');
INSERT INTO clues VALUES ('Brass key',1);
-- Try another clue. Can you find a place with no evidence?
SELECT item, name FROM clues
JOIN places ON places.id = clues.place;`

export const starter = (id: string) => {
  const file = files.find((entry) => entry.id === id)
  return file ? `SELECT * FROM ${file.lesson.file.tables[0].name};` : blueprint
}

// Keep room for a full SQL script and free-form notes inside a 20,000 character draft.
export const notesLimit = 4000
export function pack(id: string, sql: string, notes = '') {
  return `${id} ${notes.length}\n${notes}${sql}`
}

export function unpack(answer: string) {
  const match = /^([a-z0-9-]+) (\d{1,4})\n/.exec(answer)
  if (!match) return undefined
  const [prefix, id, length] = match
  const end = prefix.length + Number(length)
  if (Number(length) > notesLimit || end > answer.length || answer.length - end > limit) return undefined
  if (id !== 'new' && !files.some((entry) => entry.id === id)) return undefined
  return { id, sql: answer.slice(end), notes: answer.slice(prefix.length, end) }
}

export { script } from '../../engine/sql/script'
