import type { PluginJourney } from '../../../journeys/plugin'
import { drills } from './catalog'
const enter: PluginJourney = async (page, activity, answer) => {
  if (drills.get(activity.exercise)?.options)
    await page.getByRole('radio', { name: answer, exact: true }).check()
  else await page.locator('[data-plugin-answer]').fill(answer)
}
export default enter
