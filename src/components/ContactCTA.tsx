import Reveal from './Reveal'

export default function ContactCTA() {
  return (
    <section id="contato" className="section cta">
      <div className="section__inner">
        <div className="cta__inner">
          <Reveal>
            <div>
              <div className="section__eyebrow" style={{ color: 'rgba(255, 248, 240, 0.72)' }}>
                Contato
              </div>
              <h2 className="cta__title">Fale com o escritório e avalie seu direito previdenciário com segurança.</h2>
              <p className="cta__text">
                Se você precisa de orientação sobre aposentadoria, benefícios do INSS ou demandas jurídicas relacionadas, este é o canal para iniciar seu atendimento.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="cta__panel">
              <div className="cta__label">Canais institucionais</div>
              <div className="cta__contact">
                <a href="mailto:contato@nomedoescritorio.com">contato@nomedoescritorio.com</a>
                <a href="tel:+5500000000000">+55 (00) 0000-0000</a>
                <span>Atendimento sob agendamento, com discrição e horário comercial.</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
