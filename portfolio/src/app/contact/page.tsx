import { pageMetadata } from '@/app/metadata'
import { profile } from '@/data/profile'
import ContactForm from '@/components/ContactForm'
import styles from '../projects/folio.module.css'

export const metadata = pageMetadata(
  'Contact',
  'Contact Shrish Mudumby Venugopal about software projects, research and collaboration.',
  '/contact',
)

export default function ContactPage() {
  return (
    <div className={`container ${styles.page}`}>
      <h1>Contact</h1>
      <div className={styles.contact}>
        <section>
          <h2>Send a message</h2>
          <p className={styles.byline}>The form sends your message and reply address through Web3Forms.</p>
          <ContactForm>
            <input type="hidden" name="access_key" value={profile.contactForm.accessKey} />
          </ContactForm>
        </section>
        <section>
          <h2>Profiles</h2>
          <ul className={styles.sourceList}>
            {profile.socials.map(item => (
              <li key={item.id}>
                <a className="text-link" href={item.url}>
                  {item.label}<span aria-hidden="true">↗</span>
                </a>
                <p>{item.note}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
