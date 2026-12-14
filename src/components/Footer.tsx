
import {
  ArrowUp,
  Code2,
} from 'lucide-react'

import {
  FaGithub,
  FaLinkedin,
} from 'react-icons/fa6'

const currentYear = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">

          <a href="#home" className="footer-logo">
            LD<span>.</span>
          </a>

          <p>
            Développeur logiciel passionné par la conception
            et la réalisation de solutions web.
          </p>

          <div className="footer-socials">
            <a
              href="https://github.com/ShadowBilly25"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={20} />
            </a>

            <a
              href="https://www.linkedin.com/in/lionel-degbe/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={20} />
            </a>
          </div>

        </div>

        <div className="footer-navigation">
          <h4>Navigation</h4>

          <a href="#home">Accueil</a>
          <a href="#about">À propos</a>
          <a href="#skills">Compétences</a>
          <a href="#experience">Expériences</a>
          <a href="#projects">Projets</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-focus">
          <h4>Domaines</h4>

          <span>Développement Full Stack</span>
          <span>Architecture logicielle</span>
          <span>Applications web</span>
          <span>UX/UI Design</span>
        </div>

      </div>

      <div className="footer-bottom">

        <p>
          © {currentYear} Lionel DEGBE. Tous droits réservés.
        </p>

        <span>
          Conçu avec <Code2 size={15} /> React & TypeScript
        </span>

        <a href="#home" className="footer-top">
          Retour en haut
          <ArrowUp size={16} />
        </a>

      </div>
    </footer>
  )
}
