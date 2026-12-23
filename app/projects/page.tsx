import ProjectCard from '@/components/ui/ProjectCard'
import { projects } from '@/content/projects'

export const metadata = {
  title: 'All projects',
}

export default function AllProjects() {
  return (
    <>
      <h1 className="text-4xl font-bold tracking-tight mb-10 mt-12">All projects</h1>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </>
  )
}
