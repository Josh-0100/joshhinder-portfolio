import ButtonLink from '@/components/ui/ButtonLink'
import Nav from '@/components/ui/Nav'
import { contact } from '@/content/site'

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <main className="pt-14 pb-32 px-6">
        <div className="max-w-3xl mx-auto">
          {children}
          <aside aria-label="Contact" className="mt-16 border-t border-neutral-200 dark:border-neutral-800 pt-10">
            <p className="text-lg text-neutral-600 dark:text-neutral-400">{contact.lead}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {contact.buttons.map((button) => (
                <ButtonLink key={button.href} button={button} />
              ))}
            </div>
          </aside>
        </div>
      </main>
    </>
  )
}
