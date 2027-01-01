import type { PluginJourney } from '../../../journeys/plugin'
import { splitRepair } from '../../curriculum/cs50p/practice/faults'
const enter: PluginJourney = async (page, activity, answer) => {
  if (activity.exercise.endsWith('-review-3')) {
    const pair = splitRepair(answer)
    if (!pair) throw Error('Missing repair')
    const [cause, body] = pair
    await page.getByRole('radio', { name: cause, exact: true }).check()
    await page.locator('[data-plugin-answer]').fill(body)
  } else await page.locator('[data-plugin-answer]').fill(answer)
}
export default enter
