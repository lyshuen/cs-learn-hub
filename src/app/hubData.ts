import { courses, listedCourses } from '../curriculum/courses'
import { lessonGroups } from '../curriculum/generated/registry'
import type { Book } from '../progress/book'
import { latestRun, lessonState } from '../progress/navigation'

type Guide = {
  title: string
  level: string
  subject: string
  preview: string
  prep: string
  colour: string
  glyph: string
}
function guide(
  title: string,
  level: string,
  subject: string,
  preview: string,
  prep: string,
  colour: string,
  glyph: string,
): Guide {
  return { title, level, subject, preview, prep, colour, glyph }
}
export const guides: Record<string, Guide> = {
  cs50x: guide(
    'Computer Science',
    'Beginner',
    'Foundations',
    'Send a binary signal, explore algorithms and build an app.',
    'No coding experience needed.',
    '#e7e2ff',
    'Binary',
  ),
  cs50p: guide(
    'Python Programming',
    'Beginner',
    'Programming',
    'Run Python, debug a failing test and write your own program.',
    'No coding experience needed.',
    '#fff0bf',
    'Code',
  ),
  cs50sql: guide(
    'Databases with SQL',
    'Beginner',
    'Data',
    'Investigate a missing atlas using queries, joins and your own database.',
    'No database experience needed.',
    '#c6f2e8',
    'Database',
  ),
  cs50w: guide(
    'Web Development',
    'Intermediate',
    'Programming',
    'Take a client brief from HTML to a Django web app.',
    'Start with Python and basic HTML.',
    '#ffdce6',
    'Globe',
  ),
  cs50ai: guide(
    'Artificial Intelligence',
    'Advanced',
    'Data',
    'Route a ferry, train a model and investigate its mistakes.',
    'Be comfortable building programs in Python.',
    '#d9eaff',
    'Bot',
  ),
  cs50cyber: guide(
    'Cybersecurity',
    'Beginner',
    'Foundations',
    'Protect a fictional city and explain an incident to its residents.',
    'No security experience needed.',
    '#e6defe',
    'Shield',
  ),
  cs50r: guide(
    'Data Science with R',
    'Beginner',
    'Data',
    'Explore passenger data, plot changes and write an R package.',
    'No R experience needed.',
    '#ffe2cb',
    'Chart',
  ),
  cs50s: guide(
    'Scratch',
    'Beginner',
    'Creative coding',
    'Animate a cast of sprites and direct an interactive story.',
    'A visual first step before typing code.',
    '#ffedbf',
    'Star',
  ),
  cs502d: guide(
    '2D Game Development',
    'Intermediate',
    'Creative coding',
    'Try Lua, edit a level and experiment with LÖVE physics.',
    'Learn variables, loops and functions first.',
    '#d1f2fa',
    'Game',
  ),
}
export const catalogue = listedCourses.slice().sort((a, b) => {
  const order = Object.keys(guides)
  return (guides[a] ? order.indexOf(a) : 100) - (guides[b] ? order.indexOf(b) : 100)
})
export function info(id: string) {
  return (
    guides[id] ??
    guide(
      courses[id].name,
      'Open level',
      'Other',
      'Explore the lessons and practice activities.',
      'See the course overview.',
      '#e7e2ff',
      'Code',
    )
  )
}
export function progress(id: string, book: Book) {
  const ids = lessonGroups[id].split(' ')
  const completed = ids.filter((k) => lessonState(book, k).complete).length
  const draft = latestRun(book, (r) => !r.complete && ids.includes(r.conceptId))
  const next = draft?.conceptId ?? ids.find((k) => !lessonState(book, k).complete)
  const reviewing = !!draft && book.reviews?.[draft.conceptId] === draft
  return {
    completed,
    total: ids.length,
    started: !!draft || completed > 0,
    next,
    href: next ? '#/' + (reviewing ? 'practice' : 'learn') + '/' + next : courses[id].home,
    reviewing,
  }
}
export const routes = [
  {
    id: 'first',
    title: 'Learn to code',
    intro: 'Start visually, then move from blocks to text and algorithms.',
    steps: [
      ['cs50s', 'See how events, loops and conditions control a story.'],
      ['cs50p', 'Translate those ideas into functions and tests.'],
      ['cs50x', 'Explore memory, algorithms and how programs fit together.'],
    ],
  },
  {
    id: 'web',
    title: 'Build websites',
    intro: 'Build an application that stores information and protects its users.',
    steps: [
      ['cs50p', 'Learn the language behind Django.'],
      ['cs50sql', 'Model data and query related records.'],
      ['cs50w', 'Combine a browser interface with a server.'],
      ['cs50cyber', 'Review account security and privacy decisions.'],
    ],
  },
  {
    id: 'data',
    title: 'Explore data and AI',
    intro: 'Go from a question about a dataset to a working model.',
    steps: [
      ['cs50sql', 'Select the records you need.'],
      ['cs50r', 'Visualize patterns and explain uncertainty.'],
      ['cs50p', 'Practise the Python used in AI projects.'],
      ['cs50ai', 'Compare models and examine predictions.'],
    ],
  },
  {
    id: 'games',
    title: 'Make games',
    intro: 'Turn a first character animation into a playable 2D game.',
    steps: [
      ['cs50s', 'Try sprites, inputs and collisions.'],
      ['cs50x', 'Use state, data structures and algorithms.'],
      ['cs502d', 'Implement a game loop, physics and levels.'],
    ],
  },
]
  .map((r) => ({ ...r, steps: r.steps.filter(([id]) => catalogue.includes(id)) }))
  .filter((r) => r.steps.length > 1)
