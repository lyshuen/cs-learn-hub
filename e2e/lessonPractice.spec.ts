import { expect, test } from '@playwright/test'
import { solve } from '../journeys/interact'
import { paths } from '../src/curriculum'
import { key } from '../src/progress/book'

for (const id of [
  'bits',
  'cs50x-interval',
  'cs50x-handoff',
  'p-variables',
  'p-partitions',
  'p-capstone-handoff',
  'cs50sql-library',
  'cs50sql-maintenance',
  'cs50sql-handover',
]) {
  test(`Optional practice preserves the graded attempt in ${id}`, async ({ page }) => {
    const lesson = (
      id.startsWith('cs50sql-') ? paths.cs50sql : id.startsWith('p-') ? paths.cs50p : paths.cs50x
    ).byId.get(id)
    if (!lesson?.practice || !lesson.independent) throw Error(id)
    const item = lesson.practice
    const button = (name: string) => page.getByRole('button', { name, exact: true })
    await page.goto(`/#/learn/${id}`)
    for (const t of lesson.steps) {
      await expect(page.locator('h1')).toHaveText(t.title)
      if (t === lesson.steps[1]) await expect(page.locator('.practice-cue')).toHaveText(item.cue)
      if (t.role === 'challenge') {
        const progress = () =>
          page.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}').attempts, key)
        const before = await progress()
        expect(before.length).toBeGreaterThan(0)
        await button('Try a smaller example').click()
        const input = page.locator('.practice-case input')
        await input.fill(item.misconception)
        await input.press('Enter')
        await expect(page.locator('.practice-case [role=status]')).toContainText(item.feedback)
        await button('See reasoning').click()
        await expect(page.locator('.practice-case [role=status]')).toContainText(item.reason)
        await input.fill(item.answer)
        await button('Check example').click()
        await expect(page.locator('.practice-case [role=status]')).toContainText('Correct.')
        expect(await progress()).toEqual(before)
        await page.reload()
        await expect(page.locator('h1')).toHaveText(t.title)
        await expect(button('Try a smaller example')).toHaveAttribute('aria-expanded', 'false')
        expect(await progress()).toEqual(before)
      }
      await solve(page, t)
      await button(t.role === 'challenge' ? 'Finish lesson' : 'Continue').click()
    }
    await page.getByText(`Try on your own · ${lesson.independent.title}`, { exact: true }).click()
    await expect(page.getByText(lesson.independent.prompt, { exact: true })).toBeVisible()
  })
}
