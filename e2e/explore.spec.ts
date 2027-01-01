import { paths } from '../src/curriculum'
import { expect, test } from '@playwright/test'

test('follow a question or go back to a helpful idea without losing a draft', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: /Switch 4/ }).click()
  await page.getByRole('link', { name: 'Explore', exact: true }).click()
  const search = page.getByRole('searchbox', { name: 'Find lessons' })
  await search.fill('  STRING  ')
  const subject = page.getByRole('combobox', { name: 'Subject' })
  await subject.selectOption('2')
  await expect(page.getByRole('link', { name: /Where strings end/ })).toBeVisible()
  await search.fill('shipwreck')
  await expect(page.getByRole('status')).toContainText('No lessons')
  await page.getByRole('button', { name: 'Clear filters' }).click()
  await expect(search).toHaveValue('')
  await expect(subject).toHaveValue('')
  const show = page.getByRole('combobox', { name: 'Show lessons' })
  await show.selectOption('started')
  await expect(page.getByRole('status')).toContainText('1 lesson')
  await expect(page.getByRole('link', { name: /Binary numbers/ })).toContainText('Resume')
  await show.selectOption('')
  await search.fill('pixel')
  await page.getByRole('link', { name: /Pixel pictures/ }).click()
  await expect(page.locator('h1')).toHaveText('Draw with light')
  await page.getByText('About this lesson', { exact: true }).click()
  const detail = page.locator('details').filter({ hasText: 'About this lesson' })
  await expect(detail).toContainText('Turn rows of bits into a picture')
  await detail.getByRole('link', { name: 'Secret messages' }).click()
  await expect(page.locator('h1')).toHaveText('Send a call sign')
  await page.getByRole('link', { name: 'Learn', exact: true }).click()
  await expect(page.getByRole('button', { name: /Switch 4/ })).toHaveAttribute('aria-pressed', 'true')
})

test('pick a question within a subject without starting it or repeating until the cycle ends', async ({
  page,
}) => {
  await page.goto('/#/explore')
  await page.getByRole('combobox', { name: 'Subject' }).selectOption('7')
  const pick = page.getByRole('button', { name: 'Pick a question' })
  const suggestion = page.getByRole('region', { name: 'Suggested question' })
  const questions = new Set<string>()
  const choices = (area: string) =>
    paths.cs50x.knownConcepts.filter((c) => c.area === area).map((c) => `#/learn/${c.id}`)
  const sql = choices('7')
  expect(sql.length).toBe(9)
  for (let i = 0; i < sql.length; i++) {
    await pick.click()
    await expect(suggestion).toContainText('?')
    questions.add(await suggestion.getByRole('heading').innerText())
    expect(sql).toContain(await suggestion.locator('a.primary').getAttribute('href'))
  }
  expect(questions.size).toEqual(sql.length)
  await expect(page).toHaveURL(/#\/explore$/)
  await expect(page.locator('body')).toHaveJSProperty(
    'scrollWidth',
    await page.evaluate(() => window.innerWidth),
  )
  await page.getByRole('combobox', { name: 'Subject' }).selectOption('project')
  await expect(suggestion).toHaveCount(0)
  await pick.click()
  const href = await suggestion.locator('a.primary').getAttribute('href')
  expect(choices('project')).toContain(href)
  const first = paths.cs50x.byId.get(href?.split('/').at(-1) ?? '')?.steps[0]
  if (!first) throw Error('Missing project step')
  await suggestion.locator('a.primary').click()
  await expect(page.locator('h1')).toHaveText(first.title)
})

test('the subject link narrows the list and going back keeps a question in reach', async ({ page }) => {
  await page.goto('/#/learn/sql-group')
  await expect(page).toHaveTitle(/Grouping & counts/)
  await page.getByRole('link', { name: 'SQL', exact: true }).click()
  await expect(page).toHaveTitle('Explore · CS Learn Hub')
  await expect(page.getByRole('combobox', { name: 'Subject' })).toHaveValue('7')
  const find = page.getByRole('searchbox')
  await find.fill('club')
  await page.getByRole('link', { name: /Grouping & counts/ }).click()
  await expect(page).toHaveTitle(/Grouping & counts/)
  await page.goBack()
  await expect(find).toHaveValue('club')
  await expect(page.getByRole('combobox', { name: 'Subject' })).toHaveValue('7')
  await expect(page.getByRole('status')).toHaveText('1 lesson')
  await page.reload()
  await expect(find).toHaveValue('')
})

test('an outdated lesson link gives a clear way to recover a recent draft', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Switch 2', exact: true }).click()
  await page.goto('/#/learn/retired-topic')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('We couldn’t find that lesson')
  await page.getByRole('link', { name: 'Return to learning' }).click()
  await expect(page.getByRole('button', { name: 'Switch 2', exact: true })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page).toHaveTitle('Binary numbers · CS Learn Hub')
})
