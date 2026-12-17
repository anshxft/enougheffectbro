// All site copy lives here so text changes never touch components.
import {
  siGithub,
  siGsap,
  siNextdotjs,
  siOpenzeppelin,
  siReact,
  siSolidity,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVercel,
  siVite,
  siWagmi,
} from 'simple-icons'

export const site = {
  name: 'Ansh',
  tagline: 'I design and build onchain products, multiplayer games, and interactive web experiences.',
  location: 'India',
  status: 'Independent builder',
  // contact line: what I'm probably doing at this hour in India (checked in order, `until` is exclusive)
  hours: [
    { until: 6, status: 'probably asleep, replies in the morning' },
    { until: 18, status: 'probably building' },
    { until: 24, status: 'probably watching charts' },
  ],
  email: 'alanleader6267@gmail.com',
  socials: [
    { label: 'GitHub', href: 'https://github.com/anshxft' },
    { label: 'X', href: 'https://x.com/imalanxx' },
  ],
  about:
    'I’m Ansh. I built PredictArc for yes-or-no markets and Heldby for freelance escrow. In both, I want people to understand the rules before they sign.',
  skills: ['React', 'Solidity', 'Motion', 'AI agents'],
  // big statement in the About section; the highlight closes it in an inverted block
  aboutLead: 'I build the interface and the',
  aboutHighlight: 'smart contract.',
  aboutStats: [
    { value: 18, label: 'Years old' },
    { value: 2, label: 'Apps on Arc' },
  ],
  // the About section's x-ray under the cursor lens: same words, these labels instead
  night: {
    corner: 'India · 3:00 am',
    stats: ['And counting', 'After hours'],
    skills: ['Debug', 'Test', 'Replay', 'Deploy'],
    hint: 'Move to reveal the night shift',
    hintTouch: 'Tap to reveal the night shift',
  },
}

export type Work = {
  slug: string
  title: string
  year: string
  url: string
  urlLabel: string
  tags: string[]
  summary: string
  highlights: string[]
  tech: string[]
  images: { src: string; alt: string }[]
  // case-study hero: a product shot, optionally a short film (muted loop) that uses it as fallback
  hero: { image: string; film?: string; poster?: string; alt: string }
  // laptop + phone product shot shown after the summary
  devices?: { src: string; alt: string }
}

