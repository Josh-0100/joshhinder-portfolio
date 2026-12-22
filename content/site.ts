import type { Link } from './projects'

export type Section = { nav: string; title: string }

export const sections = {
  work: { nav: 'Work', title: 'Selected work' },
  skills: { nav: 'Skills', title: 'Skills' },
  experience: { nav: 'Education', title: 'Education & leadership' },
  contact: { nav: 'Contact', title: 'Contact' },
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
  status: 'Looking for a year-in-industry placement and an internship, from July or September 2027',
  buttons: [
    { label: 'Email me', href: email.href, variant: 'primary' },
    { ...linkedIn, variant: 'secondary' },
    { ...gitHub, variant: 'secondary' },
  ] satisfies ButtonLink[],
}

export const siteMetadata = {
  title: hero.name,
  description: `${degree} ${builtGeniva}`,
}

export const contact = {
  links: [email, linkedIn, gitHub],
  buttons: [
    { label: 'Joshhinder@icloud.com', href: email.href, variant: 'primary' },
    { ...linkedIn, variant: 'secondary' },
    { ...gitHub, variant: 'secondary' },
  ] satisfies ButtonLink[],
}
