export type ExperienceEntry = {
  kind: string
  title: string
  context: string
  summary?: string
}

export const experience: ExperienceEntry[] = [
  {
    kind: 'Degree',
    title: 'BSc Computer Science with Software Development',
    context: 'University of Liverpool · 2024–2029',
  },
  {
    kind: 'Leadership',
    title: 'President and Social Secretary, Gig Society',
    context: 'University of Liverpool · 2025–2027',
    summary: 'Live music events. I led a committee of 5.',
  },
  {
    kind: 'Workshop',
    title: 'LLM Debate Workshop',
    context: 'Joint workshop, University of Liverpool · November 2025',
    summary: 'How large language models argue and respond to opposing views. I tested the models and took part in the debates.',
  },
]
