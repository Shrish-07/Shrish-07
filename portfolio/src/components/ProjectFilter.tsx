'use client'

import { useState } from 'react'
import Link from 'next/link'
import type { Project, ProjectArea, ProjectTier } from '@/data/projects'
import styles from '@/app/projects/folio.module.css'

type Item = Pick<Project, 'name' | 'slug' | 'area' | 'tier' | 'summary' | 'highlight'>
type Filter = ProjectArea | 'all'

const tiers: Record<ProjectTier, string> = {
  flagship: 'Featured work',
  selected: 'Other projects',
  archive: 'Archive',
}

export default function ProjectFilter({ items, areaLabels }: {
  items: Item[]
  areaLabels: Record<ProjectArea, string>
}) {
  const [active, setActive] = useState<Filter>('all')
  const visible = items.filter(item => active === 'all' || item.area === active)
  const filters: Filter[] = ['all', ...Object.keys(areaLabels) as ProjectArea[]]

  return (
    <>
      <div className={styles.filter} role="group" aria-label="Filter projects by subject">
        {filters.map(area => (
          <button key={area} type="button" aria-pressed={active === area} onClick={() => setActive(area)}>
            {area === 'all' ? 'All' : areaLabels[area]}
          </button>
        ))}
      </div>
      <p role="status" className="visually-hidden">
        {visible.length} {visible.length === 1 ? 'project' : 'projects'} shown
      </p>
      {(Object.keys(tiers) as ProjectTier[]).map(tier => {
        const group = visible.filter(item => item.tier === tier)
        if (!group.length) return null
        return (
          <section key={tier} className={`${styles.catalogue} ${tier === 'archive' ? styles.archive : ''}`}>
            <h2>{tiers[tier]}</h2>
            <ul>
              {group.map(item => (
                <li key={item.slug}>
                  <Link className={styles.row} href={`/projects/${item.slug}`}>
                    <p className={`eyebrow ${styles.category}`}>{areaLabels[item.area]}</p>
                    <h3>{item.name}<span aria-hidden="true">→</span></h3>
                    <div className={styles.summary}>
                      <p>{item.summary}</p>
                      {tier === 'flagship' && <p className={styles.highlight}>{item.highlight}</p>}
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </>
  )
}
