export type SkillGroup = {
  label: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'Shipped in production',
    items: [
      'TypeScript',
      'React Native / Expo',
      'Node / Express',
      'PostgreSQL / Supabase (row-level security, migrations)',
      'Vercel',
      'Railway',
      'EAS',
    ],
  },
  { label: 'Coursework', items: ['Python', 'Java', 'Haskell'] },
  { label: 'How I work', items: ['Claude Code and agent workflows', 'Figma', 'Git / GitHub PRs'] },
]
