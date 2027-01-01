import type { PluginJourney } from '../../../journeys/plugin'
import { station } from '../../curriculum/field'
const enter: PluginJourney = async (page, a, answer) => {
  const { work } = station(a.exercise)
  if (work.kind === 'panel' || work.kind === 'buffer') {
    for (const [i, v] of answer.split('\n').entries()) {
      const part = page.locator('[data-field-part]').nth(i)
      if (await part.evaluate((el) => el.tagName === 'SELECT')) await part.selectOption({ label: v })
      else await part.fill(v)
    }
  } else if (work.kind === 'steps') {
    for (const v of answer.split('\n'))
      await page.locator('[data-field-piece]').getByText(v.trim(), { exact: true }).click()
  } else await page.locator('[data-plugin-answer]').fill(answer)
}
export default enter
