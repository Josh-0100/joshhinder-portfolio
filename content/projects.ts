import type { StaticImageData } from 'next/image'
import homeFeed from '@/public/geniva/10-home-feed.png'
import pubCrawl from '@/public/geniva/32-event-pubcrawl.png'
import channels from '@/public/geniva/41-channels.png'
import stationsLanded from '@/public/verification-factory/stations-landed.png'
import stationsFailed from '@/public/verification-factory/stations-failed.png'
import stationEvidence from '@/public/verification-factory/station-evidence.png'
import passportOnboarding from '@/public/vulpus/passport-onboarding.png'
import careersDashboard from '@/public/vulpus/careers-dashboard.png'
import jobsBoard from '@/public/vulpus/jobs-board.png'
import employerShortlists from '@/public/vulpus/employer-shortlists.png'
import senderCheckCover from '@/public/uk-sender-check/cover.png'
import senderCheckResults from '@/public/uk-sender-check/results.png'
import senderCheckAccessCode from '@/public/uk-sender-check/access-code.png'

export type Placeholder = `[${string}]`

export type Link = { label: string; href: string }

export type Screenshot = { src: StaticImageData; alt: string; caption?: string }

export type Project = {
  slug: string
  category: string
  name: string
  credit?: string
  summary: string
  facts: string[]
  links: Link[]
  cover?: Screenshot
  screenshots?: Screenshot[] | Placeholder
  sampleDataNote?: string
}

export const genivaSampleDataNote =
  'The people, posts and events in these screenshots are sample data, not real users.'

export const genivaScreenshots: Screenshot[] = [
  { src: homeFeed, alt: 'Geniva home feed' },
  { src: pubCrawl, alt: 'Geniva pub crawl event with its route' },
  { src: channels, alt: 'Geniva society and committee channels' },
]

export const vulpusShots = {
  passport: {
    src: passportOnboarding,
    alt: 'Vulpus onboarding: a question on the left and the student passport filling in on the right',
    caption: 'Onboarding. The passport on the right fills in as the student answers.',
  },
  careers: {
    src: careersDashboard,
    alt: 'Vulpus careers team dashboard listing the four things that need the team this week',
    caption: 'Careers team dashboard. Only the decisions that need a person reach this list.',
  },
  jobs: {
    src: jobsBoard,
    alt: 'Vulpus jobs board showing a student their top five roles and how to apply to one',
    caption: 'Jobs board. Each student sees a top five, with how to apply to each employer.',
  },
  shortlists: {
    src: employerShortlists,
    alt: 'Vulpus employer shortlist ranking five students by the evidence on their passports',
    caption: 'Employer shortlist. Five students per role, ranked by the evidence they have shown.',
  },
} satisfies Record<string, Screenshot>

export const factoryShots = {
  landed: {
    src: stationsLanded,
    alt: 'Verification factory dashboard: a change has passed every station and landed',
    caption: 'A change that passed every station and landed.',
  },
  failed: {
    src: stationsFailed,
    alt: 'Verification factory dashboard: the static station failed, later stations were not reached and the change went to the repair dock',
    caption: 'A failing test stops the line. Later stations never run, and the change goes to the repair dock.',
  },
  evidence: {
    src: stationEvidence,
    alt: 'Verification factory station detail showing each check, its command, result and time',
    caption: 'Each station shows the exact command it ran, its result and its output.',
  },
} satisfies Record<string, Screenshot>

export const senderCheckSampleDataNote =
  'The results shown come from a stand-in for Companies House used in testing, not live register data.'

export const senderCheckShots = {
  cover: {
    src: senderCheckCover,
    alt: 'UK sender check results: one prospect OK to email, one to review, one that needs consent',
  },
  results: {
    src: senderCheckResults,
    alt: 'UK sender check page with three prospects pasted in and a results table giving each a verdict, a reason and the matched company',
    caption: 'Paste a list, press Check, and each prospect gets a verdict, the reason, and the company it matched.',
  },
  accessCode: {
    src: senderCheckAccessCode,
    alt: 'UK sender check refusing to run without an access code',
    caption: 'Without the access code, the server refuses to run checks.',
  },
} satisfies Record<string, Screenshot>

export const projects: Project[] = [
  {
    slug: 'geniva',
    category: 'Live on iOS',
    name: 'Geniva',
    summary:
      'A social app for Liverpool student societies: events, committee tools, channels and photo dumps. Live on iOS since September 2026, with an Android build at geniva.co.uk/android.',
    facts: [
      'Live on the App Store',
      '239 merged pull requests across 4 repos',
      'Expo / React Native, Node, Postgres',
    ],
    links: [
      { label: 'App Store', href: 'https://apps.apple.com/gb/app/geniva/id6768675820' },
      { label: 'geniva.co.uk', href: 'https://geniva.co.uk' },
      { label: 'Case study', href: '/projects/geniva' },
    ],
    screenshots: genivaScreenshots,
    sampleDataNote: genivaSampleDataNote,
  },
  {
    slug: 'vulpus',
    category: 'Careers platform',
    name: 'Vulpus',
    credit: 'with Ethan Baxter',
    summary:
      'A careers platform that universities run as their own, in place of one-size-fits-all job boards. I built the student onboarding "passport", the student, careers-team and employer dashboards, and a skills-and-evidence log. Careers teams also get a CRM, which Ethan built.',
    facts: ['Next.js 16', '2 merged PRs, 3 in review', 'Co-built with Ethan Baxter'],
    links: [{ label: 'Case study', href: '/projects/vulpus' }],
    cover: vulpusShots.passport,
    sampleDataNote: 'The screenshot shows sample data.',
  },
  {
    slug: 'verification-factory',
    category: 'Developer tooling',
    name: 'Verification factory',
    summary:
      "A tool that makes AI coding agents prove a change works before they call it done. It runs a project's checks as stations, cheapest first, shows a live dashboard, and hooks into Claude Code so an agent that tries to finish with a failing check is sent back to fix it. Based on Lauren Tan's talk on trusting coding agents. Not affiliated.",
    facts: ['Node', 'Open source', '51 tests'],
    links: [
      { label: 'GitHub', href: 'https://github.com/Josh-0100/verification-factory' },
      { label: 'Case study', href: '/projects/verification-factory' },
    ],
    cover: factoryShots.landed,
  },
  {
    slug: 'uk-sender-check',
    category: 'Compliance tool',
    name: 'UK sender check',
    summary:
      'Checks a prospect list against Companies House before cold email. Under UK PECR rules, sole traders and some partnerships count as individuals and need consent first, so each prospect is labelled OK to email, Review or Needs consent.',
    facts: ['Next.js, Node', 'Companies House API', '24 tests'],
    links: [{ label: 'Case study', href: '/projects/uk-sender-check' }],
    cover: senderCheckShots.cover,
    sampleDataNote: senderCheckSampleDataNote,
  },
]

export const featuredProjects = projects.slice(0, 3)
