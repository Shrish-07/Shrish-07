import Link from 'next/link'
import { profile } from '@/data/profile'

export default function Footer() {
  return (
    <footer className="site-footer container">
      <div className="footer-inner">
        <Link href="/">{profile.name}</Link>
        <nav aria-label="Footer">
          {profile.socials
            .filter(({ id }) => id === 'github' || id === 'linkedin')
            .map(({ id, label, url }) => <a key={id} href={url}>{label}</a>)}
          <Link href="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  )
}
