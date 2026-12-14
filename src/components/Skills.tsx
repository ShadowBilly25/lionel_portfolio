import {
  Server,
  Monitor,
  Database,
  Palette,
  Code2,
  Layers,
  Container,
  Cpu,
} from 'lucide-react'

const skillGroups = [
  {
    title: 'Backend Development',
    description: 'Logique métier et développement côté serveur',
    icon: Server,
    skills: [
      'Java',
      'Spring Boot',
      'Java EE',
      'JSF',
      'Tomcat',
      'PHP',
      'Laravel',
      'Node.js',
      'API REST',
    ],
  },
  {
    title: 'Frontend & Mobile',
    description: 'Interfaces web modernes et applications mobiles',
    icon: Monitor,
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'TypeScript',
      'React',
      'Bootstrap',
      'TailwindCSS',
      'Flutter',
    ],
  },
  {
    title: 'Bases de données',
    description: 'Conception, gestion et administration de bases relationnelles',
    icon: Database,
    skills: [
      'MySQL',
      'PostgreSQL',
      'MS SQL Server',
      'Oracle',
      'Administration de BD',
    ],
  },
  {
    title: 'Outils & Systèmes',
    description: 'Gestion de versions, conteneurs et environnements',
    icon: Container,
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'Windows',
      'Linux',
      'Maintenance informatique',
    ],
  },
  {
    title: 'UI/UX & Design',
    description: 'Conception et expérience utilisateur',
    icon: Palette,
    skills: [
      'Figma',
      'UX/UI Design',
      'Prototypage',
      'Ergonomie',
      'IHM',
    ],
  },
  {
    title: 'Architecture & Langages',
    description: 'Conception logicielle et langages complémentaires',
    icon: Cpu,
    skills: [
      'Architecture logicielle',
      'Python',
      'C',
      'C++',
      'Documentation',
    ],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">

        {/* Section heading */}
        <div className="section-heading">
          <span className="section-label">
            MON SAVOIR-FAIRE
          </span>

          <h2>
            Compétences <span>techniques.</span>
          </h2>

          <p>
            Les technologies et outils que j'utilise
            pour concevoir et développer des solutions
            logicielles.
          </p>
        </div>

        {/* Skills grid */}
        <div className="skills-grid">

          {skillGroups.map((group) => {
            const Icon = group.icon

            return (
              <article
                className="skill-card"
                key={group.title}
              >
                <div className="skill-card-header">

                  <div className="skill-icon">
                    <Icon size={24} />
                  </div>

                  <Layers
                    size={18}
                    className="skill-decoration"
                  />

                </div>

                <h3>{group.title}</h3>

                <p>{group.description}</p>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>

              </article>
            )
          })}

        </div>

        <div className="skills-footer">
          <Code2 size={20} />
          <p>
            Toujours en apprentissage, je développe
            continuellement mes compétences à travers
            des projets pratiques et ma formation.
          </p>
        </div>

      </div>
    </section>
  )
}