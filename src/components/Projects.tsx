
import { useState } from 'react'
import {
    ExternalLink,
    ArrowUpRight,
    FolderCode,
} from 'lucide-react'


import {
    FaGithub,
} from 'react-icons/fa6'

type Project = {
    id: number
    title: string
    description: string
    category: string
    technologies: string[]
    image: string
    github?: string
    demo?: string
    featured?: boolean
    credentials?: {
        email: string
        password: string
        role: string
    }
}

// Ajoute ici uniquement tes véritables projets.
// Les images doivent être placées dans public/images/projects/.


const projects: Project[] = [
    {
        id: 1,
        title: 'EventHallManager',
        description:
            "Conception et développement d'une application web de gestion de salles événementielles et de réservations. L'application permet aux administrateurs de gérer les salles, les utilisateurs et les réservations, tandis que les utilisateurs peuvent consulter les disponibilités et suivre leurs réservations. Elle intègre une authentification avec gestion des rôles et des tableaux de bord dédiés.",
        category: 'Full Stack',
        technologies: [
            'Java 17',
            'Spring Boot 3.2',
            'Spring MVC',
            'Spring Data JPA',
            'PostgreSQL',
            'Maven',
            'JSP',
            'JSTL',
        ],
        image: '/images/projects/EventHallManager.PNG',
        github: 'https://github.com/ShadowBilly25/EventHallManager',
        demo: 'https://eventhallmanagerperso.onrender.com/login',
        featured: true,
    },


    {
        id: 2,
        title: 'SFMC Bénin',
        description:
            "Développement collaboratif d'une plateforme web de gestion industrielle basée sur une architecture microservices. L'application centralise la gestion des produits, des utilisateurs, des clients et des commandes. Elle intègre une authentification JWT, une API Gateway, un système de découverte Eureka et un workflow de suivi des commandes.",
        category: 'Full Stack',
        technologies: [
            'React',
            'Vite',
            'Tailwind CSS',
            'Java',
            'Spring Boot',
            'Spring Cloud',
            'Eureka',
            'API Gateway',
            'RabbitMQ',
            'PostgreSQL',
            'Docker',
            'JWT',
        ],
        image: '/images/projects/sfmc-benin.png',
        github: 'https://github.com/ShadowBilly25/SFMC-Benin',
        demo: '',
        featured: true,
    },
    {
        id: 3,
        title: 'AssetFlow',
        description:
            "Application web de gestion du patrimoine et des équipements d'une organisation. Elle centralise le suivi des immobilisations, des stocks de fournitures, des affectations aux employés, des interventions de maintenance et des inventaires, avec une authentification sécurisée et une gestion des utilisateurs et des permissions.",
        category: 'Full Stack',
        technologies: [
            'React',
            'TypeScript',
            'React Router',
            'Axios',
            'PostgreSQL',
            'Laravel',
            'Docker'
        ],
        image: '/images/projects/AssetFlow.png',
        github: 'https://github.com/ShadowBilly25/AssetFlow',
        demo: 'https://assetflow-gules.vercel.app/',
        credentials: {
            email: 'demo@assetflow.test',
            password: 'TON_MOT_DE_PASSE_DEMO',
            role: 'Gestionnaire de parc - Démo',
        },
        featured: true,
    },


    {
        id: 4,
        title: 'NAYA Studio',
        description:
            "Conception et développement d'un site vitrine premium pour un studio créatif indépendant. Le projet met en œuvre une direction artistique expérimentale, une identité visuelle immersive, des animations fluides et une expérience responsive. L'architecture repose exclusivement sur React et TypeScript, avec un routage dynamique et des données locales.",
        category: 'Frontend',
        technologies: [
            'React 19',
            'TypeScript',
            'Vite',
            'Tailwind CSS 4',
            'React Router',
            'Motion',
            'Lucide React'
        ],
        image: '/images/projects/naya-studio.png',
        github: 'https://github.com/ShadowBilly25/naya-studio',
        demo: 'https://naya-studio-coral.vercel.app/',
        featured: true,
    },


    {
        id: 5,
        title: 'AURA Hospitality',
        description:
            "Conception et développement d'une expérience web immersive pour un concept de resort tropical haut de gamme. Le projet propose une interface cinématique présentant des hébergements, des expériences exclusives, des espaces de restauration et une galerie immersive. Il intègre des animations fluides, une navigation multipage, des formulaires interactifs et une interface responsive. L'ensemble repose sur une architecture exclusivement frontend avec des données locales.",
        category: 'Frontend',
        technologies: [
            'React 19',
            'TypeScript',
            'Vite 8',
            'Tailwind CSS 4',
            'React Router 7',
            'Motion',
            'GSAP',
            'Lucide React',
            'React Hook Form',
            'Zod'
        ],
        image: '/images/projects/aura-hospitality.png',
        github: 'https://github.com/ShadowBilly25/Aura-Hospitality',
        demo: 'https://aura-hospitality.vercel.app/',

        featured: true,
    },

    {
        id: 6,
        title: 'ATELIER 229',
        description:
            "Conception et développement d'une boutique e-commerce frontend dédiée à la mode et à l'artisanat inspirés du patrimoine béninois. Le projet propose une direction artistique heritage et vibrante, une présentation immersive des collections, des fiches produits, un panier interactif et un parcours de commande responsive. L'interface est développée avec React et TypeScript, à partir de données locales.",
        category: 'Frontend',
        technologies: [
            'React',
            'TypeScript',
            'Vite 8',
            'Tailwind CSS 4',
            'React Router',
            'Lucide React'
        ],
        image: '/images/projects/atelier-229.png',
        github: 'https://github.com/ShadowBilly25/Atelier-229',
        demo: 'https://atelier-229-rho.vercel.app/',
        featured: true,
    },

    {
        id: 7,
        title: 'CineMatch',
        description:
            "Conception et développement d'un système de recommandation de films basé sur le jeu de données MovieLens 100k. L'application met en œuvre un filtrage collaboratif item-item fondé sur la similarité cosinus pour suggérer des films proches d'un titre sélectionné et générer des recommandations personnalisées pour chaque utilisateur, à partir de ses films les mieux notés. Elle propose une interface interactive avec visualisation des scores de similarité.",
        category: 'Data & IA',
        technologies: [
            'Python',
            'Streamlit',
            'Pandas',
            'NumPy',
            'Scikit-learn',
            'Filtrage collaboratif',
            'Similarité cosinus',
        ],
        image: '/images/projects/recommandation-system.png',
        github: 'https://github.com/ShadowBilly25/tp1_streamlit',
        demo: 'https://recommandationsystem-streamlit.onrender.com/',
        featured: true,
    },

    {
        id: 8,
        title: 'User Management API',
        description:
            "Conception et développement d'une API REST de gestion des utilisateurs avec authentification JWT. L'API permet l'inscription, la connexion, la consultation du profil connecté et la déconnexion avec invalidation du jeton, ainsi qu'un CRUD complet des utilisateurs protégé par middleware. Les données sont validées côté serveur et les erreurs sont renvoyées au format JSON. Le projet est conteneurisé avec Docker et déployé sur Render.",
        category: 'Backend',
        technologies: [
            'PHP 8.4',
            'Laravel 13',
            'JWT',
            'REST API',
            'SQLite',
            'Docker',
            'Postman',
        ],
        image: '/images/projects/user-management-api.png',
        github: 'https://github.com/ShadowBilly25/user-management-php',
        demo: 'https://user-management-php-api.onrender.com/api/login',
        credentials: {
            email: 'jean@gmail.com',
            password: 'password',
            role: 'Compte de démonstration',
        },
        featured: false,
    },




]


