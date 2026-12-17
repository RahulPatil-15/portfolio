import type { ReactNode } from 'react'
import { education, experience, me, projects, skills } from './data/content'

function ExternalLink({ href, children, className = 'link' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={className}>
      {children}
    </a>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-10">
      <h2 className="mb-6 text-sm font-medium text-muted">{title}</h2>
      {children}
    </section>
  )
}

// The theme lives on <html>, so the server and browser render the same markup.
function toggleTheme() {
  const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem('theme', theme)
  } catch {
    // storage can be blocked; the toggle still works for this visit
  }
}

export default function App() {
  return (
    <div className="mx-auto max-w-2xl px-5">
      <header className="py-12">
        <div className="mb-8 flex items-center justify-between gap-4">
          <p className="text-sm text-muted">
            <span className="mr-2 inline-block size-2 rounded-full bg-green-500" />
            {me.status}
          </p>
          <button
            type="button"
            onClick={toggleTheme}
            className="cursor-pointer rounded-md border border-line px-3 py-1 text-sm"
          >
            <span className="light:hidden">Light mode</span>
            <span className="hidden light:inline">Dark mode</span>
          </button>
        </div>
        <h1 className="text-4xl font-semibold tracking-tight">{me.name}</h1>
        <p className="mt-1 text-muted">
          {me.role}
        </p>
        <p className="mt-5 text-lg leading-relaxed">{me.intro}</p>
        <nav className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          <ExternalLink href={me.resume} className="rounded-md bg-fg px-4 py-2 font-medium text-bg">
            Résumé
          </ExternalLink>
          <a href={`mailto:${me.email}`} className="link">Email</a>
          <ExternalLink href={me.github}>GitHub</ExternalLink>
          <ExternalLink href={me.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={me.x}>X</ExternalLink>
        </nav>
      </header>

      <main>
        <Section title="Projects">
          <div className="space-y-10">
            {projects.map((p) => (
              <article key={p.name}>
                {p.image && (
                  <ExternalLink href={p.live} className="mb-4 block">
                    <img
                      src={p.image}
                      alt={`${p.name} home screen`}
                      width={1280}
                      height={800}
                      className="h-auto w-full rounded-lg border border-line"
                    />
                  </ExternalLink>
                )}
                <h3 className="text-lg font-medium">{p.name}</h3>
                <p className="mt-1">{p.summary}</p>
                <p className="text-muted">{p.detail}</p>
                <p className="mt-2 text-sm text-muted">{p.stack.join(' · ')}</p>
                <p className="mt-2 flex gap-5 text-sm">
                  {p.live && <ExternalLink href={p.live}>Live</ExternalLink>}
                  {p.paper && <ExternalLink href={p.paper}>Paper</ExternalLink>}
                  <ExternalLink href={p.code}>Code</ExternalLink>
                </p>
              </article>
            ))}
          </div>
        </Section>

        <Section title="Experience">
          <h3 className="font-medium">
            {experience.role}, {experience.company}
          </h3>
          <p className="text-sm text-muted">{experience.period}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {experience.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </Section>

        <Section title="Education">
          <ul className="space-y-4">
            {education.map((e) => (
              <li key={e.title}>
                <p className="font-medium">{e.title}</p>
                <p className="text-sm text-muted">
                  {e.place} · {e.period}
                </p>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Skills">
          <dl className="space-y-2">
            {skills.map((s) => (
              <div key={s.group} className="flex flex-col sm:flex-row">
                <dt className="w-32 shrink-0 text-muted">{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>

      <footer className="border-t border-line py-10">
        <p>
          Hiring for a developer role? Write to{' '}
          <a href={`mailto:${me.email}`} className="link inline-block">{me.email}</a>
        </p>
        <p className="mt-4 text-sm text-muted">© {new Date().getFullYear()} {me.name}</p>
      </footer>
    </div>
  )
}
