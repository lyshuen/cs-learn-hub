import { claims } from '../../curriculum/ai/claims'
import { examples } from '../../curriculum/ai/examples'
import { decisions } from '../../curriculum/ai/trees'
import { growth } from '../../curriculum/algorithms/growth'
import { recursion } from '../../curriculum/algorithms/recursion'
import { search } from '../../curriculum/algorithms/search'
import { sorting } from '../../curriculum/algorithms/sort'
import { arrayCalls } from '../../curriculum/arrays/calls'
import { indexed } from '../../curriculum/arrays/indexed'
import { strings } from '../../curriculum/arrays/strings'
import { events, loops } from '../../curriculum/blocks'
import { branch } from '../../curriculum/c/branch'
import { functions } from '../../curriculum/c/functions'
import { cLoop } from '../../curriculum/c/loops'
import { math } from '../../curriculum/c/math'
import { cValues } from '../../curriculum/c/values'
import { codes } from '../../curriculum/codes'
import { conditions } from '../../curriculum/conditions'
import type { CourseContent } from '../../curriculum/courseTypes'
import { extendPath } from '../../curriculum/expand'
import { fields } from '../../curriculum/field'
import { builds } from '../../curriculum/field/builds'
import { routes } from '../../curriculum/flask/routes'
import { state } from '../../curriculum/flask/state'
import { templates } from '../../curriculum/flask/templates'
import { labUnit } from '../../curriculum/lab'
import { addresses } from '../../curriculum/memory/addresses'
import { files } from '../../curriculum/memory/files'
import { lifetime } from '../../curriculum/memory/lifetime'
import { foundationArea, opening, topic } from '../../curriculum/opening'
import { pixels } from '../../curriculum/pixels'
import { pyData } from '../../curriculum/python/data'
import { pyInput } from '../../curriculum/python/input'
import { pyLoop } from '../../curriculum/python/loops'
import { binary } from '../../curriculum/signals'
import { counts } from '../../curriculum/sql/counts'
import { filter } from '../../curriculum/sql/filter'
import { links } from '../../curriculum/sql/links'
import { hash } from '../../curriculum/structures/hash'
import { lists } from '../../curriculum/structures/lists'
import { queues } from '../../curriculum/structures/queues'
import { trees } from '../../curriculum/structures/trees'
import { design } from '../../curriculum/synthesis/design'
import { studio } from '../../curriculum/synthesis/studio'
import { systems } from '../../curriculum/synthesis/systems'
import { css } from '../../curriculum/web/css'
import { html } from '../../curriculum/web/html'
import { javascript } from '../../curriculum/web/javascript'
import { badge } from './badges'
import settings from './course.json' with { type: 'json' }
import { practiceCases } from './practice'

const { source } = settings
const computerScience = [
  ['1', 'C', 'C'],
  ['2', 'Arrays & strings', 'Arrays'],
  ['3', 'Algorithms', 'Algorithms'],
  ['4', 'Memory', 'Memory'],
  ['5', 'Data structures', 'Data Structures'],
  ['6', 'Python', 'Python'],
  ['7', 'SQL', 'SQL'],
  ['ai', 'Artificial intelligence', 'Artificial Intelligence'],
  ['8', 'Web pages', 'HTML, CSS, JavaScript'],
  ['9', 'Flask', 'Flask'],
  ['10', 'Putting it together', 'The End'],
  ['project', 'Project studio', 'Final Project'],
].map(([id, title, official]) => ({
  id,
  title,
  official,
  url: source + (id === 'project' ? 'project/' : `weeks/${id}/`),
  label: id === 'ai' ? 'AI unit' : id === 'project' ? 'Independent project' : `Week ${id}`,
}))

