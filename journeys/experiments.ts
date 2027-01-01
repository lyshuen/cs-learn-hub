import { expect, type Page } from '@playwright/test'
import { paths } from '../src/curriculum'
import { courses } from '../src/curriculum/fullCourses'
import type { Task } from '../src/engine/types'

// The original two courses have bespoke guest-page walkthroughs. Every
// additional folder automatically gets the same scans on its own routes.
export const extraCourses = Object.values(courses).filter(
  (course) => !['cs50x', 'cs50p'].includes(course.id),
)
export async function examineCourse(
  page: Page,
  id: string,
  examine: (page: Page, name: string) => Promise<void>,
) {
  const { name, title, prefix, tools } = courses[id]
  const screens = [
    [prefix, title ?? paths[id].lessons[0].steps[0].title],
    [`${prefix}/explore`, `Explore ${name}`],
    [`${prefix}/review`, `Review ${name}`],
    [`${prefix}/about`, 'About CS Learn Hub'],
    ...(tools ?? []).filter((t) => !t.href).map((t) => [`${prefix}/tools/${t.id}`, t.label]),
  ]
  for (const [route, heading] of screens) {
    await page.goto(`/${route}`)
    await expect(page.locator('h1')).toHaveText(heading)
    await expect(page.getByText('Opening editor…')).toHaveCount(0)
    await expect(page.getByText(/editor couldn’t open/)).toHaveCount(0)
    if (id === 'cs50w' && route.endsWith('/tools/portfolio'))
      await expect(page.locator('.ws-picker')).toBeVisible()
    await examine(page, route)
    if (id === 'cs50sql' && route.endsWith('/tools/casebook')) {
      const press = (name: string) => page.getByRole('button', { name, exact: true }).click()
      await press('Try radio example')
      await expect(page.getByRole('dialog')).toBeVisible()
      await examine(page, 'cs50sql/confirm')
      await press('Use radio example')
      for (const label of [
        '2 · Diagram',
        '3 · Schema',
        '4 · Operations',
        '5 · Compare',
        '6 · Handover',
      ]) {
        await press(label)
        if (label.startsWith('5')) {
          await press('Check both files')
          await expect(page.getByText(/Rebuild checks passed/)).toBeVisible({ timeout: 15000 })
        }
        await examine(page, `cs50sql/${label}`)
      }
    }
    if (id === 'cs50w' && route.endsWith('/tools/portfolio')) {
      await page.getByRole('button', { name: /Project gallery/ }).click()
      await page.frameLocator('iframe[title="Phone preview"]').getByRole('button').click()
      await page.getByRole('button', { name: '4 · Database' }).click()
      await examine(page, 'cs50w/gallery-and-database')
      await page.getByRole('button', { name: 'Compare', exact: true }).click()
      await examine(page, 'cs50w/compare')
    }
  }
}

export async function examineWorkshop(page: Page, examine: (page: Page, name: string) => Promise<void>) {
  await page.goto('/#/cs50p/workshop/project')
  await page.getByText('Plan your final project').click()
  const checklist = page.getByText(/Project checklist ·/)
  await checklist.click()
  await page.getByLabel('I can explain who benefits.').check()
  await examine(page, 'workshop/project-checklist')
  await checklist.click()
  await page.getByRole('button', { name: 'Run tests', exact: true }).click()
  const line = page.getByRole('button', { name: 'Show line 10 in test_project.py' })
  await expect(line).toBeVisible({ timeout: 15000 })
  await examine(page, 'workshop/failed-test')
  await line.click()
  await page.getByRole('textbox', { name: 'Project notes' }).fill('I will test a full boat.')
  await page.getByRole('button', { name: 'Reset this program' }).click()
  await expect(page.getByRole('button', { name: 'Cancel' })).toBeFocused()
  await examine(page, 'workshop/reset')
}

