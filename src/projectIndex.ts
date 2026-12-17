// Index-only copy and worked examples. The four case studies in content.ts also
// drive the scroll choreography; prototypes deliberately stay out of that array.
export const filters = ['All', 'AI agents', 'Onchain', 'Games', 'Lab'] as const
export type Filter = typeof filters[number]

export const notes: Record<string, { line: string; topics: Filter[] }> = {
  sooth: {
    line: 'Five AI jurors stake NEAR on answers they reveal together.',
    topics: ['AI agents', 'Onchain'],
  },
  sealroom: {
    line: 'Three AI reviewers read the same code in isolation. A human makes the call.',
    topics: ['AI agents'],
  },
  predictarc: {
    line: 'Yes or no markets on Arc, with USDC payouts and early cash-out.',
    topics: ['Onchain'],
  },
  heldby: {
    line: 'An AI referee checks freelance work against the brief before releasing USDC.',
    topics: ['AI agents', 'Onchain'],
  },
  'cipher-gulch': {
    line: 'A multiplayer western with secrets that stay encrypted on Sepolia.',
    topics: ['Games', 'Onchain'],
  },
}

export type Experiment = {
  name: string
  stage: string
  topics: Filter[]
  question: string
  rule: string
  unit: string
  threshold: number
  scale: number
  choices: { label: string; value: number; result: string }[]
  links: { label: string; url: string }[]
}

export const lab: Experiment[] = [
  {
    name: 'Breakwater',
    stage: 'Arc testnet',
    topics: ['Onchain', 'Lab'],
    question: 'How much can a vault invest?',
    rule: 'A mock vault must keep 40% in cash. Compare two allocations against that rule.',
    unit: '% cash',
    threshold: 40,
    scale: 100,
    choices: [
      { label: 'Invest 75%', value: 25, result: 'Blocked' },
      { label: 'Invest 55%', value: 45, result: 'Allowed' },
    ],
    links: [
      { label: 'Open demo', url: 'https://breakwater-arc.vercel.app/' },
      { label: 'Testnet receipt', url: 'https://testnet.arcscan.app/tx/0x2ff1e5fabd431bb6c5c7add5e6cf6dce8f566d3e66b75eb6182dd04884bbb1ff' },
    ],
  },
  {
    name: 'Obsidian',
    stage: 'Local prototype',
    topics: ['Lab'],
    question: 'Can three banks settle with less cash?',
    rule: 'After offsetting 220 units of simulated debt, one bank owes the other two 50 in total. Change its balance.',
    unit: ' units',
    threshold: 50,
    scale: 100,
    choices: [
      { label: 'Start with 40', value: 40, result: 'Deferred' },
      { label: 'Start with 60', value: 60, result: 'Settled' },
    ],
    links: [],
  },
]
