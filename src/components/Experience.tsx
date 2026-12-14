import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Code2,
  CheckCircle2,
} from 'lucide-react'

const experiences = [
  {
    company: 'Logic Informatique & Électronique',
    position: 'Stagiaire en développement et maintenance informatique',
    type: 'Stage professionnel',
    location: 'Cotonou, Bénin',
    period: 'Nov. 2023 – Mai 2024',
    description:
      'Participation aux activités de développement logiciel et de maintenance d’ordinateurs au sein de l’entreprise, en lien avec l’équipe technique.',
    // À ADAPTER : précise les missions de développement que tu as réellement effectuées.
    missions: [
      'Participer au développement de solutions logicielles répondant aux besoins de l’entreprise.',
      'Effectuer la maintenance d’ordinateurs (diagnostic et résolution de pannes matérielles et logicielles).',
      'Assurer le suivi des applications et des équipements informatiques.',
      'Collaborer avec l’équipe technique dans la réalisation des travaux.',
    ],
    // À COMPLÉTER : ajoute les technologies utilisées (la section s’affiche seulement si la liste n’est pas vide).
    technologies: [
      'PHP',
      'JavaScript',
      'Laravel',
      'MySQL',
    ] as string[],
  },
  {
    company: 'Ministère de l’Économie et des Finances',
    position: 'Stagiaire en développement informatique',
    type: 'Stage professionnel',
    location: 'Cotonou, Bénin',
    period: 'Avril 2023 – Juil. 2023',
    description:
      'Participation aux activités de développement et de réalisation d’applications web au sein de l’équipe technique.',
    missions: [
      'Concevoir et développer des interfaces web avec HTML, CSS et Bootstrap.',
      'Participer au développement d’une application web de gestion de fournitures, matériels et mobiliers au sein de la DSI avec JavaServer Faces (JSF).',
      'Collaborer avec l’équipe technique dans la réalisation des travaux.',
      'Assurer la documentation et le suivi des activités de développement.',
    ],
    technologies: [
      'HTML',
      'CSS',
      'Bootstrap',
      'Java',
      'JSF',
      'PostgreSQL',
      'Tomcat',
    ],
  },
]

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">

        {/* Section heading */}
        <div className="section-heading">
          <span className="section-label">
            MON PARCOURS PROFESSIONNEL
          </span>

          <h2>
            Expériences <span>professionnelles.</span>
          </h2>

          <p>
            Les expériences qui ont contribué à développer
            mes compétences et ma vision du métier
            de développeur.
          </p>
        </div>

        {/* Timeline */}
        <div className="experience-timeline">

          {experiences.map((experience) => (
            <article
              className="experience-item"
              key={`${experience.company}-${experience.period}`}
            >

              <div className="timeline-marker">
                <BriefcaseBusiness size={20} />
              </div>

              <div className="experience-card">

                <div className="experience-top">
                  <span className="experience-type">
                    {experience.type}
                  </span>

                  <span className="experience-period">
                    <CalendarDays size={15} />
                    {experience.period}
                  </span>
                </div>

                <h3>{experience.position}</h3>

                <h4>{experience.company}</h4>

                <div className="experience-location">
                  <MapPin size={15} />
                  {experience.location}
                </div>

                <p className="experience-description">
                  {experience.description}
                </p>

                <div className="experience-missions">
                  <h5>Missions et responsabilités</h5>

                  <ul>
                    {experience.missions.map((mission) => (
                      <li key={mission}>
                        <CheckCircle2 size={17} />
                        <span>{mission}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {experience.technologies.length > 0 && (
                  <div className="experience-technologies">
                    <h5>
                      <Code2 size={16} />
                      Environnement technique
                    </h5>

                    <div className="experience-tags">
                      {experience.technologies.map((technology) => (
                        <span key={technology}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  )
}