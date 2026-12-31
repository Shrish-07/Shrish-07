import ProjectFilter from '@/components/ProjectFilter'
import { pageMetadata } from '@/app/metadata'
import { areaLabels, projects } from '@/data/projects'
import styles from './folio.module.css'

export const metadata = pageMetadata(
  'Projects',
  'Software and research projects by Shrish Mudumby Venugopal, including ORBIT, Amyna and contributions to CourtListener.',
  '/projects',
)

export default function ProjectsPage() {
  const catalogue = projects.map(({ name, slug, area, tier, summary, highlight }) => ({
    name, slug, area, tier, summary, highlight,
  }))

  return (
    <div className={`container ${styles.page}`}>
      <h1>Projects</h1>
      <ProjectFilter items={catalogue} areaLabels={areaLabels} />
    </div>
  )
}
