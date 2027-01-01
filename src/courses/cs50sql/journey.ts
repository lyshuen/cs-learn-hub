import { drills } from './practice'
import type { PluginJourney } from '../../../journeys/plugin'
import { decode, findingFor } from './findings'

const enter: PluginJourney = async (page, activity, answer) => {
  const drill = drills.get(activity.exercise)
  if (drill && !drill.lead) {
    if (!drill.exercise.describe) throw Error('Missing decision label')
    await page.getByRole('radio', { name: drill.exercise.describe(answer), exact: true }).check()
    return
  }
  const finding = drill?.finding ?? findingFor(activity.exercise)
  const draft = decode(finding, answer)
  if (!draft) throw new Error('Invalid detective example')
  await page.locator('[data-plugin-answer]').fill(draft.sql)
  if (finding && draft.choice >= 0) {
    await page.getByRole('radio', { name: finding.choices[draft.choice][0], exact: true }).check()
  }
}

export default enter
