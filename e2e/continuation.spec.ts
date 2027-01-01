import { test, expect, type Page } from '@playwright/test'
import { actions, byId } from '../src/curriculum'
import { example } from '../src/engine/author'
import { emptyBook, key, type Book } from '../src/progress/book'

const saved = (page: Page) =>
  page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}') as Book, key)
async function ending(page: Page, ...topics: string[]) {
  let b = emptyBook()
  let now = Date.now() - 60_000
  for (const id of topics) {
    const l = byId.get(id)
    if (!l) throw Error(id)
    for (const task of l.steps) {
      b = actions.apply(b, l, { type: 'edit', answer: example(task) }, now++)
      b = actions.apply(b, l, { type: 'check' }, now++)
      b = actions.apply(b, l, { type: 'next' }, now++)
    }
  }
  await page.goto('/#/about')
  await page.evaluate(({ key, b }) => localStorage.setItem(key, JSON.stringify(b)), { key, b })
  await page.goto(`/#/learn/${topics.at(-1)}`)
  await page.reload()
  await expect(page.locator('.summary .evidence')).toBeVisible()
  return b
}

test('visiting already completed notes leaves a stopping point open', async ({ page }) => {
  const before = await ending(page, 'codes', 'bits')
  await page.locator('.summary a[href="#/learn/codes"]').click()
  await expect(page).toHaveURL(/learn\/codes/)
  await expect(page.locator('.summary .evidence')).toBeVisible()
  expect(await saved(page)).toEqual(before)
  await page.goBack()
  await page.locator('.summary').getByRole('link', { name: 'Make a postcard' }).click()
  await expect(page).toHaveURL(/#\/lab/)
  await expect.poll(async () => (await saved(page)).stops?.at(-1)?.choice).toBe('postcard')
})

test('a failed download is not a voluntary start', async ({ page }) => {
  const before = await ending(page, 'conditions')
  await page.route('**/assets/*.js', (r) => r.abort())
  await page.locator('.summary a[href="#/learn/cs50x-encoding"]').click()
  await expect(page.getByText(/couldn’t load the full path/)).toBeVisible()
  expect(await saved(page)).toEqual(before)
})

test('waiting for the path or changing direction cannot record a choice early', async ({ page }) => {
  const before = await ending(page, 'codes')
  let release = () => {}
  const wait = new Promise<void>((resolve) => {
    release = resolve
  })
  await page.route('**/assets/*.js', async (r) => {
    await wait
    await r.continue()
  })
  try {
    await page.locator('.summary a[href="#/letters"]').click()
    await expect(page.getByText(/Opening the full path/)).toBeVisible()
    expect(await saved(page)).toEqual(before)
    await page.goBack()
    await expect(page.locator('.summary .evidence')).toBeVisible()
  } finally {
    release()
  }
  await page.goto('/#/letters')
  await page.getByRole('button', { name: 'Split the accent' }).click()
  expect(await saved(page)).toEqual(before)
})

test('the next lesson opens as a saved start with zero invented attempts', async ({ page }) => {
  const before = await ending(page, 'conditions')
  const next = byId.get('cs50x-encoding')
  if (!next) throw Error('Missing next foundation lesson')
  await page.locator('.summary a[href="#/learn/cs50x-encoding"]').click()
  await expect(page.locator('#task')).toHaveText(next.steps[0].title)
  const b = await saved(page)
  expect(b.stops?.at(-1)?.choice).toBe('cs50x-encoding')
  expect(b.attempts).toEqual(before.attempts)
  expect(b.last).toBe('cs50x-encoding')
  expect(b.runs['cs50x-encoding'].tries).toBe(0)
  await page.goto('/#/')
  await page.reload()
  await expect(page.locator('#task')).toHaveText(next.steps[0].title)
})

test('asking for a hint is recorded without adding a transfer attempt, then a fresh problem can show recovery', async ({
  page,
}) => {
  const bits = byId.get('bits')
  if (!bits) throw Error('bits')
  let b = emptyBook()
  let at = Date.now() - 6_000
  for (const t of bits.steps.slice(0, -1)) {
    b = actions.apply(b, bits, { type: 'edit', answer: example(t) }, at++)
    b = actions.apply(b, bits, { type: 'check' }, at++)
    b = actions.apply(b, bits, { type: 'next' }, at++)
  }
  await page.goto('/#/about')
  await page.evaluate(({ b, key }) => localStorage.setItem(key, JSON.stringify(b)), { b, key })
  await page.goto('/#/learn/bits')
  await page.reload()
  await page.getByRole('button', { name: 'Hint', exact: true }).click()
  await page.reload()
  const report = async () => {
    await page.getByRole('link', { name: 'My data', exact: true }).last().click()
    await page.getByText('How learning evidence is counted').click()
  }
  await report()
  const counts = page.locator('.local-report dd')
  await expect(counts).toHaveText(['1', '0', '0', '1', '0', '0'])
  expect((await saved(page)).attempts).toEqual(b.attempts)
  await page.getByRole('link', { name: 'Review', exact: true }).click()
  await page.getByRole('link', { name: 'Start review' }).click()
  const button = (name: string) => page.getByRole('button', { name, exact: true })
  await button('Switch 8').click()
  await button('Switch 2').click()
  await button('Test signal').click()
  await button('Finish review').click()
  await report()
  await expect(counts).toHaveText(['1', '0', '0', '1', '1', '1'])
  expect((await saved(page)).runs.bits.help).toBe(1)
})

test('an old unfinished review keeps its archive while home offers the replacement for the first time', async ({
  page,
}) => {
  const lesson = byId.get('arrays')
  if (!lesson) throw Error('arrays')
  const original = actions.apply(
    emptyBook(),
    lesson,
    { type: 'start', reviewId: 'stride' },
    Date.now() - 4_000_000,
    'review',
  )
  const old = original.reviews?.arrays
  if (!old) throw Error('Missing starter')
  old.version = 1
  old.answer = '4'
  await page.goto('/#/about')
  await page.evaluate(({ key, original }) => localStorage.setItem(key, JSON.stringify(original)), {
    key,
    original,
  })
  await page.goto('/#/home')
  await page.reload()
  await expect(page.getByText(/earlier draft is in your backup/)).toBeVisible()
  await page.getByRole('link', { name: 'Start review', exact: true }).click()
  await expect(page.locator('#task')).toHaveText('Every other flag')
  const active = await saved(page)
  expect(active.archived).toEqual([old])
  expect(active.reviews?.arrays.answer).toBe('')
  expect(active.reviews?.arrays.started).toBeGreaterThan(old.updated)
  expect(active.attempts).toHaveLength(0)
})

test('a cancelled link never opens a review or records a choice', async ({ page }) => {
  const before = await ending(page, 'bits')
  const link = page.locator('.summary a[href="#/practice/bits"]')
  await link.evaluate((a) => {
    a.addEventListener('click', (e) => e.preventDefault(), { once: true })
  })
  await link.click()
  await expect(page).toHaveURL(/learn\/bits/)
  expect(await saved(page)).toEqual(before)
})