const categories = [
    'Tous',
    'Full Stack',
    'Frontend',
    'Backend',
    'Data & IA',
]

export default function Projects() {
    const [activeCategory, setActiveCategory] = useState('Tous')

    const filteredProjects =
        activeCategory === 'Tous'
            ? projects
            : projects.filter(
                (project) => project.category === activeCategory
            )

    return (
        <section id="projects" className="projects-section">
            <div className="projects-container">

                {/* Heading */}
                <div className="section-heading">
                    <span className="section-label">
                        MES RÉALISATIONS
                    </span>

                    <h2>
                        Projets <span>sélectionnés.</span>
                    </h2>

                    <p>
                        Une sélection de projets illustrant mon
                        expérience en conception et développement
                        d'applications logicielles.
                    </p>
                </div>

                {/* Filters */}
                <div className="projects-filters">
                    {categories.map((category) => (
                        <button
                            key={category}
                            className={
                                activeCategory === category
                                    ? 'project-filter active'
                                    : 'project-filter'
                            }
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Project grid */}
                {filteredProjects.length > 0 ? (
                    <div className="projects-grid">

                        {filteredProjects.map((project) => (
                            <article
                                className="project-card"
                                key={project.id}
                            >

                                {/* Image */}
                                <div className="project-image-wrapper">
                                    <img
                                        src={project.image}
                                        alt={`Capture d'écran du projet ${project.title}`}
                                        className="project-image"
                                        loading="lazy"
                                    />

                                    {project.featured && (
                                        <span className="project-featured">
                                            Projet principal
                                        </span>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="project-content">

                                    <span className="project-category">
                                        {project.category}
                                    </span>

                                    <h3>{project.title}</h3>

                                    <p>{project.description}</p>

                                    {/* Technologies */}
                                    <div className="project-technologies">
                                        {project.technologies.map((tech) => (
                                            <span key={tech}>{tech}</span>
                                        ))}
                                    </div>

                                    {/* Links */}
                                    <div className="project-links">

                                        {project.github && (
                                            <a
                                                href={project.github}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Code source de ${project.title}`}
                                            >
                                                <FaGithub size={17} />
                                                GitHub
                                            </a>
                                        )}

                                        {project.demo && (
                                            <a
                                                href={project.demo}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                aria-label={`Démo de ${project.title}`}
                                            >
                                                <ExternalLink size={17} />
                                                Démo
                                            </a>
                                        )}

                                        <span className="project-arrow">
                                            <ArrowUpRight size={19} />
                                        </span>

                                    </div>
                                </div>

                            </article>
                        ))}

                    </div>
                ) : (
                    <div className="projects-empty">
                        <div className="projects-empty-icon">
                            <FolderCode size={35} />
                        </div>

                        <h3>Mes projets arrivent bientôt.</h3>

                        <p>
                            Cette section présentera mes réalisations
                            en développement web et logiciel.
                        </p>
                    </div>
                )}

                {/* GitHub CTA */}
                <div className="projects-github">
                    <p>
                        Retrouvez également mes travaux et mon code source
                        sur GitHub.
                    </p>

                    <a
                        href="https://github.com/ShadowBilly25"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <FaGithub size={18} />
                        Explorer mon GitHub
                        <ArrowUpRight size={16} />
                    </a>
                </div>

            </div>
        </section>
    )
}
