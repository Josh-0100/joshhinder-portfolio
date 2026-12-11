export default function Contact() {
  return (
    <footer id="contact" className="px-6 pt-20 pb-12 border-t border-line scroll-mt-16">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-display font-extrabold tracking-[-0.03em] leading-none text-[clamp(1.9rem,5vw,3.5rem)] max-w-[16ch]">
          Give me a problem to take off your plate.
        </h2>
        <p className="mt-5 text-lg leading-relaxed max-w-[60ch]">
          I&apos;m looking for a summer 2027 internship or a 12-month placement from September
          2027. I can work in Liverpool, Manchester or London, or remotely.
        </p>

        <dl className="mt-9 grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 gap-y-3 max-w-xl mb-20">
          <dt className="font-mono text-[13px] text-muted pt-1">Email</dt>
          <dd>
            <a
              href="mailto:Joshhinder@icloud.com"
              className="font-medium hover:text-accent transition-colors break-all"
            >
              Joshhinder@icloud.com
            </a>
          </dd>
          <dt className="font-mono text-[13px] text-muted pt-1">LinkedIn</dt>
          <dd>
            <a
              href="https://www.linkedin.com/in/joshua-hinder-bbb6a2349/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:text-accent transition-colors"
            >
              joshua-hinder
            </a>
          </dd>
          <dt className="font-mono text-[13px] text-muted pt-1">GitHub</dt>
          <dd>
            <a
              href="https://github.com/Josh-0100"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:text-accent transition-colors"
            >
              Josh-0100
            </a>
          </dd>
        </dl>

        <div className="border-t border-line pt-8 flex flex-col md:flex-row justify-between items-start gap-6 text-sm text-muted">
          <p>© 2026 Joshua Hinder. All rights reserved.</p>
          <address className="not-italic md:text-right">
            Joshua Hinder
            <br />
            124 City Road
            <br />
            London, EC1V 2NX
          </address>
        </div>
      </div>
    </footer>
  )
}
