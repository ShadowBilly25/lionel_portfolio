import { useState } from 'react'
import {
  GraduationCap,
  BriefcaseBusiness,
  Award,
  ArrowUpRight,
  CalendarDays,
  type LucideIcon,
} from 'lucide-react'

type CategoryKey = 'formation' | 'experience' | 'certification'
type Filter = 'all' | CategoryKey

type JourneyItem = {
  category: CategoryKey
  title: string
  place: string
  date: string
  current?: boolean
}

const categories: {
  key: CategoryKey
  filterLabel: string
  heading: string
  icon: LucideIcon
}[] = [
  { key: 'formation', filterLabel: 'Formation', heading: 'Formation', icon: GraduationCap },
  { key: 'experience', filterLabel: 'Expérience', heading: 'Expérience professionnelle', icon: BriefcaseBusiness },
  { key: 'certification', filterLabel: 'Certification', heading: 'Certification', icon: Award },
]

const journey: JourneyItem[] = [
  {
    category: 'formation',
    title: 'Master 1 Architecture et Développement Logiciel',
    place: 'Ingetis · Paris · France',
    date: '2026 – 2027',
    current: true,
  },
  {
    category: 'formation',
    title: 'Master 1 en Génie Logiciel',
    place: "IFRI · Université d'Abomey-Calavi · Bénin",
    date: '2025 – 2026',
  },
  {
    category: 'formation',
    title: 'Licence en Génie Logiciel',
    place: "IFRI · Université d'Abomey-Calavi · Bénin",
    date: '2021 – 2025',
  },
  {
    category: 'experience',
    title: 'Stagiaire en développement et maintenance informatique',
    place: 'Logic Informatique & Électronique · Cotonou · Bénin',
    date: 'Nov. 2023 – Mai 2024',
  },
  {
    category: 'experience',
    title: 'Stagiaire en développement informatique',
    place: "Ministère de l'Économie et des Finances · Cotonou · Bénin",
    date: 'Avril 2023 – Juil. 2023',
  },
  {
    category: 'certification',
    title: 'General English for Computer',
    place: 'Cabinet International de Langues · Abomey-Calavi · Bénin',
    date: '2022',
  },
]

export default function About() {
  const [activeFilter, setActiveFilter] = useState<Filter>('all')

  // Groupes affichés : tous, ou uniquement la catégorie choisie
  const groups = categories
    .filter((category) => activeFilter === 'all' || activeFilter === category.key)
    .map((category) => ({
      ...category,
      items: journey.filter((item) => item.category === category.key),
    }))
    .filter((group) => group.items.length > 0)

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
          <div className="about-journey">

            {/* Filtres : mêmes classes que la section Projets */}
            <div
              className="projects-filters about-filters"
              role="group"
              aria-label="Filtrer le parcours par catégorie"
            >
              <button
                type="button"
                className={activeFilter === 'all' ? 'project-filter active' : 'project-filter'}
                aria-pressed={activeFilter === 'all'}
                onClick={() => setActiveFilter('all')}
              >
                Tout
                <span className="about-filter-count">{journey.length}</span>
              </button>

              {categories.map((category) => {
                const count = journey.filter((item) => item.category === category.key).length

                return (
                  <button
                    key={category.key}
                    type="button"
                    className={
                      activeFilter === category.key
                        ? 'project-filter active'
                        : 'project-filter'
                    }
                    aria-pressed={activeFilter === category.key}
                    onClick={() => setActiveFilter(category.key)}
                  >
                    {category.filterLabel}
                    <span className="about-filter-count">{count}</span>
                  </button>
                )
              })}
            </div>

            {/* Groupes de cartes */}
            <div className="about-groups">
              {groups.map(({ key, heading, icon: Icon, items }) => (
                <div className="about-group" key={key}>
                  <h4 className="about-group-heading">
                    <Icon size={16} aria-hidden="true" />
                    {heading}
                  </h4>

                  <div className="about-group-list">
                    {items.map((item) => (
                      <article
                        className="about-card"
                        key={`${item.title}-${item.date}`}
                      >
                        <div className="about-card-icon">
                          <Icon size={23} />
                        </div>

                        <div>
                          <h4>
                            {item.title}
                            {item.current && (
                              <span className="about-card-current">En cours</span>
                            )}
                          </h4>
                          <p>{item.place}</p>
                          <p className="about-card-date">
                            <CalendarDays size={14} />
                            <span>{item.date}</span>
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}