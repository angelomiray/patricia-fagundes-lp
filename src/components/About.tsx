import { useRef, useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import Reveal from './Reveal'

type AboutSlide = {
  id: number
  image: string
  kind?: 'image' | 'brand'
  title?: string
  text?: string
}

type VisibleSlide = AboutSlide & {
  sourceIndex: number
}

const slides: AboutSlide[] = [
  {
    id: 1,
    image: '/assets/sobre/PF%20Adv%20-%20Slide01.jpg',
    title: 'Como tudo começou',
    text: 'Formada em Direito em 2016, Patrícia Fagundes construiu sua atuação com foco em justiça, estratégia e proximidade com o cliente.',
  },
  {
    id: 2,
    image: '/assets/sobre/PF%20Adv%20-%20Slide02.jpg',
    title: 'Quem é Patrícia Fagundes',
    text: 'Advogada com prática direcionada à defesa de direitos jurídicos e previdenciários, com linguagem clara e orientação técnica.',
  },
  {
    id: 3,
    image: '/assets/sobre/PF%20Adv%20-%20Slide03.jpg',
    title: 'Formação e especializações',
    text: 'Pós-graduada em Direito Previdenciário, Direito Eleitoral e Poder Legislativo, com atuação pautada por estudo contínuo.',
  },
  {
    id: 4,
    image: '/assets/sobre/PF%20Adv%20-%20Slide04.jpg',
    title: 'Experiência profissional',
    text: 'Atuação em assessoria jurídica e procuradoria, com vivência em demandas previdenciárias, trabalhistas, eleitorais e cíveis.',
  },
  {
    id: 5,
    image: '/assets/sobre/PF%20Adv%20-%20Slide05.jpg',
    title: 'Presença regional',
    text: 'Hoje, Patrícia atua com equipe comprometida em unidades físicas no RN, PB e CE, garantindo atendimento com excelência.',
  },
  {
    id: 6,
    image: '/assets/logo/logo01.png',
    kind: 'brand',
  },
]

const VISIBLE_CARDS = 3

const basicInfo = [
  {
    title: 'Atuação profissional',
    text: 'Direito Administrativo e Previdenciário, com foco na defesa de direitos e na segurança jurídica do cliente.',
  },
  {
    title: 'Formação',
    text: 'Bacharelado em Direito pela Universidade Federal do Rio Grande do Norte (UFRN).',
  },
  {
    title: 'Especializações',
    text: 'Especialista em Direito Eleitoral pela PUC Minas; pós-graduanda em Poder Legislativo e Políticas Públicas pelo Instituto Legislativo Potiguar.',
  },
]

const getWrappedIndex = (index: number, total: number) => {
  const value = index % total
  return value < 0 ? value + total : value
}

const getVisibleSlides = (active: number): VisibleSlide[] => {
  const radius = Math.floor(VISIBLE_CARDS / 2)

  return Array.from({ length: VISIBLE_CARDS }, (_, offset) => {
    const index = getWrappedIndex(active - radius + offset, slides.length)
    return {
      ...slides[index],
      sourceIndex: index,
    }
  })
}

export default function About() {
  const [activeSlide, setActiveSlide] = useState(0)
  const dragStartX = useRef<number | null>(null)
  const dragDeltaX = useRef(0)

  const goPrev = () => {
    setActiveSlide((current) => (current === 0 ? slides.length - 1 : current - 1))
  }

  const goNext = () => {
    setActiveSlide((current) => (current === slides.length - 1 ? 0 : current + 1))
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    dragStartX.current = event.clientX
    dragDeltaX.current = 0
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) {
      return
    }

    dragDeltaX.current = event.clientX - dragStartX.current
  }

  const handlePointerEnd = (event: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) {
      return
    }

    const threshold = 60

    if (dragDeltaX.current > threshold) {
      goPrev()
    } else if (dragDeltaX.current < -threshold) {
      goNext()
    }

    dragStartX.current = null
    dragDeltaX.current = 0
    event.currentTarget.releasePointerCapture(event.pointerId)
  }

  const visibleSlides = getVisibleSlides(activeSlide)
  const centerCardIndex = Math.floor(VISIBLE_CARDS / 2)

  return (
    <section id="sobre" className="section about">
      <div className="section__inner">
        <Reveal>
          <div className="about__intro">
            <div className="about__profile">
              <img src="/assets/logo/patricia.jpg" alt="Patrícia Fagundes" className="about__profile-avatar" />
              <div>
                <p className="about__eyebrow">Sobre Patrícia Fagundes</p>
                <a href="https://instagram.com/patriciafagundes.advocacia" target="_blank" rel="noopener noreferrer" className="about__profile-handle">
                  @patriciafagundes.advocacia
                </a>
              </div>
            </div>
            <h2 className="about__title">Advocacia com preparo técnico, leitura estratégica e atendimento direto.</h2>
            <p className="about__description">
              Advogada atuante nas áreas de Direito Administrativo e Previdenciário, com formação sólida e trajetória
              pautada por estudo contínuo, clareza e segurança jurídica.
            </p>

            <ul className="about__steps" aria-label="Informações básicas em etapas sobre Patrícia Fagundes">
              {basicInfo.map((item, index) => (
                <li key={item.title} className="about__step">
                  <span className="about__step-index">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="about__carousel-wrap">
            <div className="about__theme-line" aria-hidden="true">
              <span>Trajetória</span>
              <strong>{String(activeSlide + 1).padStart(2, '0')}</strong>
              <em>/{String(slides.length).padStart(2, '0')}</em>
            </div>

            <div className="about__carousel" aria-label="Slides sobre Patrícia Fagundes">
              <button type="button" className="about__arrow" onClick={goPrev} aria-label="Slide anterior">
                <FiChevronLeft />
              </button>

              <div
                className="about__viewport"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerEnd}
                onPointerCancel={handlePointerEnd}
              >
                <ul className="about__track">
                  {visibleSlides.map((slide, index) => {
                    const isActive = index === centerCardIndex

                    return (
                      <li
                        key={`${slide.id}-${slide.sourceIndex}`}
                        className={`about__card ${slide.kind === 'brand' ? 'about__card--brand' : ''} ${isActive ? 'about__card--active' : 'about__card--muted'}`}
                        role="button"
                        tabIndex={0}
                        onClick={() => setActiveSlide(slide.sourceIndex)}
                        onKeyDown={(event) => {
                          if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault()
                            setActiveSlide(slide.sourceIndex)
                          }
                        }}
                      >
                        {slide.kind === 'brand' ? (
                          <img src={slide.image} alt="Patrícia Fagundes Advocacia" className="about__brand-logo" />
                        ) : (
                          <img
                            src={slide.image}
                            alt={`Slide ${slide.id} sobre Patrícia Fagundes`}
                            className="about__image"
                          />
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>

              <button type="button" className="about__arrow" onClick={goNext} aria-label="Próximo slide">
                <FiChevronRight />
              </button>
            </div>

            <div className="about__controls" aria-label="Navegação dos slides sobre Patrícia Fagundes">
              <div className="about__dots" aria-hidden="true">
                {slides.map((slide, index) => (
                  <button
                    key={slide.id}
                    type="button"
                    className={`about__dot ${index === activeSlide ? 'about__dot--active' : ''}`}
                    onClick={() => setActiveSlide(index)}
                    aria-label={`Ir para slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
