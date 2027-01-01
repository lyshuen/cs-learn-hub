import { lesson } from './model'
export const operations = [
  lesson(
    'capacity',
    'Design for a burst',
    'Scaling up adds capacity to one worker. Scaling out adds workers. Compare demand and capacity in the same units.',
    [
      ['Add two replicas of the app. Which direction?', 'Out', 'Up'],
      ['One worker doubles its CPU. Which direction?', 'Up', 'Out'],
      [
        'Each worker serves 30 requests per second. Enter the minimum workers for 95 with no reserve.',
        '4',
      ],
      ['Can idle CPU prove the database has spare capacity?', 'No', 'Yes'],
      ['Three workers each handle 20 per second. Total?', '60', '23'],
      ['More workers did not improve throughput. Inspect what?', 'Shared bottleneck', 'Only the CSS'],
      ['What makes a peak estimate credible?', 'Measured arrival rates', 'Total registered names'],
    ],
  ),
  lesson(
    'failover',
    'Route around failure',
    'Count healthy workers only. Replacement capacity arrives after startup and health checks. A queue may grow while the system waits.',
    [
      ['One of four workers fails. How many serve traffic?', '3', '4'],
      ['Which workers should receive new requests?', 'Healthy ones', 'All configured ones'],
      [
        'Demand is 100 per second. Two healthy workers serve 40 each. Enter the backlog added in 5 seconds.',
        '100',
      ],
      ['Does requesting a new instance add immediate capacity?', 'No', 'Yes'],
      ['Which metric exposes a growing queue?', 'Age of oldest waiting request', 'Logo size'],
      [
        'A worker is running but cannot serve traffic. Which check is missing?',
        'Readiness',
        'A static hostname',
      ],
      ['After recovery, what drains the queue?', 'Capacity above demand', 'Capacity equal to arrivals'],
    ],
  ),
  lesson(
    'replica',
    'Choose a fresh read',
    'A delayed replica can serve older state after a committed write. Read from an authoritative source when confirmation matters.',
    [
      ['Which copy confirms a new booking?', 'Write source', 'Lagging reader'],
      ['What can tolerate a short delay?', 'Public visitor count', 'Last-seat confirmation'],
      ['Source revision 21, replica revision 18. Enter the number of missing revisions.', '3'],
      ['Does failure to see a write prove it failed?', 'No', 'Yes'],
      ['Which evidence measures replication delay?', 'Commit and replay timestamps', 'CPU alone'],
      [
        'A visitor retried a successful write. Which read may have misled them?',
        'Stale copy',
        'Confirmed source',
      ],
      ['Which report must disclose an offline region?', 'A combined total', 'Only a local count'],
    ],
  ),
  lesson(
    'cache',
    'Set a freshness budget',
    'Cache only eligible public records. Limit their age and invalidate affected entries on a change. Keep private responses isolated.',
    [
      ['Which item can be shared across visitors?', 'Public timetable', 'Personal bookings'],
      [
        'A closure changes a route. What should happen immediately?',
        'Invalidate its entry',
        'Extend its lifetime',
      ],
      ['An entry was cached at 12:00:05 for 30 seconds. Enter expiry as HH:MM:SS.', '12:00:35'],
      ['May a shared entry contain another visitor’s name?', 'No', 'Yes'],
      ['What distinguishes two cached route lists?', 'Route and relevant filters', 'Server name only'],
      [
        'A list changed but its detail page is stale. What else needs clearing?',
        'Dependent keys',
        'Navigation history',
      ],
      ['Which metric checks the promise made to readers?', 'Age of served data', 'Hit rate alone'],
    ],
  ),
  lesson(
    'transport',
    'Identify trust boundaries',
    'HTTPS protects data in transit and helps authenticate a server. Public certificates identify keys. Private keys stay with their owner. Shared session keys protect traffic.',
    [
      ['Which connection protects a form in transit?', 'HTTPS', 'Plain HTTP'],
      ['Which material may be distributed?', 'Public certificate', 'Private key'],
      ['Enter the standard secure URL scheme without punctuation.', 'https'],
      ['Does transport protection enforce record ownership?', 'No', 'Yes'],
      [
        'Which key type can both endpoints use for session traffic?',
        'Shared session key',
        'Server certificate alone',
      ],
      [
        'A certificate names another host. Which property is uncertain?',
        'Server identity',
        'Page layout',
      ],
      ['Which value should stay outside a public repository?', 'Private key', 'Service hostname'],
    ],
  ),
  lesson(
    'secrets',
    'Protect a configuration',
    'Keep service credentials server-side. Authorise each request against the caller and target. Browser controls only guide interaction.',
    [
      ['Where should a service credential live?', 'Server configuration', 'Browser bundle'],
      ['Which check protects a private API object?', 'Server ownership rule', 'Disabled button'],
      [
        'Type the HTTP status for a signed-in caller denied by policy, when existence can be disclosed.',
        '403',
      ],
      ['Should a missing required secret silently grant access?', 'No', 'Yes'],
      ['Which configuration is safe to publish?', 'Display language', 'Session signing key'],
      [
        'A report shows another user’s row. Which scope is missing?',
        'Caller-specific filter',
        'Bigger page size',
      ],
      [
        'Which test demonstrates denial?',
        'Check the response and unchanged record',
        'Check button colour',
      ],
    ],
  ),
  lesson(
    'defence',
    'Defend a booking flow',
    'Validate request intent, escape untrusted display text and bind query parameters. Apply ownership checks independently of all three.',
    [
      [
        'Which control protects a cookie-authenticated form submission?',
        'CSRF validation',
        'HTML escaping alone',
      ],
      ['How should a visitor’s note be displayed?', 'Escaped as text', 'Interpreted as markup'],
      [
        'A valid signed-in user sends a valid CSRF token to edit someone else’s booking. Choose the HTTP status for a forbidden action, 200 or 403.',
        '403',
      ],
      ['Does a valid token grant ownership?', 'No', 'Yes'],
      ['Where should a quoted customer name go?', 'Bound value', 'Statement text'],
      [
        'A private list appears in a shared response. What should change?',
        'Cache eligibility',
        'Only the token',
      ],
      [
        'Which evidence tests the festival design?',
        'Failure trace and isolated callers',
        'One happy-path screenshot',
      ],
    ],
  ),
]
