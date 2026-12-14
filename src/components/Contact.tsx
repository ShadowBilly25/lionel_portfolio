import {
  Mail,
  Code2,
  BriefcaseBusiness,
  MapPin,
} from 'lucide-react'

const contacts = [
  {
    icon: Mail,
    label: 'E-MAIL',
    value: 'degbelionel25@gmail.com',
    href: 'mailto:degbelionel25@gmail.com',
  },
  {
    icon: Code2,
    label: 'GITHUB',
    value: 'github.com/ShadowBilly25',
    href: 'https://github.com/ShadowBilly25',
  },
  {
    icon: BriefcaseBusiness,
    label: 'LINKEDIN',
    value: 'linkedin.com/in/lionel-degbe',
    href: 'https://www.linkedin.com/in/lionel-degbe',
  },
  {
    icon: MapPin,
    label: 'LOCALISATION',
    value: 'Paris, Île-de-France',
    href: undefined,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">

        <div className="section-heading">
          <span className="section-label">CONTACT</span>

          <h2>
            Travaillons <span>ensemble.</span>
          </h2>

          <p>
            Je recherche un stage ou une alternance
            (rythme 1 semaine / 3 semaines), disponible
            immédiatement. N'hésitez pas à me contacter.
          </p>
        </div>

        <div className="contact-grid">
          {contacts.map(({ icon: Icon, label, value, href }) => {
            const content = (
              <>
                <div className="about-card-icon">
                  <Icon size={22} />
                </div>

                <div>
                  <span className="about-card-label">{label}</span>
                  <p>{value}</p>
                </div>
              </>
            )

            return href ? (
              <a
                className="contact-card"
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
              >
                {content}
              </a>
            ) : (
              <div className="contact-card" key={label}>
                {content}
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}