// Share the same learner decisions between text reflow and accessibility checks.
export async function examineExperiment(
  page: Page,
  task: Task,
  examine: (page: Page, name: string) => Promise<void>,
  longText = false,
) {
  const press = (name: string) => page.getByRole('button', { name, exact: true }).click()
  const solved = async () => {
    await press('Load example')
    await press(task.action)
    await expect(page.getByText(task.insight, { exact: true })).toBeVisible()
  }
  if (task.activity.kind === 'plugin' && task.activity.course === 'cs50sql' && task.id === 'report') {
    await press('Load example')
    await press('Run SQL')
    await expect(page.getByRole('table', { name: 'Result 1' })).toContainText('Flood rescue')
    await press('moves')
    await page.getByText('Table structure', { exact: true }).click()
    await examine(page, 'cs50sql-verdict/evidence')
  }
  if (
    task.activity.kind === 'plugin' &&
    task.activity.tool === 'inquiry' &&
    task.activity.exercise === 'cs50sql-stage-apply'
  ) {
    await page.getByText('Preview CSV as text', { exact: true }).click()
    await examine(page, 'cs50sql/csv')
  }
  if (task.activity.kind === 'pyLab' && task.id === 'sailing') {
    await page.getByRole('textbox', { name: 'At the gate' }).fill('last call')
    await page
      .getByRole('textbox', { name: 'A little time' })
      .fill(longText ? 'b'.repeat(160) : 'Boarding')
    await page.getByRole('textbox', { name: 'Early' }).fill('wait')
    await press(task.action)
    await examine(page, 'p-conditions/mismatch')
    await press('Show recorded steps')
    await press('Run to end')
    await expect(page.locator('.trace-out')).toHaveText('boarding')
    await examine(page, 'p-conditions/replay')
  }
  if (task.activity.kind === 'switches' && typeof task.activity.target !== 'number') {
    await solved()
    const lab = page.locator('.signal-lab')
    await lab.locator('summary').first().click()
    await lab.locator('details summary').click()
    await examine(page, `bits/${task.id}-comparison`)
  }
  if (task.activity.kind === 'route' && task.activity.mode === 'trace' && task.id === 'shuttle') {
    for (const cell of ['D2', 'C2', 'C3', ...Array(longText ? 37 : 1).fill('B3')])
      await press(`Choose ${cell}`)
    await press(task.action)
    await expect(page.getByRole('button', { name: 'Undo from move 3' })).toBeVisible()
    await examine(page, 'loops/first-difference')
    await solved()
    await examine(page, 'loops/after-repeat')
  }
  if (task.activity.kind === 'maker' && task.activity.mode === 'build') {
    await solved()
    await page.getByText('What did my tests miss?', { exact: true }).click()
    await press('It stays')
    await expect(page.locator('.extra-press [role=status]')).toContainText('the first version')
    await examine(page, 'studio/extra-press')
  }
  if (task.activity.kind === 'c' && task.id === 'safe') {
    const expression = page.getByRole('textbox', { name: 'Expression for the highlighted gap' })
    await press(task.action)
    await expect(page.locator('.test-calculations')).toContainText('8 / 0')
    await examine(page, 'c-branch/division')
    await expression.fill('guests != 0 && slices / guests >= 2')
    await expect(page.locator('.test-calculations')).toContainText('right side skipped')
    await examine(page, 'c-branch/guard')
  }
  if (task.activity.kind === 'report' && task.id === 'receipts') {
    await solved()
    await page.getByRole('button', { name: 'Hide record D' }).click()
    await examine(page, 'claims/other-proof')
  }
  if (task.activity.kind === 'file' && task.activity.question === 'guard') {
    await page
      .getByRole('textbox', { name: 'Print when' })
      .fill(longText ? 'a'.repeat(100) : 'have = need')
    await page.getByText('How does the reader work?', { exact: true }).click()
    await examine(page, longText ? 'files/long-condition' : 'files/condition')
  }
  if (task.activity.kind === 'query' && task.role === 'challenge') {
    await page.getByRole('button', { name: 'Write SQL' }).click()
    const sql = page.getByRole('textbox', { name: 'Your SQL' })
    await sql.fill(longText ? `SELECT ${'a'.repeat(290)}` : 'SELECT book,hours FROM books WHERE hours<')
    await page.getByText('What can I type?', { exact: true }).click()
    await examine(page, 'query/incomplete')
    await sql.fill('SELECT book,hours FROM books WHERE hours<7 ORDER BY hours,book')
    await examine(page, 'query/result')
  }
  if (task.activity.kind === 'line' && task.activity.pauseAfter) {
    for (const name of ['Stack', 'Add Blue', 'Add Gold', 'Remove', 'Check jobs'])
      await page.getByRole('button', { name, exact: true }).click()
    await expect(page.getByRole('button', { name: 'Undo from removal 1' })).toBeVisible()
    await examine(page, 'queues/paused')
  }
  if (task.activity.kind === 'chain' && task.id === 'bypass') {
    await page.getByLabel('Link to edit').selectOption('B')
    await page.getByRole('button', { name: 'Point to D' }).click()
    await examine(page, 'lists/off-route')
  }
  if (task.activity.kind === 'row' && task.activity.mode === 'stride') {
    const outside = page.getByRole('button', { name: /^Index \d+, outside/ })
    for (let i = 0; i <= task.activity.values.length; i++) await outside.click()
    await press(task.action)
    await examine(page, 'arrays/extra-reads')
    await solved()
    await page.getByLabel('Try another start').selectOption('1')
    await examine(page, 'arrays/new-start')
  }
  if (task.activity.kind === 'pixel' && task.activity.scan === 'turn') {
    await page.getByRole('textbox', { name: /Bits for rows/ }).fill('11000111')
    await press(task.action)
    await expect(page.locator('.print-proof')).toBeVisible()
    await examine(page, 'pixels/turn-comparison')
  }
}
