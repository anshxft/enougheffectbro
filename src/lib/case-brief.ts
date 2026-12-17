type Brief = {
  format: string
  network: string
  decision: string
  source?: { url: string; label: string }
}

export const caseBriefs: Record<string, Brief> = {
  sooth: { format: 'Agent oracle', network: 'NEAR testnet', decision: 'Seal agent answers first, then reveal them together so one agent cannot simply follow another.' },
  sealroom: { format: 'Review workflow', network: 'Switch + Discord', decision: 'Keep the reviewers independent until every verdict is in. Give the final decision to a human.' },
  predictarc: { format: 'Prediction markets', network: 'Arc mainnet', decision: 'Give traders a way to exit before the deadline instead of tying each position to settlement.' },
  heldby: { format: 'Milestone escrow', network: 'Arc · USDC', decision: 'An arbiter can resolve a dispute, but can only split the escrow between the original two parties.' },
  'cipher-gulch': {
    format: 'Multiplayer browser game', network: 'Ethereum Sepolia',
    decision: 'Use encrypted game state so players cannot read the outcome of a sealed crate before opening it.',
    source: { label: 'Source & testnet notes', url: 'https://github.com/anshxft/cipher-gulch' },
  },
}
