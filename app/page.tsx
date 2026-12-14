import Nav from '@/components/ui/Nav'
import Hero from '@/components/sections/Hero'
import Projects from '@/components/sections/Projects'
import HowIWork from '@/components/sections/HowIWork'
import Skills from '@/components/sections/Skills'
import Experience from '@/components/sections/Experience'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Projects />
        <HowIWork />
        <Skills />
        <Experience />
      </main>
      <Contact />
    </>
  )
}
