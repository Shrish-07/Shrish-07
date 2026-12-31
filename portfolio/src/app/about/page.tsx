import Link from 'next/link'
import { pageMetadata } from '@/app/metadata'
import { profile } from '@/data/profile'
import { education, skillGroups } from '@/data/experience'
import styles from '../projects/folio.module.css'

export const metadata = pageMetadata(
  'About',
  'Shrish Mudumby Venugopal studies Computer Science and Mathematics at Rutgers University in New Brunswick, New Jersey.',
  '/about',
)

export default function AboutPage() {
  return (
    <div className={`container ${styles.page}`}>
      <h1>{profile.name}</h1>
      <p className={`lead ${styles.intro}`}>{profile.intro}</p>
      <section className={`${styles.section} ${styles.rail}`}>
        <h2>Education</h2>
        <div className={styles.copy}>
          <h3>{education.school}</h3>
          <p className={styles.byline}>{education.place} · {education.graduation}</p>
          <ul className={styles.degrees}>
            {education.degrees.map(degree => <li key={degree} className={styles.degree}>{degree}</li>)}
          </ul>
          <p>My coursework includes {education.coursework.slice(0, -1).join(', ')} and {education.coursework.at(-1)}.</p>
        </div>
      </section>
      <section className={styles.section}>
        <h2>Methods and tools</h2>
        {skillGroups.map(group => (
          <section className={styles.rail} key={group.group}>
            <h3>{group.group}</h3>
            <dl>
              {group.items.map(item => (
                <div key={item.name} className={styles.skill}>
                  <dt>{item.name}</dt>
                  <dd>{item.evidence}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </section>
      <div className={styles.links}>
        <Link className="text-link" href="/experience">Experience <span aria-hidden="true">→</span></Link>
        <Link className="text-link" href="/contact">Contact <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  )
}
