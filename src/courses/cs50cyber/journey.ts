import type { PluginJourney } from '../../../journeys/plugin'
const enter: PluginJourney = async (page, _task, answer) => {
  for (const [i, value] of answer.split('|').entries())
    await page
      .locator('.cy-city fieldset')
      .nth(i)
      .getByRole('radio', { name: value, exact: true })
      .check()
}
export default enter
