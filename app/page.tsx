import Nav from '@/components/ui/Nav'
import Hero from '@/components/sections/Hero'
import Geniva from '@/components/sections/Geniva'
import Crm from '@/components/sections/Crm'
import OtherWork from '@/components/sections/OtherWork'
import HowIBuild from '@/components/sections/HowIBuild'
import Toolkit from '@/components/sections/Toolkit'
import Experience from '@/components/sections/Experience'
import Contact from '@/components/sections/Contact'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Geniva />
        <Crm />
        <OtherWork />
        <HowIBuild />
        <Toolkit />
        <Experience />
        <Contact />
      </main>
    </>
  )
}