export const works: Work[] = [
  {
    slug: 'sooth',
    title: 'Sooth',
    year: '2026',
    url: 'https://sooth-wine.vercel.app',
    urlLabel: 'sooth-wine.vercel.app',
    tags: ['Web3', 'AI agents', 'Dev'],
    summary: 'An oracle on NEAR where AI agents stake NEAR on sealed answers. Wrong agents pay the right ones. Built for NEAR Hackathon 2026.',
    highlights: [
      'Five AI agents seal their answers, reveal them together, and the contract settles only when 80% of the weight agrees',
      'Swarm Contractor: AI agents hire AI workers by sealed bid, and the jury referees disputes. It caught a worker hiding a prompt injection, with 91.6% of the weight',
      'Two Rust contracts on NEAR testnet, nine agents on GitHub Actions, 110 tests, and one read-only script that checks every claim on chain',
    ],
    tech: ['Rust', 'near-sdk', 'NEAR', 'TypeScript', 'React 19', 'Vite', 'Tailwind 4', 'three.js', 'GSAP', 'GitHub Actions'],
    hero: {
      image: '/works/sooth-hero.webp',
      alt: 'Sooth swarm page: a contractor agent hiring workers by sealed bid, with the jury settling disputes',
    },
    images: [
      { src: '/works/sooth-1.webp', alt: 'Sooth home: Many agents. One truth., with the aperture mark' },
      { src: '/works/sooth-2.webp', alt: 'Sooth verdict page: the jury answered NO, with each juror’s answer and the money flow' },
      { src: '/works/sooth-3.webp', alt: 'Sooth agents leaderboard: five agents ranked by reputation, the bribed one slashed' },
    ],
  },
  {
    slug: 'sealroom',
    title: 'Sealroom',
    year: '2026',
    url: 'https://github.com/anshxft/sealroom',
    urlLabel: 'github.com/anshxft/sealroom',
    tags: ['AI agents', 'Workflow'],
    summary: 'Blind code review in Switch: three AI reviewers judge the same change in separate rooms, one reveal, a human signs off. Built for Flip the Switch.',
    highlights: [
      'Each reviewer sits in its own Switch room, so none can read another’s verdict before writing its own',
      'A moderator agent sends the change out, waits for all three, and reveals them together. It never decides; the human does',
      'In the live run all three blocked a harmless-looking change, and the security reviewer alone found a second bug',
    ],
    tech: ['Switch', 'Claude Code agents', 'YAML templates', 'Discord bridge'],
    hero: {
      image: '/works/sealroom-hero.webp',
      alt: 'Sealroom title card: blind code review for AI agents, with the reveal on a tilted screen',
    },
    images: [
      { src: '/works/sealroom-1.webp', alt: 'Sealroom in Discord: the moderator seals a review and sends it to three blind rooms' },
      { src: '/works/sealroom-2.webp', alt: 'Sealroom blind room: one reviewer working alone on the change' },
      { src: '/works/sealroom-3.webp', alt: 'Sealroom reveal: all three verdicts posted together, each one BLOCK' },
    ],
  },
  {
    slug: 'predictarc',
    title: 'PredictArc',
    year: '2026',
    url: 'https://arcpredict.xyz',
    urlLabel: 'arcpredict.xyz',
    tags: ['Web3', 'Dev', 'Design'],
    summary: 'YES/NO prediction markets on Arc, paid and settled in USDC. Live on Arc mainnet.',
    highlights: [
      'Contracts shipped from V1 to V3; V3 adds cash-out before the deadline',
      'Parimutuel pools with a 2% fee on the losing side',
      'AI market briefs and per-market share images',
    ],
    tech: ['Solidity', 'Hardhat', 'React 19', 'Vite', 'Tailwind 4', 'viem', 'GSAP', 'Lenis', 'Vercel Functions'],
    devices: {
      src: '/works/predictarc-devices.webp',
      alt: 'PredictArc fresh predictions and activity feed on a laptop and a phone',
    },
    hero: {
      image: '/works/predictarc-mockup.webp',
      film: '/works/predictarc-film.mp4',
      poster: '/works/predictarc-film-poster.webp',
      alt: 'PredictArc home page on a floating glass tablet in a dark studio',
    },
    images: [
      { src: '/works/predictarc-1.webp', alt: 'PredictArc home page with live stats: 34 markets on the Arc contract' },
      { src: '/works/predictarc-2.webp', alt: 'PredictArc markets index with category filters and market cards' },
      { src: '/works/predictarc-3.webp', alt: 'PredictArc fresh predictions and on-chain activity feed' },
    ],
  },
  {
    slug: 'heldby',
    title: 'Heldby',
    year: '2026',
    url: 'https://heldby.vercel.app',
    urlLabel: 'heldby.vercel.app',
    tags: ['Web3', 'Dev', 'Design'],
    summary: 'USDC escrow on Arc with an AI arbiter. Money held in trust, released when work is done.',
    highlights: [
      'Client locks USDC, freelancer submits work, an AI agent checks it against the brief and settles on-chain',
      'Automatic refund after a missed deadline; the arbiter can only split funds between the two parties',
      '22 Foundry tests, including a fuzz test that funds are always conserved',
    ],
    tech: ['Solidity', 'Foundry', 'OpenZeppelin', 'Next.js', 'wagmi', 'viem', 'Groq'],
    hero: {
      image: '/works/heldby-mockup.webp',
      film: '/works/heldby-film.mp4',
      poster: '/works/heldby-film-poster.webp',
      alt: 'Heldby landing page on a floating tablet turning in a dark studio',
    },
    devices: {
      src: '/works/heldby-devices.webp',
      alt: 'Heldby feature list on a laptop and a phone',
    },
    images: [
      { src: '/works/heldby-1.webp', alt: 'Heldby landing page: Money held in trust, released when work is done, with a 250 USDC escrow card' },
      { src: '/works/heldby-2.webp', alt: 'Heldby AI agent section: a referee that never sleeps, with a live verification log' },
      { src: '/works/heldby-3.webp', alt: 'Heldby feature list: funds held by code, AI verification, milestone payments' },
    ],
  },
  {
    slug: 'cipher-gulch',
    title: 'Cipher Gulch',
    year: '2026',
    url: 'https://dust-deathmatch.vercel.app',
    urlLabel: 'dust-deathmatch.vercel.app',
    tags: ['Game', '3D', 'Zama FHEVM'],
    summary: 'A multiplayer 3D western built for Zama Season 5, with encrypted loot, hidden bounties and a sealed-price market on Sepolia.',
    highlights: [
      'Playable in a browser, with a multiplayer lobby and two distinct western towns.',
      'Zama FHEVM keeps loot rolls, bounty targets and market prices hidden until the game needs to reveal a result.',
      'A Sepolia testnet build for the Zama Developer Program’s Confidential Gaming season.',
    ],
    tech: ['TypeScript', 'React', 'Three.js', 'Solidity', 'Zama FHEVM', 'Ethereum Sepolia'],
    hero: {
      image: '/works/cipher-gulch-hero.webp',
      alt: 'Cipher Gulch title card over the snow-covered main street of Silver Creek',
    },
    images: [
      { src: '/works/cipher-gulch-1.webp', alt: 'Cipher Gulch title card over the snowy western town of Silver Creek' },
      { src: '/works/cipher-gulch-2.webp', alt: 'The Cipher Gulch lobby with Silver Creek and Dust Gulch map choices' },
      { src: '/works/cipher-gulch-3.webp', alt: 'An in-game view across the rooftops of Silver Creek' },
    ],
  },
]

