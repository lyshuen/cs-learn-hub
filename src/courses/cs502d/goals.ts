export default [
  [
    {
      id: 'P0.1',
      name: 'Autonomous tracking',
      goal: 'Either side or both must continuously try to intercept along the Y axis. Mark the AI control site in comments. Show sustained autonomous movement through a rally.',
      lessons: '11–12',
    },
  ],
  [
    {
      id: 'P1.1',
      name: 'Opening size',
      goal: 'Vary vertical clearance independently of obstacle position.',
      lessons: '16,19,21',
    },
    {
      id: 'P1.2',
      name: 'Spawn spacing',
      goal: 'Vary elapsed time between successive pairs. A moving gap alone cannot demonstrate this.',
      lessons: '16,19,21',
    },
    {
      id: 'P1.3',
      name: 'Medals',
      goal: 'Display three distinct images tied to chosen score tiers beside the run score. Rehearse exact thresholds.',
      lessons: '18–19',
    },
    {
      id: 'P1.4',
      name: 'Pause',
      goal: 'Toggle with a key. Show a large central pause symbol and a cue. Freeze gameplay and music, then resume both from the previous position.',
      lessons: '20–21',
    },
  ],
  [
    {
      id: 'P2.1',
      name: 'Multiball',
      goal: 'Random descending pickup adds two fully functional balls on paddle contact. Demonstrate scoring, collisions and a return to one after level victory.',
      lessons: '29,31',
    },
    {
      id: 'P2.2',
      name: 'Paddle size',
      goal: 'A lost heart shrinks the paddle and a score milestone grows it. Clamp both ends and match artwork to geometry.',
      lessons: '23,26,30',
    },
    {
      id: 'P2.3',
      name: 'Locks',
      goal: 'Occasionally generate locked bricks. A normal hit cannot break one until the descending random key is caught. Check atlas selection.',
      lessons: '24,30–31',
    },
  ],
  [
    {
      id: 'P3.1',
      name: 'Time award',
      goal: 'Add one second per matched tile. Test a longer run and a cascade, documenting how intersecting sets are counted.',
      lessons: '33,39',
    },
    {
      id: 'P3.2',
      name: 'Variety',
      goal: 'Start with flat tiles only. Later patterns are worth more.',
      lessons: '32,39',
    },
    {
      id: 'P3.3',
      name: 'Shiny tiles',
      goal: 'Generate special variants at random. A horizontal match clears the row and a vertical one clears the column. Credit the clears. Timed particles are a slide extension.',
      lessons: '37,40',
    },
    {
      id: 'P3.4',
      name: 'Move validity',
      goal: 'Undo unproductive swaps. Search possible neighbour swaps and reset if none work. A settled board may still have legal moves.',
      lessons: '36,41–42',
    },
    {
      id: 'P3.5',
      name: 'Mouse',
      goal: 'Support click or drag matching with scaled pointer coordinates and guard input during falls.',
      lessons: '36,42',
    },
  ],
  [
    {
      id: 'P4.1',
      name: 'Safe spawn',
      goal: 'Always place the player over solid ground, even on an unlucky seed.',
      lessons: '50,53',
    },
    {
      id: 'P4.2',
      name: 'Key and lock',
      goal: 'Generate a randomly coloured matching pair. Acquire the key before contact can remove the lock.',
      lessons: '52–53',
    },
    {
      id: 'P4.3',
      name: 'Goal appearance',
      goal: 'Only after unlocking, assemble the goal at the far end with aligned flag and pole pieces. Visit before and after.',
      lessons: '53',
    },
    {
      id: 'P4.4',
      name: 'Next level',
      goal: 'Contact regenerates a longer route with a safe start, preserved score and updated level parameters.',
      lessons: '53',
    },
    {
      id: 'P4.5',
      name: 'Climbing',
      goal: 'Ground pillars at least four default tiles tall with full-height nonblocking ladders on both sides. Up from walking or jumping enters a visible climb. Release suspends, top caps and walking or jumping exits. Test a mid-climb jump.',
      lessons: '54',
    },
    {
      id: 'P4.6',
      name: 'Supercharge',
      goal: 'Sometimes replace a gem with a pickup. For ten seconds show particles, prevent enemy damage and destroy enemies on contact. Check expiry.',
      lessons: '55',
    },
  ],
  [
    {
      id: 'P5.1',
      name: 'Recovery',
      goal: 'Defeated enemies sometimes drop a heart. Collect once for two health units capped at six. Demonstrate both drop outcomes.',
      lessons: '61',
    },
    {
      id: 'P5.2',
      name: 'Carry',
      goal: 'Randomly placed pots obstruct walking. Lift from the front, animate overhead pickup and carrying movement, suppress sword attacks.',
      lessons: '65',
    },
    {
      id: 'P5.3',
      name: 'Throw',
      goal: 'Throw straight along facing. Remove on wall, enemy or travel beyond four tiles. Deal one damage on hit. Show a defeat and range expiry.',
      lessons: '66',
    },
    {
      id: 'P5.4',
      name: 'Returning item',
      goal: 'Begin without it. Place an openable chest in a room. Use E after acquisition. Rotate on a four-tile outward path, reverse early at walls or damaging hits, home to a moving owner, show availability and prevent a second launch.',
      lessons: '59,67',
    },
  ],
  [
    {
      id: 'P6.1',
      name: 'Split',
      goal: 'Space after release but before first contact yields three player projectiles with diverging velocities. Reset only when all are nearly still.',
      lessons: '71–73,75,77',
    },
    {
      id: 'P6.2',
      name: 'Materials',
      goal: 'Include glass and metal in the initial scene. Glass is more sensitive and breaks against the ground.',
      lessons: '70,76',
    },
    {
      id: 'P6.3',
      name: 'Durability',
      goal: 'Qualifying impacts destroy glass in one, wood in two and metal in three. Expose cracks after each nonterminal hit. Ignore weak contacts.',
      lessons: '72,76',
    },
    {
      id: 'P6.4',
      name: 'Joint',
      goal: 'Connect obstacles with at least one working joint and demonstrate its constraint.',
      lessons: '74,76–77',
    },
  ],
  [
    {
      id: 'P7.1',
      name: 'Growth report',
      goal: 'Immediately after the level-up message present each prior stat, increment and result in a cursorless menu. Keep ordinary menu selection intact.',
      lessons: '80,85,88',
    },
    {
      id: 'P7.2',
      name: 'Party screen',
      goal: 'Open from the field by key. Show front image, name, level and stats simultaneously. Page left and right and indicate both position and total.',
      lessons: '82,86',
    },
    {
      id: 'P7.3',
      name: 'Catch',
      goal: 'Offer a combat option at or below 25% HP, only with space among six. Distinguish too healthy from full. Success shows a distinct animation, adds one member and exits without XP.',
      lessons: '87–88',
    },
  ],
  [
    {
      id: 'F.1',
      name: 'Ownership and ambition',
      goal: 'Choose a distinct game with greater complexity than prior games. Most logic must be your own handwritten Lua. Reused course work can underpin it but cannot count as new work.',
      lessons: '89–90',
    },
    {
      id: 'F.2',
      name: 'Runtime',
      goal: 'Build and test in LÖVE 11.5 using Lua. Preserve evidence of a clean launch outside the Hub.',
      lessons: '91,94',
    },
    {
      id: 'F.3',
      name: 'Structure',
      goal: 'At least three reachable game states and a cohesive launch, play, ending and quit flow.',
      lessons: '92',
    },
    {
      id: 'F.4',
      name: 'Outcome',
      goal: 'A clear win or indefinite scoring plus a definite loss, playable end to end.',
      lessons: '93–94',
    },
    {
      id: 'F.5',
      name: 'Provenance',
      goal: 'Credit external assets, libraries and other contributions in source or documentation. Identify reused material explicitly.',
      lessons: '90,95',
    },
    {
      id: 'F.6',
      name: 'Documentation',
      goal: 'Multi-paragraph root README.md explains gameplay, implementation choices, complexity and distinction from prior coursework.',
      lessons: '95',
    },
    {
      id: 'F.7',
      name: 'Handoff',
      goal: 'Isolate the final branch, verify root README.md, demonstrate gameplay and complete the official delivery checklist.',
      lessons: '96',
    },
  ],
]
