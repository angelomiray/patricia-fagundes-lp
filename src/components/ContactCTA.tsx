import { FormEvent, useState } from 'react'
import Reveal from './Reveal'

const CONTACT_EMAIL = 'contato@nomedoescritorio.com'
const CONTACT_PHONE_LABEL = '+55 (00) 0000-0000'
const WHATSAPP_URL = 'https://wa.me/5500000000000?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20atendimento.'

export default function ContactCTA() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const mailSubject = encodeURIComponent(subject.trim() || `Contato de ${name.trim() || 'cliente'}`)
    const mailBody = encodeURIComponent(
      `Nome: ${name}\nEmail: ${email}\n\nMensagem:\n${message}`,
    )

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${mailSubject}&body=${mailBody}`
  }

  return (
    <section id="contato" className="section cta">
      <div className="section__inner">
        <div className="cta__inner">
          <Reveal>
            <div>
              <div className="section__eyebrow" style={{ color: 'rgba(255, 248, 240, 0.72)' }}>
                Contato
              </div>
              <h2 className="cta__title">Fale com o escritório e avalie seus direitos previdenciários com segurança.</h2>
              <p className="cta__text">
                Se você precisa de orientação sobre aposentadoria, benefícios do INSS ou demandas jurídicas relacionadas, este é o canal para iniciar seu atendimento.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="cta__panel">
              <div className="cta__label">Envie sua mensagem</div>

              <form className="cta__form" onSubmit={handleSubmit}>
                <div className="cta__field">
                  <label htmlFor="contact-name">Nome</label>
                  <input
                    id="contact-name"
                    className="cta__input"
                    type="text"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                  />
                </div>

                <div className="cta__row">
                  <div className="cta__field">
                    <label htmlFor="contact-email">E-mail</label>
                    <input
                      id="contact-email"
                      className="cta__input"
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      required
                    />
                  </div>

                  <div className="cta__field">
                    <label htmlFor="contact-subject">Assunto</label>
                    <input
                      id="contact-subject"
                      className="cta__input"
                      type="text"
                      value={subject}
                      onChange={(event) => setSubject(event.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="cta__field">
                  <label htmlFor="contact-message">Mensagem</label>
                  <textarea
                    id="contact-message"
                    className="cta__input cta__textarea"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    rows={5}
                    required
                  />
                </div>

                <div className="cta__actions">
                  <button type="submit" className="cta__submit">Enviar por e-mail</button>
                  <a className="cta__whatsapp" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    Falar no WhatsApp
                  </a>
                </div>
              </form>

              <div className="cta__contact">
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                <a href="tel:+5500000000000">{CONTACT_PHONE_LABEL}</a>
                <span>Atendimento sob agendamento, com discrição e horário comercial.</span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
