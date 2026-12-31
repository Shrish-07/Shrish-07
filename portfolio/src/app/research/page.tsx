import Link from 'next/link'
import { pageMetadata } from '@/app/metadata'
import { researchRecords, writing } from '@/data/research'
import styles from '../projects/folio.module.css'

export const metadata = pageMetadata(
  'Research',
  'Studies of statistical inference, voter turnout and equity signal validation by Shrish Mudumby Venugopal and collaborators.',
  '/research',
)

export default function ResearchPage() {
  return (
    <div className={`container ${styles.page}`}>
      <h1>Research</h1>
      <div className={styles.section}>
        {researchRecords.filter(record => record.kind !== 'note').map(record => (
          <article className={styles.rail} key={record.id} id={record.id}>
            <div>
              <p className="eyebrow">{record.statusLabel}</p>
              <p className={styles.byline}>{record.when}</p>
            </div>
            <div className={styles.copy}>
              <h2>{record.title}</h2>
              <p className={styles.byline}>{record.where} · {record.with}</p>
              {record.summary.map(text => <p key={text}>{text}</p>)}
              {record.methods?.map(text => <p key={text}>{text}</p>)}
              {record.findings?.map(text => <p className={styles.finding} key={text}>{text}</p>)}
              <div className={styles.links}>
                {record.links.map(link => (
                  <Link key={link.url} href={link.url} className="text-link">
                    {link.label}
                    <span aria-hidden="true">{link.url.startsWith('/') ? '→' : '↗'}</span>
                  </Link>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <section className={styles.section}>
        <h2>Notes and essays</h2>
        {researchRecords.filter(record => record.kind === 'note').map(record => (
          <article className={styles.rail} key={record.id}>
            <p className="eyebrow">{record.statusLabel}</p>
            <div className={styles.copy}>
              <h3>{record.title}</h3>
              {record.summary.map(text => <p key={text}>{text}</p>)}
              <div className={styles.links}>
                <Link href="/projects/due-process-index" className="text-link">Project details <span aria-hidden="true">→</span></Link>
                {record.links.map(link => <a key={link.url} className="text-link" href={link.url}>{link.label}<span aria-hidden="true">↗</span></a>)}
              </div>
            </div>
          </article>
        ))}
        {writing.map(item => (
          <article className={styles.rail} key={item.title}>
            <p className="eyebrow">{item.kind}</p>
            <div className={styles.copy}>
              <h3>{item.title}</h3>
              <p>{item.note}</p>
              <div className={styles.links}>
                <a href={item.url} className="text-link">
                  {item.kind === 'Essay' ? 'Medium profile' : 'Audit repository'}
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </section>
    </div>
  )
}
