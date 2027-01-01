import type { PluginJourney } from '../../../journeys/plugin'

const enter: PluginJourney = async (page, _activity, answer) => {
  for (const [i, text] of JSON.parse(answer).entries())
    await page.locator('.s-choice').nth(i).getByRole('radio', { name: text, exact: true }).check()
}
export default enter
