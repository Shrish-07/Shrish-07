import Link from 'next/link'
import { pageMetadata } from '@/app/metadata'
import { roles, awards } from '@/data/experience'
import styles from '../projects/folio.module.css'

export const metadata = pageMetadata(
  'Experience',
  'Aresty research at Rutgers, open-source development for CourtListener and team projects at MHacks and TartanHacks.',
  '/experience',
)

export default function ExperiencePage() {
  return (
    <div className={`container ${styles.page}`}>
      <h1>Experience</h1>
      <div className={styles.section}>
        {roles.map(role => (
          <article className={styles.rail} key={role.title}>
            <p className="eyebrow">{role.period}</p>
            <div className={styles.copy}>
              <h2>{role.title}</h2>
              <p className={styles.byline}>{role.org}{role.location && ` · ${role.location}`}</p>
              {role.body.map(text => <p key={text}>{text}</p>)}
              <div className={styles.links}>
                {role.links?.map(link => (
                  <a key={link.url} className="text-link" href={link.url}>
                    {link.label}<span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <section className={styles.section}>
        <h2>Honors and awards</h2>
        {awards.map(award => (
          <article className={styles.rail} key={award.title}>
            <p className="eyebrow">{award.when}</p>
            <div className={styles.copy}>
              <h3>{award.title}</h3>
              <p className={styles.byline}>{award.org}</p>
              {award.kind === 'team-award' && <p>{award.body}</p>}
              {award.link && (
                <div className={styles.links}>
                  <a className="text-link" href={award.link.url}>
                    {award.link.label}<span aria-hidden="true">↗</span>
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </section>
      <div className={styles.links}>
        <Link className="text-link" href="/about">Education and coursework <span aria-hidden="true">→</span></Link>
        <Link className="text-link" href="/projects">Projects <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  )
}
