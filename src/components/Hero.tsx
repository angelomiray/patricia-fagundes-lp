import { motion } from 'framer-motion'
import { FiArrowRight, FiChevronDown } from 'react-icons/fi'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__media" aria-hidden="true">
        <img
          className="hero__video"
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=80"
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="async"
        />
      </div>
      <div className="hero__overlay" />
      <div className="hero__grain" />

      <div className="hero__content">
        <motion.div
          className="hero__mark"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          Direito cível e previdenciário
        </motion.div>

        <motion.div
          className="hero__brand"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="hero__logo-frame" aria-hidden="true">
            <img src="/assets/logo/logo02.png" alt="Patrícia Fagundes - Advocacia e Assessoria Jurídica" className="hero__logo" />
          </div>
          <h1 className="hero__brand-name">Patrícia Fagundes</h1>
        </motion.div>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
        >
          Advocacia estratégica em demandas cíveis e previdenciárias, com acompanhamento técnico, linguagem clara e foco na proteção de direitos.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        >
          <a href="#contato" className="button button--light">
            Iniciar conversa
            <FiArrowRight />
          </a>
          <a href="#areas" className="button button--ghost">
            Ver áreas de atuação
          </a>
        </motion.div>
      </div>

      <a href="#sobre" className="hero__scroll" aria-label="Rolar para a seção Sobre">
        <span className="hero__scroll-line" />
        <span>Scroll</span>
        <FiChevronDown />
      </a>
    </section>
  )
}
