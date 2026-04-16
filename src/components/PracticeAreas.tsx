import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const practiceAreas = [
  {
    title: 'Aposentadoria Urbana e Rural',
    text: 'Planejamento e requerimento de aposentadorias com análise de vínculos, contribuições e tempo de serviço.',
  },
  {
    title: 'Benefícios por Incapacidade',
    text: 'Atuação em auxílio-doença, aposentadoria por invalidez e benefício por incapacidade permanente.',
  },
  {
    title: 'BPC/LOAS e Assistenciais',
    text: 'Defesa de direitos assistenciais para idosos e pessoas com deficiência em processos administrativos e judiciais.',
  },
  {
    title: 'Revisão de Benefícios Previdenciários',
    text: 'Revisões para correção de valores, inclusão de períodos especiais e adequação à jurisprudência atual.',
  },
  {
    title: 'Planejamento Previdenciário',
    text: 'Estratégia preventiva para contribuir corretamente e obter o melhor benefício no momento adequado.',
  },
  {
    title: 'Direito Cível Estratégico',
    text: 'Suporte em responsabilidades civis, contratos e litígios relacionados à proteção social e patrimonial.',
  },
]

export default function PracticeAreas() {
  return (
    <section id="areas" className="section practice">
      <div className="section__inner">
        <div className="practice__layout">
          <SectionHeading
            eyebrow="Áreas de atuação"
            title="Especialidades voltadas à defesa de direitos jurídicos e previdenciários."
            description="Cada frente de atuação é conduzida com precisão técnica, documentação robusta e estratégia compatível com o perfil de cada cliente."
          />

          <Reveal delay={0.08}>
            <p className="practice__note">
              Do protocolo administrativo ao processo judicial, o acompanhamento busca reduzir incertezas e maximizar a efetividade de cada medida adotada.
            </p>
            <ul className="practice__list">
              {practiceAreas.map((area, index) => (
                <li key={area.title} className="practice__item">
                  <span className="practice__index">0{index + 1}</span>
                  <div>
                    <h3 className="practice__title">{area.title}</h3>
                    <p className="practice__text">{area.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
