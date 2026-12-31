import Link from 'next/link'
import ContourField from '@/components/ContourField'
import { AmynaPreview, CachePreview, OrbitPreview, RiskPreview } from '@/components/figures'
import { profile } from '@/data/profile'
import { flagshipProjects, getProject } from '@/data/projects'
import { researchRecords } from '@/data/research'
import styles from './home.module.css'

const features = {
  orbit: { Figure: OrbitPreview, layout: styles.orbit },
  amyna: { Figure: AmynaPreview, layout: styles.amyna },
  courtlistener: { Figure: CachePreview, layout: styles.cache },
  'mcp-trading-agent': { Figure: RiskPreview, layout: styles.trading },
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="none"
      stroke="currentColor" strokeWidth="1.5">
      <path d={down ? 'M9 1v15M3 10l6 6 6-6' : 'M2 16 16 2M4 2h12v12'} />
    </svg>
  )
}

export default function Home() {
  const aresty = researchRecords.find(record => record.id === 'american-voter')
  const equity = getProject('equity-signals')

  return (
    <div className="container">
      <div className={styles.intro}>
        <div>
          <h1>{profile.name}</h1>
          <p className={styles.bio}>{profile.intro}</p>
          <div className={styles.actions}>
            <a href="#selected-work">Selected work <Arrow down /></a>
            <Link href="/contact">Contact <Arrow /></Link>
          </div>
        </div>
        <div className={styles.art}><ContourField /></div>
      </div>

      <section id="selected-work" aria-labelledby="work-heading">
        <div className={styles.sectionHead}>
          <h2 className="eyebrow" id="work-heading">Selected work</h2>
          <Link href="/projects">All projects <Arrow /></Link>
        </div>
        <div className={styles.features}>
          {flagshipProjects.map(project => {
            const feature = features[project.slug as keyof typeof features]
            if (!feature) return null
            const { Figure, layout } = feature
            return (
              <article key={project.slug} className={layout}>
                <div className={styles.story}>
                  <h3>
                    <Link href={`/projects/${project.slug}`}>
                      {project.name} <Arrow />
                    </Link>
                  </h3>
                  <p>{project.summary}</p>
                  <p className={styles.result}>{project.highlight}</p>
                </div>
                <div className={styles.diagram}><Figure /></div>
              </article>
            )
          })}
        </div>
      </section>

      <section aria-labelledby="research-heading">
        <div className={styles.sectionHead}>
          <h2 className="eyebrow" id="research-heading">Research</h2>
          <Link href="/research">All research <Arrow /></Link>
        </div>
        {aresty && (
          <article className={styles.study}>
            <h3><Link href="/experience">{aresty.statusLabel} <Arrow /></Link></h3>
            <p>{aresty.summary[0]}</p>
          </article>
        )}
        {equity && (
          <article className={styles.study}>
            <h3><Link href="/projects/equity-signals">{equity.name} <Arrow /></Link></h3>
            <p>{equity.highlight}</p>
          </article>
        )}
      </section>
    </div>
  )
}
