export const records: Record<string, string[]> = {
  alarm: [
    '08 May 09:03 · Carrier reports a change of number ownership.',
    '09:10 · Caller asks for a new sign-in method.',
    '09:12 · Approval alert. Registered owner denies making the request.',
  ],
  restore: [
    '09:20 · Owner verified in person by two staff.',
    '09:23 · Old handset still has a live session.',
    '09:25 · Spare key available. Caller still requesting a bypass.',
  ],
  vault: [
    '12 May 18:30 · Courier laptop reported missing.',
    '18:32 · Inventory confirms disk protection. Last recorded state was unlocked.',
    '18:40 · One synced replica. Current access is unknown.',
  ],
  recovery: [
    '13 May 08:00 · Latest snapshot fails its integrity check.',
    '08:05 · Older approved snapshot passes a sample restore.',
    '08:10 · Four hours of transactions need reconciliation.',
  ],
  outage: [
    '17 May 07:40 · Ticket demand rises before a festival.',
    '07:44 · Gateway change recorded. First timeout at 07:46.',
    '07:50 · Office network remains available. No cause confirmed.',
  ],
  reopen: [
    '08:30 · Checkout succeeds and visitor isolation passes.',
    '08:32 · Refunds unavailable. Policy permits limited ticket sales with notice.',
    '08:35 · Operations lead can revert if the next isolation test fails.',
  ],
  review: [
    '23 May 11:00 · Comments appear safely on the public page.',
    '11:15 · Refunds lack a server permission check.',
    '11:20 · Change requests lack required intent verification.',
  ],
  retest: [
    '24 May 13:00 · Both earlier defects pass regression tests.',
    '13:30 · Staff preview passes the text rendering check.',
    '13:40 · New supplier advisory applies to the deployed version.',
  ],
  footprint: [
    '29 May 14:00 · Guide opens a tagged link.',
    '14:01 · A mapping partner receives exact coordinates.',
    '14:02 · No partner retention period appears in the notice.',
  ],
  redesign: [
    '30 May 10:00 · Visitor denies location and analytics.',
    '10:01 · Route planner accepts manual stops.',
    '10:03 · Design goal requires a working itinerary with no optional tracking.',
  ],
}
export function packet(id: string) {
  return records[id.slice('cs50cyber-'.length)]
}
