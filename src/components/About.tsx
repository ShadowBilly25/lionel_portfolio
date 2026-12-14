import {
  GraduationCap,
  BriefcaseBusiness,
  Award,
  ArrowUpRight,
  CalendarDays
} from 'lucide-react'

const journey = [
  {
    icon: GraduationCap,
    label: 'FORMATION',
    title: 'Master 1 Architecture et Développement Logiciel',
    place: 'Ingetis · Paris · France',
    date: '2026 – 2027 (en cours)',
  },
  {
  icon: GraduationCap,
  label: 'FORMATION',
  title: 'Master 1 en Génie Logiciel',
  place: "IFRI · Université d'Abomey-Calavi · Bénin",
  date: '2025 – 2026',
},
  {
    icon: GraduationCap,
    label: 'FORMATION',
    title: 'Licence en Génie Logiciel',
    place: "IFRI · Université d'Abomey-Calavi · Bénin",
    date: '2021 – 2025',
  },
  {
    icon: BriefcaseBusiness,
    label: 'EXPÉRIENCE PROFESSIONNELLE',
    title: 'Stagiaire en développement et maintenance informatique',
    place: 'Logic Informatique & Électronique · Cotonou · Bénin',
    date: 'Nov. 2023 – Mai 2024',
  },
  {
    icon: BriefcaseBusiness,
    label: 'EXPÉRIENCE PROFESSIONNELLE',
    title: 'Stagiaire en développement informatique',
    place: "Ministère de l'Économie et des Finances · Cotonou · Bénin",
    date: 'Avril 2023 – Juil. 2023',
  },
  {
    icon: Award,
    label: 'CERTIFICATION',
    title: 'General English for Computer',
    place: "Cabinet International de Langues · Abomey-Calavi · Bénin",
    date: '2022',
  },
]

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">

        {/* En-tête */}
        <div className="section-heading">
          <span className="section-label">DÉCOUVRONS MON PARCOURS</span>
          <h2>
            À propos <span>de moi.</span>
          </h2>
          <p>
            Un parcours orienté vers la conception
            et le développement de solutions logicielles.
          </p>
        </div>

        <div className="about-grid">

          {/* Présentation */}
          <div className="about-content">
            <h3>
              Développeur full stack,
              <span> formé au génie logiciel.</span>
            </h3>

            <p>
              Mon parcours a commencé au Bénin, où j'ai obtenu une
              Licence en Génie Logiciel à l'Institut de Formation et
              de Recherche en Informatique (IFRI), au sein de
              l'Université d'Abomey-Calavi. J'y ai construit mes bases
              en programmation, en conception logicielle et en gestion
              de bases de données relationnelles.
            </p>

            <p>
              Je les ai mises en pratique lors de deux stages à Cotonou :
              au Ministère de l'Économie et des Finances, où j'ai
              participé au développement d'une application web de
              gestion de fournitures, matériels et mobiliers pour la
              DSI (JSF, PostgreSQL), puis chez Logic Informatique
              &amp; Électronique, où j'ai travaillé sur des
              applications en PHP/Laravel avec MySQL et assuré la
              maintenance d'ordinateurs.
            </p>

            <p>
              Depuis septembre 2026, je suis en Master 1 Architecture et
              Développement Logiciel à Ingetis, à Paris. J'y approfondis
              la conception de systèmes robustes et évolutifs, avec une
              attention constante à la qualité du code et à la
              maintenabilité.
            </p>

            <p className="about-availability">
              <span className="about-availability-dot" aria-hidden="true" />
              Recherche un stage ou une alternance · disponible immédiatement
            </p>

            <a href="#projects" className="about-link">
              Découvrir mes réalisations
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Parcours */}
          <div className="about-cards">
            {journey.map(({ icon: Icon, label, title, place, date }) => (
              <article className="about-card" key={`${title}-${date}`}>
                <div className="about-card-icon">
                  <Icon size={23} />
                </div>

                <div>
                  <span className="about-card-label">{label}</span>
                  <h4>{title}</h4>
                  <p>{place}</p>
                  <p className="about-card-date">
                    <CalendarDays size={14} />
                    <span>{date}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}