const lessons = [
  binary,
  codes,
  pixels,
  events,
  loops,
  conditions,
  cValues,
  math,
  branch,
  cLoop,
  functions,
  indexed,
  strings,
  arrayCalls,
  search,
  sorting,
  recursion,
  growth,
  addresses,
  lifetime,
  files,
  lists,
  queues,
  trees,
  hash,
  pyLoop,
  pyData,
  pyInput,
  filter,
  links,
  counts,
  decisions,
  examples,
  claims,
  html,
  css,
  javascript,
  routes,
  state,
  templates,
  systems,
  design,
  studio,
]
const concepts = [
  ...opening.slice(0, -1),
  topic(
    '1',
    'c-values',
    'Reading C',
    ['events'],
    'Trace a C variable from declaration to printed output',
    'An assignment is a permanent equation',
    'Step through a counter',
    'Predict a copied value after an edit',
    'Trace a different assignment order',
  ),
  topic(
    '1',
    'c-math',
    'Division & types',
    ['c-values'],
    'Choose integer, remainder or floating-point operations',
    'A float destination restores a lost fraction',
    'Split a supply crate',
    'Repair a ratio calculation',
    'Predict a quotient and remainder',
  ),
  topic(
    '1',
    'c-branch',
    'Branching in C',
    ['conditions', 'c-values'],
    'Write a comparison that handles equality and boundaries',
    'Greater than includes the cutoff',
    'Test a range of inputs',
    'Debug a compound rule',
    'Repair an overlapping branch',
  ),
  topic(
    '1',
    'c-loop',
    'Loop boundaries',
    ['loops', 'c-branch'],
    'Trace a for loop and correct a stopping condition',
    'The bound is always the final value',
    'Run a counted loop',
    'Repair a countdown',
    'Adjust a stride',
  ),
  topic(
    '1',
    'functions',
    'Inputs & returns',
    ['c-math', 'c-branch'],
    'Trace arguments, local scope and a return value',
    'Changing a local copy changes the caller',
    'Follow a function call',
    'Complete a composed calculation',
    'Trace nested calls',
  ),
  topic(
    '2',
    'arrays',
    'Indexed storage',
    ['c-loop'],
    'Address valid elements by zero-based index',
    'Length is the last index',
    'Inspect a row of readings',
    'Repair an edge lookup',
    'Trace a reverse index',
  ),
  topic(
    '2',
    'strings',
    'Where strings end',
    ['arrays', 'codes'],
    'Locate a C terminator and distinguish length from capacity',
    'The terminator counts as a printed letter',
    'Edit a byte strip',
    'Repair a truncated label',
    'Find a missing sentinel',
  ),
  topic(
    '2',
    'array-calls',
    'Shared changes',
    ['arrays', 'functions'],
    'Predict which edits to elements a caller can see',
    'Every parameter is an independent deep copy',
    'Trace a buffer edit',
    'Limit writes to complete pairs',
    'Compare a scalar and an element update',
  ),
  topic(
    '3',
    'search',
    'Finding a match',
    ['arrays'],
    'Compare scanning and halving on suitable inputs',
    'Halving works in any order',
    'Probe a row of lockers',
    'Find a missing value within a budget',
    'Prove the first match or rule out a missing tool on a mixed rack',
  ),
  topic(
    '3',
    'sorting',
    'Sorting strategies',
    ['arrays', 'loops'],
    'Perform and distinguish selection, bubble and merge steps',
    'A first pass fully sorts the list',
    'Compare sorting passes',
    'Merge two ordered runs',
    'Trace a pass on duplicate keys',
  ),
  topic(
    '3',
    'recursion',
    'Calls inside calls',
    ['functions', 'c-branch'],
    'Trace suspended calls and provide a reachable stopping case',
    'A recursive call replaces every previous value',
    'Inspect a stack of nested calls',
    'Repair the stop for odd and even inputs',
    'Predict return order or fix a shrinking input',
  ),
  topic(
    '3',
    'growth',
    'How work grows',
    ['search', 'sorting'],
    'Compare growth by counting work as inputs change',
    'The fastest tiny example always scales best',
    'Race search and sort costs',
    'Reconsider sorting when records are replaced',
    'Build worst cases and reason about a cost tie',
  ),
  topic(
    '4',
    'addresses',
    'Values & addresses',
    ['array-calls'],
    'Trace a pointer and an indirect write',
    'A pointer stores the pointed-to value',
    'Connect memory cells',
    'Repair an aliased write',
    'Trace a reassigned pointer',
  ),
  topic(
    '4',
    'lifetime',
    'Allocation & lifetime',
    ['addresses', 'strings'],
    'Allocate, copy and release storage safely',
    'Freeing one alias leaves the other usable',
    'Inspect shared and separate storage',
    'Repair a buffer lifetime',
    'Detect an invalid access',
  ),
  topic(
    '4',
    'files',
    'Files as bytes',
    ['strings', 'pixels'],
    'Read byte ranges using a small file format',
    'Every byte is a visible character',
    'Decode a miniature image file',
    'Fix a read with a header and length',
    'Repair a C condition for an incomplete download',
  ),
  topic(
    '5',
    'lists',
    'Linked lists',
    ['lifetime'],
    'Rewire a linked list without losing its tail',
    'List neighbours occupy adjacent addresses',
    'Follow next links',
    'Insert in the middle',
    'Bypass two closed stops while preserving reachability',
  ),
  topic(
    '5',
    'queues',
    'Stacks & queues',
    ['arrays'],
    'Choose and operate a structure for a removal order',
    'Every collection removes the newest item',
    'Run a waiting line',
    'Build an undo history',
    'Plan for a printer pause and trace nested calls',
  ),
  topic(
    '5',
    'trees',
    'Search trees',
    ['lists', 'search'],
    'Maintain ordering through a binary search tree',
    'Only the parent comparison matters',
    'Trace a search path',
    'Insert a key below an ancestor bound',
    'Compare tree shapes',
  ),
  topic(
    '5',
    'hash',
    'Hash tables',
    ['lists', 'c-math'],
    'Place and retrieve keys despite a bucket collision',
    'One bucket always means one key',
    'Build a tiny index',
    'Limit every chain before looking up a ticket',
    'Prove absence after changing the bucket count',
  ),
  topic(
    '6',
    'py-loop',
    'Python control flow',
    ['c-loop'],
    'Translate bounds and indentation into a Python loop',
    'range includes the stop value',
    'Run a range',
    'Translate a descending C loop',
    'Repair a loop body',
  ),
  topic(
    '6',
    'py-data',
    'Lists & dictionaries',
    ['py-loop', 'hash'],
    'Choose a collection and update it by key or index',
    'Dictionary positions are numeric indices',
    'Trace a tally',
    'Aggregate new records',
    'Predict a list slice and lookup',
  ),
  topic(
    '6',
    'py-input',
    'Text & errors',
    ['py-loop', 'functions'],
    'Convert text and handle a failed conversion',
    'Input arrives as a number',
    'Try different text inputs',
    'Repair a validation path',
    'Catch a different invalid case',
  ),
  topic(
    '7',
    'sql-filter',
    'Querying rows',
    ['py-data'],
    'Filter, project and order table rows',
    'ORDER BY filters rows',
    'Explore a table with menus or a typed SELECT',
    'Build a query that handles new rows and ties',
    'Predict a different ordering',
  ),
  topic(
    '7',
    'sql-join',
    'Related tables',
    ['sql-filter'],
    'Use matching keys to follow a relationship',
    'Rows join by visual position',
    'Pair related records',
    'Keep unmatched records',
    'Trace one-to-many matches',
  ),
  topic(
    '7',
    'sql-group',
    'Grouping & counts',
    ['sql-join'],
    'Group related rows and count non-null matches',
    'COUNT(*) always counts related items',
    'Compare group outputs',
    'Count distinct tags and keep empty lockers',
    'Repair an aggregate filter',
  ),
  topic(
    'ai',
    'decisions',
    'Decision trees',
    ['conditions', 'trees'],
    'Follow branches and identify a failing decision rule',
    'A split tests every property at once',
    'Inspect a decision path',
    'Repair a misclassified edge case',
    'Trace a different ordering',
  ),
  topic(
    'ai',
    'examples',
    'Learning from examples',
    ['decisions', 'py-data'],
    'Compare predictions against held-out labels',
    'A perfect fit guarantees new predictions',
    'Change a small training set',
    'Investigate a new prediction error',
    'Check a biased sample',
  ),
  topic(
    'ai',
    'claims',
    'Checking AI output',
    ['examples', 'sql-filter'],
    'Separate supported, conflicting and unverified generated claims',
    'Fluent wording is evidence',
    'Audit a generated report',
    'Correct a plausible unsupported answer',
    'Correct a sales figure with a receipt or a calculation, then remove a source',
  ),
  topic(
    '8',
    'html',
    'Page structure',
    ['strings'],
    'Build a semantic document with nested elements',
    'Appearance alone gives an element meaning',
    'Assemble a page',
    'Repair an accessible control',
    'Find a nesting error',
  ),
  topic(
    '8',
    'css',
    'Style rules',
    ['html'],
    'Target elements and reason about the cascade',
    'The last rule always wins',
    'Change a live preview',
    'Resolve conflicting selectors',
    'Predict a new selector match',
  ),
  topic(
    '8',
    'javascript',
    'Browser events',
    ['events', 'html', 'functions'],
    'Connect an event to a change in the page',
    'Registering a handler calls it immediately',
    'Wire a counter',
    'Repair a different event and target',
    'Trace multiple interactions',
  ),
  topic(
    '9',
    'routes',
    'Request & response',
    ['javascript', 'py-input'],
    'Map an HTTP method and path to a Flask handler',
    'The browser runs the server function',
    'Trace a request',
    'Repair a route mismatch',
    'Follow a request with a parameter',
  ),
  topic(
    '9',
    'state',
    'State across requests',
    ['routes', 'sql-join'],
    'Distinguish per-request, session and shared storage',
    'A local variable survives every request',
    'Inspect two visits',
    'Separate two visitors’ settings',
    'Choose storage for a shared record',
  ),
  topic(
    '9',
    'templates',
    'Rendering data',
    ['state', 'html'],
    'Trace stored data to escaped text in a response',
    'Returning a template changes the database',
    'Follow a value through a view',
    'Update a row and its displayed title',
    'Check a different rendering path',
  ),
  topic(
    '10',
    'systems',
    'Following the data',
    ['templates', 'growth', 'claims'],
    'Trace an end-to-end change and locate the first mismatch',
    'An incorrect display always means a display bug',
    'Inspect a complete system',
    'Find a broken step in a new flow',
    'Test an edge case through several layers',
  ),
  topic(
    '10',
    'design',
    'Explaining a design',
    ['systems', 'queues', 'files'],
    'Connect a choice to its costs and a testable goal',
    'One design is best for every need',
    'Compare design trade-offs',
    'Defend a new design using evidence',
    'Adapt an earlier design to a changed goal',
  ),
  topic(
    'project',
    'studio',
    'Make your own',
    ['design'],
    'Build, test, revise and explain an interactive creation',
    'One successful run proves every case',
    'Try a starter brief',
    'Build an original event-driven project',
    'Remix it for a new constraint',
  ),
]
// Questions invite a first experiment. Keep technical search terms available separately.
const invitations: Record<string, [string, string?]> = {
  bits: ['How can four lights tell a boat the number 13?', 'bits switches bit base two'],
  codes: ['Can the same lights spell a word?', 'codes encoding decoding letters'],
  pixels: ['Can you draw a rescue sign using just 1s and 0s?', 'pixel art image binary'],
  events: ['How does a robot know when to start moving?', 'blocks sequencing'],
  loops: ['Can three blocks move a robot four times?', 'loops'],
  conditions: ['When should the harbour bridge open?', 'conditionals if else boolean'],
  'c-values': ['What does the computer remember after a number changes?', 'variables int printf'],
  'c-math': ['Where do the leftover crates go when you divide?', 'modulo floats remainder double'],
  'c-branch': ['What if the water is exactly at the limit?', 'if else conditional boolean'],
  'c-loop': ['When will a timer make its last beep?', 'for loops off by one'],
  functions: [
    'Can a calculation change the number you gave it?',
    'functions scope parameters arguments',
  ],
  arrays: ['Why does the third reading have a 2 beside it?', 'array index indices bounds'],
  strings: ['How can you turn SEAL into SEA without moving a letter?', 'null terminator char bytes'],
  'array-calls': [
    'Which edits will still be there when a function returns?',
    'array mutation reference arguments',
  ],
  search: ['Can you find a parcel without opening every locker?', 'linear binary search'],
  sorting: ['How many moves will put the crates in order?', 'merge sort selection bubble'],
  recursion: ['What happens when a function calls itself?', 'base case call stack'],
  growth: [
    'How much longer will a search take if the row doubles?',
    'time complexity big o logarithmic linear quadratic',
  ],
  addresses: [
    'Can you change a number by moving an arrow and writing through it?',
    'pointers dereference memory',
  ],
  lifetime: ['When is it safe to give borrowed space back?', 'malloc free heap dynamic allocation'],
  files: ['Can you recover a picture from a handful of bytes?', 'file format binary read header'],
  lists: ['Can you add a stop without losing the rest of a route?', 'pointers nodes insertion'],
  queues: ['Who boards first if the last arrival is on top?', 'fifo lifo push pop'],
  trees: ['Which branch can you skip without missing the number?', 'bst binary tree ordering'],
  hash: ['What happens if two parcels belong on the same shelf?', 'hashing collisions chaining bucket'],
  'py-loop': ['Why is the last cabin missing its number?', 'range for loops indentation'],
  'py-data': ['Did the gull come back or did the tally forget?', 'list slice dictionary dict map keys'],
  'py-input': ['How could doubling 3 give you 33?', 'input int string exceptions conversion try except'],
  'sql-filter': ['Which boats have room for everyone?', 'select where order by database'],
  'sql-join': [
    'How does a load find its bay in a different table?',
    'inner left join primary foreign keys database',
  ],
  'sql-group': [
    'Can a club with no events end up with a count of one?',
    'group by count null aggregate database',
  ],
  decisions: ['What would make a park guide suggest flying a kite?', 'rules classification'],
  examples: [
    'Can a field guide recognise a bug it has never seen?',
    'machine learning classification nearest neighbour neighbor knn model',
  ],
  claims: [
    'Would you print this report if you could check the records?',
    'fact checking hallucinations evidence model',
  ],
  html: ['How does a browser know which line is a heading?', 'tags nesting semantics markup'],
  css: [
    'Why did two lines change colour when you meant to change one?',
    'selector specificity styles color',
  ],
  javascript: ['Why does a button hear some actions and miss others?', 'js listeners dom click events'],
  routes: [
    'Why does the right web address sometimes get the wrong reply?',
    'get post routing requests 405 404',
  ],
  state: ['Will the weather page remember your choice next time?', 'session persistence visits'],
  templates: [
    'What happens if the title of a poster contains angle brackets?',
    'jinja escape html template',
  ],
  systems: ['Where did the seat count first go wrong?', 'debugging pipeline request testing'],
  design: ['Could two different stories end with the same total?', 'tradeoffs counter history test'],
  studio: [
    'What would you invent with two buttons and a tiny screen?',
    'project test artwork game machine',
  ],
}

function expanded(lab: (typeof fields)[number]) {
  const unit = labUnit('cs50x', 'field', lab)
  unit.icon = badge(lab.area)
  return unit
}
export default {
  areas: [foundationArea(source), ...computerScience],
  units: extendPath(
    lessons.map((lesson, i) => {
      const [question, keywords = ''] = invitations[lesson.id]
      return { concept: concepts[i], lesson, question, keywords }
    }),
    fields.map((lab) => ({ after: lab.after, units: [expanded(lab)] })),
  ).map((unit) => {
    const practice = practiceCases[unit.lesson.id]
    const independent = builds[unit.lesson.id]
    if (!practice || !independent) throw Error(`Missing CS50x practice for ${unit.lesson.id}`)
    return { ...unit, lesson: { ...unit.lesson, practice, independent } }
  }),
} satisfies CourseContent