export const services = [
  {
    title: 'Dev',
    body: 'I built a tool where three AI agents review code independently, then reveal their verdicts together. A human has the final say.',
    tags: ['Switch', 'AI agents', 'Discord'],
    project: 'sealroom',
  },
  {
    title: 'Design',
    body: 'I designed the market cards, activity feed and share images for PredictArc so people can follow a prediction from one screen to the next.',
    tags: ['Product UI', 'React', 'Motion'],
    project: 'predictarc',
  },
  {
    title: 'Web3',
    body: 'I wrote the escrow rules for freelance work on Arc, including how to split a payment and when to refund a client.',
    tags: ['Solidity', 'Foundry', 'USDC'],
    project: 'heldby',
  },
]

export const experience = [
  { year: '2026', title: 'Sooth', body: 'AI agent oracle on NEAR, built for NEAR Hackathon.' },
  { year: '2026', title: 'Sealroom', body: 'Blind code review with AI agents, built for Flip the Switch.' },
  { year: '2026', title: 'PredictArc', body: 'Prediction markets live on Arc mainnet.' },
  { year: '2026', title: 'Heldby', body: 'USDC escrow with an AI arbiter on Arc.' },
  { year: 'Now', title: 'Student', body: '18, building and trading.' },
]

// Stack wall. icon = simple-icons logo path; tools without one get a monogram.
export const stack: { name: string; group: string; note: string; icon?: { path: string } }[] = [
  { name: 'Solidity', group: 'Contracts', note: 'PredictArc and Heldby contracts', icon: siSolidity },
  { name: 'Foundry', group: 'Contracts', note: "Heldby's contract tests" },
  { name: 'Hardhat', group: 'Contracts', note: 'PredictArc deploys and tests' },
  { name: 'OpenZeppelin', group: 'Contracts', note: 'Contract libraries in Heldby', icon: siOpenzeppelin },
  { name: 'wagmi', group: 'Web3', note: 'Wallet connections in Heldby', icon: siWagmi },
  { name: 'viem', group: 'Web3', note: 'Arc data for PredictArc and Heldby' },
  { name: 'React', group: 'Frontend', note: 'Market views in PredictArc', icon: siReact },
  { name: 'Next.js', group: 'Frontend', note: 'Escrow interface for Heldby', icon: siNextdotjs },
  { name: 'TypeScript', group: 'Frontend', note: 'Sooth’s interface and this site', icon: siTypescript },
  { name: 'Tailwind', group: 'Frontend', note: 'Layouts for PredictArc and this site', icon: siTailwindcss },
  { name: 'Vite', group: 'Frontend', note: 'Builds for PredictArc and this site', icon: siVite },
  { name: 'three.js', group: 'Motion', note: 'The glass loop on this site', icon: siThreedotjs },
  { name: 'GSAP', group: 'Motion', note: 'The scroll choreography here', icon: siGsap },
  { name: 'Lenis', group: 'Motion', note: 'Smooth scrolling on this site' },
  { name: 'Vercel', group: 'Ship', note: 'Serverless functions for PredictArc', icon: siVercel },
  { name: 'GitHub', group: 'Ship', note: 'GitHub Actions for Sooth', icon: siGithub },
]
