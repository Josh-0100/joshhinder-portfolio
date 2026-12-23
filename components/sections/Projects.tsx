import ButtonLink from '@/components/ui/ButtonLink'
import FadeIn from '@/components/ui/FadeIn'
import ProjectCard from '@/components/ui/ProjectCard'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import { featuredProjects } from '@/content/projects'

export default function Projects() {
  return (
    <Section id="work">
      <SectionHeader id="work" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((project, i) => (
          <FadeIn key={project.slug}>
            <ProjectCard project={project} index={i} />
          </FadeIn>
        ))}
      </div>
      <ButtonLink button={{ label: 'Open all projects', href: '/projects', variant: 'secondary' }} className="mt-10" />
    </Section>
  )
}
