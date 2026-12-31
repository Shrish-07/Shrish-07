import Link from 'next/link'
import { notFound } from 'next/navigation'
import { pageMetadata } from '@/app/metadata'
import { projects, areaLabels, getProject } from '@/data/projects'
import { figureRegistry } from '@/components/figures'
import styles from '../folio.module.css'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props) {
  const project = getProject((await params).slug)
  if (!project) notFound()
  return pageMetadata(project.name, project.summary, `/projects/${project.slug}`)
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug)
  if (!project) notFound()

  const index = projects.indexOf(project)
  const previous = projects[index - 1]
  const next = projects[index + 1]
  const Figure = project.figure && figureRegistry[project.figure]

  return (
    <div className={`container ${styles.page}`}>
      <article className={styles.article}>
        <header className={styles.copy}>
          <Link className={`text-link ${styles.back}`} href="/projects">
            <span aria-hidden="true">←</span>All projects
          </Link>
          <div className={`eyebrow ${styles.metadata}`}>
            <span>{areaLabels[project.area]}</span>
            <span>{project.period}</span>
          </div>
          <h1>{project.name}</h1>
          <p className={`lead ${styles.intro}`}>{project.summary}</p>
          <p className={styles.finding}>{project.highlight}</p>
          <p>{project.role}</p>
        </header>

        {Figure && <Figure />}

        <div className={styles.copy}>
          {project.sections.map(section => (
            <section key={section.heading} className={styles.section}>
              <h2>{section.heading}</h2>
              {section.body.map(text => <p key={text}>{text}</p>)}
            </section>
          ))}

          {project.results?.map(text => <p key={text} className={styles.finding}>{text}</p>)}
          {project.limits?.length ? (
            <section className={styles.section}>
              <h2>Limitations</h2>
              {project.limits.map(text => <p key={text}>{text}</p>)}
            </section>
          ) : null}

          <section className={styles.section}>
            <h2>Sources</h2>
            <ul className={styles.sourceList}>
              {project.links.map(link => (
                <li key={link.url}>
                  <a className="text-link" href={link.url}>
                    {link.label}<span aria-hidden="true">↗</span>
                  </a>
                  <p>{link.note}</p>
                </li>
              ))}
            </ul>
            {project.citations?.length ? (
              <ol className={styles.references}>
                {project.citations.map(text => <li key={text}>{text}</li>)}
              </ol>
            ) : null}
          </section>
        </div>
      </article>

      <nav className={styles.pager} aria-label="Adjacent projects">
        {previous && (
          <Link href={`/projects/${previous.slug}`}>
            <span className="eyebrow">← Previous</span>
            <span>{previous.name}</span>
          </Link>
        )}
        {next && (
          <Link className={styles.next} href={`/projects/${next.slug}`}>
            <span className="eyebrow">Next →</span>
            <span>{next.name}</span>
          </Link>
        )}
      </nav>
    </div>
  )
}
