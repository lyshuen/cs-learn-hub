export type Board = {
  name: string
  labels: string[]
  observe: (a: boolean, b: boolean, c: boolean) => string[]
}
function board(name: string, labels: string[], observe: Board['observe']): Board {
  return { name, labels, observe }
}
const risk = board(
  'Harbour risk desk',
  ['Payroll instead of a single pass', 'Frequent incidents', 'Extra verification'],
  (payroll, frequent, extra) => {
    const impact = payroll ? 1000 : 10,
      frequency = frequent ? 8 : 1
    return [
      (frequent ? '8 incidents' : '1 incident') + ' per year × ' + impact + ' fictional credits of harm',
      extra
        ? 'Model assumes half as many incidents and 80 credits of staff time'
        : 'No extra verification cost',
      'Annual cost estimate · ' +
        (extra ? (frequency * impact) / 2 + 80 : frequency * impact) +
        ' credits',
    ]
  },
)
const credentials = board(
  'Account audit',
  ['Unique passwords', 'Managed password hashing', 'Per-account salts'],
  (unique, managed, salt) => [
    unique ? 'Separate credentials' : 'Reuse links two sites',
    managed ? 'Managed verifier selected' : 'Storage review needed',
    !managed
      ? 'Check storage before launch'
      : salt
        ? 'Unique salt policy active'
        : 'Missing per-account salt policy',
  ],
)
const session = board(
  'Session ledger',
  ['Disable central sign-in', 'Revoke kiosk session', 'Revoke office session'],
  (disabled, kiosk, office) => [
    disabled ? 'New sign-in blocked' : 'New sign-in available',
    kiosk ? 'Kiosk signed out' : 'Kiosk still active',
    office ? 'Office signed out' : 'Office session still active',
  ],
)
const deadline = board(
  'Migration calendar',
  ['Keep records for 20 years', 'Vendor support for 10 years', 'Migration owner assigned'],
  (long, support, owner) => [
    long ? 'Retention · 20 years' : 'Retention · 3 years',
    support ? 'Support · 10 years' : 'Support · 2 years',
    !owner
      ? 'Assign a review owner'
      : long || !support
        ? 'Plan for a support gap'
        : 'Support covers retention. Review regularly.',
  ],
)
const development = board(
  'Data handling review',
  ['Render user text safely', 'Bind query values', 'Use narrow file API'],
  (safe, bound, narrow) => [
    safe ? 'Text stays data' : 'Review display boundary',
    bound ? 'Query structure fixed' : 'Check value separation',
    narrow ? 'File access limited to export' : 'Review unnecessary interpreter access',
  ],
)
const identity = board(
  'Sign-in desk',
  ['Owner verified', 'Staff role assigned', 'Ticket desk online'],
  (id, role, on) => [
    id ? 'Identity verified' : 'Identity unknown',
    role ? 'Role allows refunds' : 'No refund rights',
    !on ? 'Desk offline' : !id ? 'Verify owner first' : role ? 'Refund permitted' : 'View only',
  ],
)
const factors = board(
  'Recovery desk',
  ['Phone missing', 'Backup key enrolled', 'Identity checked by staff'],
  (lost, key, verified) => [
    lost ? 'Phone unavailable' : 'Phone available',
    key ? 'Independent key available' : 'No spare factor',
    !lost
      ? 'Normal sign-in'
      : key
        ? 'Use backup key'
        : verified
          ? 'Supervised recovery'
          : 'Hold request for verification',
  ],
)
const origin = board(
  'Message desk',
  ['Familiar display name', 'Verified destination', 'Urgent request'],
  (known, match, rush) => [
    known ? 'From “City support”' : 'Sender unfamiliar',
    rush ? 'Pressure to approve' : 'Routine message',
    match
      ? 'Known destination. Verify intent separately.'
      : 'Destination unverified. Use a trusted contact.',
  ],
)
const vault = board(
  'Archive access',
  ['Disk encrypted', 'Session open', 'Recovery key in bag'],
  (enc, open, bag) => [
    enc ? 'Protected at rest' : 'Unencrypted',
    open
      ? 'Session already unlocked'
      : bag
        ? 'Key travels with device'
        : 'No open session or key in bag',
    enc && !open && !bag
      ? 'Disk barrier active. Check other copies.'
      : 'Possible local exposure. Review access.',
  ],
)
const trust = board(
  'Publisher check',
  ['Digest matches', 'Signature verified', 'Publisher approved'],
  (same, signed, known) => [
    same ? 'Content reference matches' : 'Digest mismatch',
    signed ? 'Signing key verified' : 'Signature unverified',
    same && signed && known ? 'Provenance checks pass. Review suitability.' : 'Hold for verification',
  ],
)
const backup = board(
  'Restore rehearsal',
  ['Live copy deleted', 'Separate snapshot', 'Restore test passed'],
  (gone, separate, pass) => [
    gone ? 'Live copy missing' : 'Live copy available',
    separate ? 'Snapshot isolated' : gone ? 'Deletion synced' : 'Mirror online',
    gone && !separate
      ? 'No recovery copy'
      : pass
        ? 'Sample recovered. Review recency.'
        : 'Recovery unverified',
  ],
)
const channel = board(
  'Message route',
  ['HTTPS enabled', 'End-to-end content encryption', 'VPN enabled'],
  (tls, e2e, vpn) => [
    vpn ? 'First hop through VPN' : 'Direct first hop',
    tls
      ? 'Transport protected to provider'
      : e2e
        ? 'Content protected, transport exposed'
        : 'Visible content in transit',
    e2e ? 'Relay sees metadata only' : 'Relay can read message',
  ],
)
const network = board(
  'Network simulator',
  ['Visitor booking route', 'Visitor staff route', 'Checkout healthy'],
  (book, staff, ok) => [
    book ? 'Visitor → booking desk' : 'Booking route closed',
    staff ? 'Visitor → staff records exposed' : 'Staff records isolated',
    !book
      ? 'Sales offline'
      : !ok
        ? 'Page loads, checkout fails'
        : staff
          ? 'Hold opening. Staff route exposed.'
          : 'Limited sales ready',
  ],
)
const health = board(
  'Service monitor',
  ['Festival demand', 'Extra capacity', 'Endpoint warning'],
  (busy, extra, alert) => [
    busy ? 'Demand · 120 per minute' : 'Demand · 40 per minute',
    extra ? 'Capacity · 160 per minute' : 'Capacity · 80 per minute',
    (busy && !extra ? 'Queue growing. ' : 'Queue stable. ') +
      (alert ? 'Investigate endpoint independently.' : 'No endpoint alert.'),
  ],
)
const release = board(
  'Release gate',
  ['Server checks permissions', 'Intent token validated', 'Public and staff text rendered safely'],
  (role, intent, safe) => [
    role ? 'Unauthorized refund refused' : 'Refund permission unchecked',
    intent ? 'Missing token rejected' : 'Request intent unchecked',
    !safe
      ? 'Hold both previews for safe display'
      : role && intent
        ? 'Three required checks pass'
        : 'Preview passes. Hold release.',
  ],
)
const advisory = board(
  'Advisory desk',
  ['Installed version affected', 'Known exploitation', 'Exposed service'],
  (affected, known, external) => [
    affected ? 'Version in scope' : 'Version outside advisory',
    known ? 'Listed in KEV' : 'No KEV evidence here',
    !affected
      ? 'Record version evidence'
      : known || external
        ? 'Expedite review and mitigation'
        : 'Schedule risk review. Check support.',
  ],
)
const privacy = board(
  'Privacy inspector',
  ['Allow exact location', 'Enable partner analytics', 'Offer manual stop entry'],
  (loc, partner, manual) => [
    loc ? 'Planner gets coordinates' : manual ? 'Planner gets selected stop' : 'No route input',
    partner ? 'Partner gets visit ID' : 'No analytics sent',
    !loc && !manual
      ? 'Route unavailable'
      : !loc && !partner
        ? 'Route works with minimal data'
        : 'Route works. Review optional collection.',
  ],
)
const browser = board(
  'Visit trail',
  ['Private window closed', 'Tagged link used', 'Resolver connection encrypted'],
  (closed, tag, dns) => [
    closed ? 'Private session cleared' : 'Session open',
    tag ? 'Destination receives link tag' : 'Destination sees request',
    dns ? 'Resolver still sees lookup' : 'Lookup visible on network',
  ],
)
const report = board(
  'Briefing review',
  ['Incident under 12 months', 'Associated CVE verified', 'Narration timed at 8 minutes'],
  (recent, cve, voice) => [
    recent ? 'Inside new date window' : 'Recheck date requirement',
    cve ? 'Identifier confirmed' : 'Missing associated CVE',
    recent && cve && voice ? 'Ready for human review' : 'Review the January 2027 checklist',
  ],
)
export function instrument(id: string) {
  const k = id.slice('cs50cyber-'.length)
  const groups: [Board, string][] = [
    [risk, 'risk policy'],
    [credentials, 'passwords reuse storage salt'],
    [session, 'session sso'],
    [deadline, 'quantum'],
    [development, 'reflected stored escaping queries commands'],
    [identity, 'identity'],
    [factors, 'factors otp passkeys alarm restore webauthn'],
    [origin, 'endpoint social relay ssh cert boundaries'],
    [vault, 'language shared erase disk vault'],
    [trust, 'digest public signatures'],
    [backup, 'ransom recovery'],
    [channel, 'exchange transit wifi http tls strict vpn routes'],
    [network, 'ports scope firewall proxy reopen'],
    [health, 'malware availability antivirus outage'],
    [release, 'validation requests execution memory review retest'],
    [advisory, 'patches analysis source supply disclosure severity priority'],
    [browser, 'history headers fingerprint cookies tracking private dns'],
    [privacy, 'permissions consent footprint redesign'],
    [report, 'topic evidence mechanism impact storyboard briefing'],
  ]
  const chosen = groups.find(([, keys]) => keys.split(' ').includes(k))
  if (!chosen) throw Error('Unknown scenario ' + id)
  return chosen[0]
}
export function observe(b: Board, state: number) {
  return b.observe(!!(state & 1), !!(state & 2), !!(state & 4))
}
