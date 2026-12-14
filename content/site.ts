import type { Link } from './projects'

export type Section = { nav: string; kicker: string; title: string; intro?: string }

export const sections = {
  work: {
    nav: 'Work',
    kicker: 'Portfolio',
    title: 'Selected work',
    intro: 'Three things I built, from a live App Store app to the tooling I use to build it.',
  },
  'how-i-work': { nav: 'How I work', kicker: 'Approach', title: 'Agents write the code. I own what ships.' },
  skills: {
    nav: 'Skills',
    kicker: 'Capabilities',
    title: 'Skills',
    intro: 'What I have used in production, what I have studied, and the tools I work with every day.',
  },
  experience: { nav: 'Background', kicker: 'Background', title: 'Education & leadership' },
  contact: { nav: 'Contact', kicker: 'Contact', title: "Let's work together." },
} as const satisfies Record<string, Section>

export type SectionId = keyof typeof sections

export const sectionNumber = (id: SectionId) =>
  String(Object.keys(sections).indexOf(id) + 1).padStart(2, '0')

const email: Link = { label: 'Email', href: 'mailto:Joshhinder@icloud.com' }
const linkedIn: Link = { label: 'LinkedIn', href: 'https://www.linkedin.com/in/joshua-hinder-bbb6a2349/' }
const gitHub: Link = { label: 'GitHub', href: 'https://github.com/Josh-0100' }

const degree = 'Computer Science with Software Development at the University of Liverpool.'
const builtGeniva = "I built Geniva, a social app for student societies that's live on the App Store."

export type ButtonLink = Link & { variant: 'primary' | 'secondary' }

export const hero = {
  name: 'Joshua Hinder',
  status: 'Looking for a year-in-industry placement and an internship',
  tagline: { lead: 'I build products', accent: 'and ship them.' },
  paragraphs: [
    `${degree} I'm looking for a year-in-industry placement and an internship, starting July or September 2027.`,
    `${builtGeniva} I work by directing AI coding agents and checking what they produce, so I spend my time on product, security and the decision to ship.`,
  ],
  buttons: [
    { label: 'Email me', href: email.href, variant: 'primary' },
    { label: 'See Geniva', href: '#geniva', variant: 'secondary' },
    { ...linkedIn, variant: 'secondary' },
    { ...gitHub, variant: 'secondary' },
  ] satisfies ButtonLink[],
}

export const siteMetadata = {
  title: `${hero.name} · ${hero.tagline.lead} ${hero.tagline.accent}`,
  description: `${degree} ${builtGeniva}`,
}

export const howIWorkSteps = [
  { title: 'Decide what to build', detail: 'Product calls stay with me, not the agent.' },
  { title: 'Read every change', detail: 'Every diff gets reviewed and tested on the real app.' },
  { title: 'Ship on evidence', detail: 'Checks have to pass before anything is called done.' },
]

export const howIWork =
  'Most of my code is written by AI agents I direct. My job is the parts they get wrong: deciding what to build, reading every change, testing on the real app and refusing to ship without evidence. I built the verification factory because "the agent said it\'s done" isn\'t evidence.'

export const contact = {
  lead: 'Hiring for a year-in-industry placement or an internship? I would like to hear about it.',
  links: [email, linkedIn, gitHub],
  buttons: [
    { label: 'Joshhinder@icloud.com', href: email.href, variant: 'primary' },
    { ...linkedIn, variant: 'secondary' },
    { ...gitHub, variant: 'secondary' },
  ] satisfies ButtonLink[],
  location: 'Based in Liverpool and Manchester.',
}
