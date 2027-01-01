import type { PluginJourney } from '../../../journeys/plugin'
import { drills } from './studio'
const enter: PluginJourney = async (page, _activity, answer) => {
  if (drills.get(_activity.exercise)?.options) {
    await page.getByRole('radio', { name: answer, exact: true }).check()
    return
  }
  await page.locator('[data-plugin-answer]').fill(answer)
}
export default enter
