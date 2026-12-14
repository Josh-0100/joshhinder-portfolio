import FadeIn from '@/components/ui/FadeIn'
import ProjectCard from '@/components/ui/ProjectCard'
import Section from '@/components/ui/Section'
import SectionHeader from '@/components/ui/SectionHeader'
import { projects } from '@/content/projects'

export default function Projects() {
  return (
    <Section id="work">
      <SectionHeader id="work" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <FadeIn key={project.slug}>
            <ProjectCard project={project} index={i} />
          </FadeIn>
        ))}
      </div>
    </Section>
  )
}
