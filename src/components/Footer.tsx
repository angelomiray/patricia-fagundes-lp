export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__top">
          <div className="footer__brand" aria-label="Marca do escritório">
            <img src="/assets/logo/logo01.png" alt="Logomarca do escritório" className="footer__logo" />
          </div>
          <p className="footer__summary">
            Atendimento jurídico e previdenciário com análise técnica, planejamento assertivo e condução ética em todas as etapas.
          </p>
        </div>

        <div className="footer__grid">
          <section className="footer__block" aria-label="Localização">
            <h3>Localização</h3>
            <p>Av. Prudente de Morais, 1234, Sala 604</p>
            <p>Tirol, Natal - RN</p>
            <p>Atendimento presencial e online</p>
          </section>

          <section className="footer__block" aria-label="Contatos">
            <h3>Contatos</h3>
            <a href="tel:+558432020300">+55 (84) 3202-0300</a>
            <a href="tel:+5584999703030">+55 (84) 99970-3030</a>
            <a href="mailto:contato@escritoriojuridico.com.br">contato@escritoriojuridico.com.br</a>
          </section>

          <section className="footer__block" aria-label="Atendimento">
            <h3>Atendimento</h3>
            <p>Segunda a sexta, das 8h30 às 18h</p>
            <p>Reuniões com agendamento prévio</p>
            <p>Suporte consultivo para empresas e pessoas físicas</p>
          </section>
        </div>

        <div className="footer__bottom">
          <span>OAB/RN 00000</span>
          <span>© 2026. Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  )
}
