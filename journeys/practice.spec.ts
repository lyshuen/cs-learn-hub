import { expect, test } from '@playwright/test'
import { paths } from '../src/curriculum'
import { fits } from './interact'

for (const course of ['cs50x', 'cs50p', 'cs50sql'] as const)
  for (const l of paths[course].lessons)
    test(`${course === 'cs50sql' ? 'CS50 SQL' : course === 'cs50p' ? 'CS50P' : 'CS50x'} practice · ${l.id}`, async ({
      page,
    }) => {
      const t = l.steps.find((t) => t.role === 'challenge')
      const m = l.practice
      if (!m || !t) throw Error(l.id)
      await page.goto(`/#/author/${l.id}/${t.id}`)
      const box = page.locator('.practice-case')
      await box.getByRole('button', { name: 'Try a smaller example' }).click()
      for (const table of m.tables ?? []) {
        const grid = box.getByRole('table', { name: table.name, exact: true })
        await expect(grid.getByRole('columnheader')).toHaveText(table.columns)
        await expect(grid.getByRole('cell')).toHaveText(
          table.rows.flat().map((cell) => String(cell ?? 'NULL')),
        )
      }
      if (m.code) await expect(box.locator('pre code')).toHaveText(m.code)
      const edit = box.locator('input')
      await edit.fill(m.misconception)
      await edit.press('Enter')
      await expect(box.getByRole('status')).toContainText(m.feedback)
      await expect(page.locator('.response')).toBeEmpty()
      await box.getByRole('button', { name: 'See reasoning' }).click()
      await expect(box.getByRole('status')).toContainText(m.reason)
      await edit.fill(m.answer)
      await box.getByRole('button', { name: 'Check example' }).click()
      await expect(box.getByRole('status')).toContainText('Correct.')
      await fits(page)
    })
