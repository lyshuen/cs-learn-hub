import { expect, type Page, test } from '@playwright/test'
import { fits, solve } from '../journeys/interact'
import { actions, paths } from '../src/curriculum'
import { emptyBook, key } from '../src/progress/book'
import { chooseCourse, expectCourse } from './coursePicker'

const mainNav = (page: Page, name: string) =>
  page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name, exact: true })
const read = (page: Page) => page.evaluate((key) => localStorage.getItem(key), key)

test('a new learner can name the ferry, explore every week and start Python independently', async ({
  page,
}) => {
  await page.goto('/')
  await expectCourse(page, 'cs50x')
  await chooseCourse(page, 'cs50p', true)
  await expect(page.locator('h1')).toHaveText('Introduction to programming with Python')
  await expectCourse(page, 'cs50p')
  await expect(page).toHaveTitle(/CS50P/)
  await page.getByRole('textbox', { name: 'Ferry name' }).fill('Marlin')
  await expect(page.locator('.sign-ferry text')).toHaveText('Marlin')
  await page.evaluate(() => dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true })))
  await expect(page.locator('.sign-ferry text')).toHaveText('Tern')
  await expect(page.locator('.course-outline section')).toHaveCount(11)
  await expect(page.locator('.course-outline .path-part')).toHaveCount(80)
  await expect(page.locator('a[href="#/learn/p-project"]')).toBeVisible()
  await expect(page.locator('a[href="#/learn/p-capstone-handoff"]')).toBeVisible()
  await expect(page.locator('.course-outline a[href="#/learn/py-loop"]')).toHaveCount(0)
  expect(await read(page)).toBeNull()
  await fits(page)
  await page.getByRole('link', { name: 'Start lesson', exact: true }).click()
  await expect(page.locator('h1')).toHaveText('What is the ferry called?')
  await page.getByRole('button', { name: 'boat', exact: true }).press('Enter')
  await page.getByRole('button', { name: 'Check the board' }).click()
  await page.getByRole('button', { name: 'Continue' }).click()
  await page.getByRole('textbox', { name: 'Old and new counts' }).fill('8 11')
  await chooseCourse(page, 'cs50x')
  await expect(page.locator('h1')).toHaveText('Light the lighthouse')
  await mainNav(page, 'Learn').click()
  await page.getByRole('button', { name: 'Switch 8', exact: true }).click()
  await chooseCourse(page, 'cs50p')
  await expect(page.locator('h1')).toHaveText('Count the next arrivals')
  await page.getByRole('link', { name: 'Resume lesson', exact: true }).click()
  await page.reload()
  await expect(page.getByRole('textbox', { name: 'Old and new counts' })).toHaveValue('8 11')
  await mainNav(page, 'Review').click()
  await expect(page.locator('h1')).toHaveText('Review CS50P')
  await expect(page.locator('.review-list')).not.toContainText('Binary numbers')
  const saved = await read(page)
  await page.getByRole('link', { name: /Open saved work/ }).click()
  await expect(page.getByRole('button', { name: 'Reset copy' })).toBeVisible()
  await expectCourse(page, 'cs50p')
  await page.getByRole('link', { name: 'Back to Review' }).click()
  await expect(page.locator('h1')).toHaveText('Review CS50P')
  expect(await read(page)).toEqual(saved)
  await chooseCourse(page, 'cs50x')
  await expect(page.locator('h1')).toHaveText('Review CS50x')
  await expect(page.locator('.review-list')).not.toContainText('Names, text & numbers')
  await mainNav(page, 'Learn').click()
  await expect(page.getByRole('button', { name: 'Switch 8', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

test('Explore preserves each course’s filters and keeps CS50x Python links working', async ({
  page,
}) => {
  await page.goto('/#/explore')
  const search = page.getByRole('searchbox')
  const subject = page.getByRole('combobox', { name: 'Subject' })
  await search.fill('loops')
  await subject.selectOption('6')
  await expect(page.locator('.path-part[href="#/learn/py-loop"]')).toBeVisible()
  await chooseCourse(page, 'cs50p')
  await expect(search).toHaveValue('')
  await expect(subject).toHaveValue('')
  await subject.selectOption('p7')
  await search.fill('regex')
  await expect(page.locator('.path-part[href="#/learn/p-regex"]')).toBeVisible()
  await expect(page.locator('.path-part[href="#/learn/py-loop"]')).toHaveCount(0)
  await chooseCourse(page, 'cs50x')
  await expect(search).toHaveValue('loops')
  await expect(subject).toHaveValue('6')
  await chooseCourse(page, 'cs50p')
  await expect(search).toHaveValue('regex')
  await expect(subject).toHaveValue('p7')
  await page.goto('/#/learn/py-loop')
  await expectCourse(page, 'cs50x')
  await page.goto('/#/learn/p-variables')
  await page.locator('.trail a').click()
  await expect(subject).toHaveValue('p0')
  await expect(page.locator('.path-part')).toHaveCount(8)
  await page.goto('/#/learn/p-missing')
  await page.getByRole('link', { name: 'Find a lesson' }).click()
  await expect(page.locator('h1')).toHaveText('Explore CS50P')
  expect(await read(page)).toBeNull()
})

test('a blocked CS50P download offers the intact local CS50x draft and a retry', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch 8', exact: true }).click()
  const saved = await read(page)
  await page.route('**/assets/*.js', (r) => r.abort())
  await chooseCourse(page, 'cs50p')
  await expect(page.locator('h1')).toContainText('couldn’t load the full path')
  await page.getByRole('link', { name: /Resume lesson/ }).click()
  await expect(page.getByRole('button', { name: 'Switch 8', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.unroute('**/assets/*.js')
  await chooseCourse(page, 'cs50p')
  await page.getByRole('button', { name: 'Reload and retry' }).click()
  await expect(page.locator('h1')).toHaveText('Introduction to programming with Python')
  expect(await read(page)).toEqual(saved)
})

test('a Python lesson stays put as another tab works through CS50x and its tools', async ({
  page,
  context,
}) => {
  await page.goto('/#/learn/p-variables')
  await page.getByRole('button', { name: 'boat', exact: true }).click()
  await page.goto('/')
  await page.reload()
  await expect(page.locator('h1')).toHaveText('What is the ferry called?')
  const other = await context.newPage()
  await other.goto('/#/learn/bits')
  await other.getByRole('button', { name: 'Switch 8', exact: true }).click()
  await expect.poll(async () => JSON.parse((await read(page)) ?? '{}').last).toBe('bits')
  await expectCourse(page, 'cs50p')
  await expect(page.getByRole('button', { name: 'boat', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await page.getByRole('button', { name: 'Check the board' }).click()
  await expect.poll(async () => JSON.parse((await read(other)) ?? '{}').last).toBe('p-variables')
  for (const tool of ['letters', 'patterns', 'lab']) {
    await other.goto(`/#/${tool}`)
    await other.getByRole('link', { name: 'Back to learning' }).click()
    await expect(other.getByRole('button', { name: 'Switch 8', exact: true })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  }
  await other.close()
})

test('a mixed backup restored from CS50x can reopen the most recent Python lesson', async ({ page }) => {
  await page.goto('/#/learn/bits')
  await page.getByRole('button', { name: 'Switch 8', exact: true }).click()
  await page.goto('/#/learn/p-variables')
  await page.getByRole('button', { name: 'boat', exact: true }).click()
  const backup = await read(page)
  await page.goto('/#/data')
  await page.getByLabel('Choose a backup').setInputFiles({
    name: 'both-courses.json',
    mimeType: 'application/json',
    buffer: Buffer.from(backup ?? ''),
  })
  await page.getByRole('button', { name: 'Restore this backup' }).click()
  await page.getByRole('link', { name: 'Open restored work' }).click()
  await expectCourse(page, 'cs50p')
  await expect(page.getByRole('button', { name: 'boat', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
})

test('a break in CS50x leaves Python navigation active, with separate Review filters', async ({
  page,
}) => {
  const now = Date.now()
  let book = emptyBook()
  for (const lesson of paths.cs50x.lessons.slice(0, 2))
    book = actions.apply(book, lesson, { type: 'hint' }, now - 31 * 60 * 1000)
  await page.goto('/')
  await page.evaluate(({ key, book }) => localStorage.setItem(key, JSON.stringify(book)), { key, book })
  await page.reload()
  await chooseCourse(page, 'cs50p')
  await mainNav(page, 'Learn').click()
  await expect(page).toHaveURL(/#\/learn\/p-variables$/)
  await page.getByRole('button', { name: 'Hint', exact: true }).click()
  await page.goto('/#/learn/p-functions')
  await page.getByRole('button', { name: 'Hint', exact: true }).click()
  await mainNav(page, 'Review').click()
  const query = page.getByRole('searchbox')
  const focus = page.getByRole('combobox', { name: 'Review focus' })
  await query.fill('boat')
  await focus.selectOption('unfinished')
  await chooseCourse(page, 'cs50x')
  await expect(query).toHaveValue('')
  await expect(focus).toHaveValue('')
  await query.fill('binary')
  await mainNav(page, 'Learn').click()
  await expect(page).toHaveURL(/#\/home$/)
  await mainNav(page, 'Learn').click()
  await expect(page).toHaveURL(/#\/learn\/codes$/)
  await mainNav(page, 'Review').click()
  await expect(query).toHaveValue('binary')
  await chooseCourse(page, 'cs50p')
  await expect(query).toHaveValue('boat')
  await expect(focus).toHaveValue('unfinished')
})

test('a retired review never traps a guest on a missing page and a restore link expires across tabs', async ({
  page,
  context,
}) => {
  const now = Date.now()
  const functions = paths.cs50p.byId.get('p-functions')
  if (!functions) throw Error('Missing functions lesson')
  const saved = actions.apply(emptyBook(), functions, { type: 'hint' }, now)
  const retired = { ...saved.runs['p-functions'], conceptId: 'p-retired', updated: now + 1 }
  const raw = JSON.stringify({
    ...saved,
    last: 'p-retired',
    lastMode: 'review',
    reviews: { 'p-retired': retired },
  })
  await page.goto('/')
  await page.evaluate(({ key, raw }) => localStorage.setItem(key, raw), { key, raw })
  await page.reload()
  await expect(page.locator('h1')).toHaveText('Where did None come from?')
  await page.goto('/#/practice/p-retired')
  await page.getByRole('link', { name: 'Return to learning' }).click()
  await expect(page).toHaveURL(/#\/learn\/p-functions$/)
  expect(await read(page)).toBe(raw)
  await page.goto('/#/cs50p/data')
  await page
    .getByLabel('Choose a backup')
    .setInputFiles({ name: 'old.json', mimeType: 'application/json', buffer: Buffer.from(raw) })
  await page.getByRole('button', { name: 'Restore this backup' }).click()
  const restored = page.getByRole('link', { name: 'Open restored work' })
  await expect(restored).toHaveAttribute('href', '#/learn/p-functions')
  const other = await context.newPage()
  await other.goto('/#/learn/bits')
  await other.getByRole('button', { name: 'Switch 8', exact: true }).click()
  await expect(restored).toHaveCount(0)
  await other.close()
})

test('a completed Python challenge opens its own editable program from the summary', async ({
  page,
}) => {
  const lesson = paths.cs50p.lessons[0]
  await page.goto('/#/learn/p-variables')
  for (const task of lesson.steps) {
    await solve(page, task)
    await page
      .getByRole('button', {
        name: task === lesson.steps.at(-1) ? 'Finish lesson' : 'Continue',
        exact: true,
      })
      .click()
  }
  await page.getByRole('link', { name: 'Edit your solution' }).click()
  await expect(page).toHaveURL(/#\/cs50p\/workshop\/p-variables\/carriage$/)
  await expect(page.getByRole('textbox', { name: 'project.py', exact: true })).toHaveValue(
    /int\(group\) \+ int\(extra\)/,
  )
  await chooseCourse(page, 'cs50p')
  await expect(page.getByText('1 of 80 lessons complete')).toBeVisible()
  await fits(page)
})
