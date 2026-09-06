import FadeIn from '@/components/ui/FadeIn'

export default function About() {
  return (
    <section id="about" className="py-32 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <p className="text-sm font-medium text-cyan-500 uppercase tracking-widest mb-4">
            About
          </p>
          <h2 className="text-4xl font-bold tracking-tight mb-6">
            Building things people actually use.
          </h2>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4">
            I am currently pursuing a Bachelor of Science in Computer Science with Software
            Development and a year in industry at the University of Liverpool, where I am
            learning the fundamentals of programming, data structures, algorithms, and software
            engineering.
          </p>
          <p className="text-lg text-neutral-600 dark:text-neutral-400 leading-relaxed">
            I am passionate about technology and its applications in various fields, and I am
            eager to apply my skills and knowledge to real world problems.
          </p>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="aspect-square rounded-3xl bg-gradient-to-br from-neutral-100 to-neutral-200 dark:from-neutral-800 dark:to-neutral-900 flex items-center justify-center">
            <span className="text-8xl font-bold tracking-tighter text-neutral-300 dark:text-neutral-700 select-none">
              JH
            </span>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
