import { motion } from 'framer-motion'
import { useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <motion.header
      className="navbar"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="navbar__inner">
        <a href="#inicio" className="navbar__brand navbar__brand--icon-only" aria-label="Ir para o início">
          <span className="navbar__brand-mark navbar__brand-mark--large">
            <img src="/assets/logo/logo02.png" alt="Patrícia Fagundes" className="navbar__brand-image" />
          </span>
        </a>

        <button
          type="button"
          className="navbar__toggle"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        <nav id="primary-navigation" className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`} aria-label="Navegação principal">
          <a href="#sobre" onClick={closeMenu}>Sobre</a>
          <a href="#areas" onClick={closeMenu}>Atuação</a>
          <a href="#localizacao" onClick={closeMenu}>Localização</a>
          <a href="#diferenciais" onClick={closeMenu}>Diferenciais</a>
          <a href="#contato" onClick={closeMenu}>Contato</a>
        </nav>
      </div>
    </motion.header>
  )
}
