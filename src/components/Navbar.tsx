
import { useEffect, useState } from 'react'
import {
  Download,
  Menu,
  X,
} from 'lucide-react'

const navLinks = [
  { label: 'Accueil', href: '#home' },
  { label: 'À propos', href: '#about' },
  { label: 'Compétences', href: '#skills' },
  { label: 'Expériences', href: '#experience' },
  { label: 'Projets', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30)
    }

    window.addEventListener('scroll', handleScroll)

    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
  }

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <nav className="navbar-container">

        {/* Logo */}
        <a href="#home" className="navbar-logo" onClick={closeMenu}>
          LD<span>.</span>
        </a>

        {/* Navigation desktop */}
        <div id="navigation-links" className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}

          <a
            href="/cv.pdf"
            download
            className="navbar-cv-mobile"
            onClick={closeMenu}
          >
            <Download size={16} />
            Télécharger CV
          </a>
        </div>

        {/* Bouton CV desktop */}
        <a href="/cv.pdf" download className="navbar-cv">
          <Download size={16} />
          Télécharger CV
        </a>

        {/* Menu mobile */}
        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={menuOpen}
          aria-controls="navigation-links"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

      </nav>
    </header>
  )
}
