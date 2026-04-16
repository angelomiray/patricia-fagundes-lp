import { useState } from 'react'
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi'
import Reveal from './Reveal'

type AboutSlide = {
  id: number
  image: string
  title: string
  text: string
}

const slides: AboutSlide[] = [
  {
    id: 1,
    image: '/assets/sobre/PF%20Adv%20-%20Slide01.jpg',
    title: 'Como tudo comecou',
    text: 'Formada em Direito em 2016, Patricia Fagundes construiu sua atuacao com foco em justica, estrategia e proximidade com o cliente.',
  },
  {
    id: 2,
    image: '/assets/sobre/PF%20Adv%20-%20Slide02.jpg',
    title: 'Quem e Patricia Fagundes',
    text: 'Advogada com pratica direcionada a defesa de direitos juridicos e previdenciarios, com linguagem clara e orientacao tecnica.',
  },
  {
    id: 3,
    image: '/assets/sobre/PF%20Adv%20-%20Slide03.jpg',
    title: 'Formacao e especializacoes',
    text: 'Pos-graduada em Direito Previdenciario, Direito Eleitoral e Poder Legislativo, com atuacao pautada por estudo continuo.',
  },
  {
    id: 4,
    image: '/assets/sobre/PF%20Adv%20-%20Slide04.jpg',
    title: 'Experiencia profissional',
    text: 'Atuacao em assessoria juridica e procuradoria, com vivencia em demandas previdenciarias, trabalhistas, eleitorais e civeis.',
  },
  {
    id: 5,
    image: '/assets/sobre/PF%20Adv%20-%20Slide05.jpg',
    title: 'Presenca regional',
    text: 'Hoje, Patricia atua com equipe comprometida em unidades fisicas no RN, PB e CE para atender com excelencia.',
  },
]

export default function About() {
  const [activeSlide, setActiveSlide] = useState(0)

  const goPrev = () => {
    setActiveSlide((current) => (current === 0 ? slides.length - 1 : current - 1))
  }

  const goNext = () => {
    setActiveSlide((current) => (current === slides.length - 1 ? 0 : current + 1))
  }

  const current = slides[activeSlide]

  return (
    <section id="sobre" className="section about">
      <div className="section__inner">
        <div className="about__story">
          <Reveal>
            <div className="about__meta">
              <p className="about__eyebrow">Sobre Patricia Fagundes</p>
              <h2 className="about__title">{current.title}</h2>
              <p className="about__description">{current.text}</p>

              <div className="about__controls" aria-label="Navegacao dos slides sobre Patricia Fagundes">
                <button type="button" onClick={goPrev} aria-label="Slide anterior">
                  <FiChevronLeft />
                </button>
                <span>
                  {String(activeSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                </span>
                <button type="button" onClick={goNext} aria-label="Proximo slide">
                  <FiChevronRight />
                </button>
              </div>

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
          </Reveal>

          <Reveal delay={0.08}>
            <div className="about__image-wrap">
              <img src={current.image} alt={`Slide ${activeSlide + 1} sobre Patricia Fagundes`} className="about__image" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
