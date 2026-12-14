import {
  Download,
  ArrowUpRight,
  Code2,
} from 'lucide-react'

import {
  FaGithub,
  FaLinkedin,
} from 'react-icons/fa6'

export default function Hero() {
    return (
        <section
            id="home"
            className="hero-section"
        >
            <div className="hero-container">

                {/* Présentation */}
                <div className="hero-content">

                    <div className="hero-status">
                        <span className="status-dot" />
                        Étudiant en Master · Développement logiciel
                    </div>

                    <p className="hero-greeting">
                        Bonjour, je suis
                    </p>

                    <h1>
                        Lionel <span>DEGBE</span>
                    </h1>

                    <h2>
                        Software Engineer
                        <span className="hero-accent">
                            {' '} & Full Stack Developer
                        </span>
                    </h2>

                    <p className="hero-description">
                        Étudiant en Master Architecture et Développement
                        Logiciel à Ingetis, je conçois et développe des
                        applications web en mettant l'accent sur la
                        qualité du code, l'expérience utilisateur et
                        la performance.
                    </p>

                    <div className="hero-actions">
                        <a href="#projects" className="btn-primary">
                            Découvrir mes projets
                            <ArrowUpRight size={18} />
                        </a>

                        <a
                            href="/cv.pdf"
                            download
                            className="btn-secondary"
                        >
                            <Download size={18} />
                            Télécharger mon CV
                        </a>
                    </div>

                    <div className="hero-socials">
                        <a
                            href="https://github.com/ShadowBilly25"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            <FaGithub size={22} />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/lionel-degbe/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin size={22} />
                        </a>
                    </div>
                </div>

                {/* Photo */}
                <div className="hero-visual">
                    <div className="hero-glow" />

                    <div className="hero-image-wrapper">
                        <img
                            src="/images/profile.png"
                            alt="Portrait professionnel de Lionel Degbe"
                            className="hero-image"
                        />
                    </div>

                    <div className="hero-floating-card">
                        <Code2 size={20} />
                        <div>
                            <strong>Full Stack</strong>
                            <span>Web Development</span>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    )
}
