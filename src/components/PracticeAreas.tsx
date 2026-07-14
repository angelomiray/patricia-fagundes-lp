import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const practiceAreas = [
  {
    id: '01',
    badge: 'Previdenciário',
    title: 'Aposentadoria Urbana e Rural',
    text: 'Planejamento e requerimento de aposentadorias com análise de vínculos, contribuições e tempo de serviço.',
  },
  {
    id: '02',
    badge: 'Perícia Médica',
    title: 'Benefícios por Incapacidade',
    text: 'Atuação em auxílio-doença, aposentadoria por invalidez e benefício por incapacidade permanente.',
  },
  {
    id: '03',
    badge: 'Assistencial',
    title: 'BPC/LOAS e Benefícios Assistenciais',
    text: 'Defesa de direitos assistenciais para idosos e pessoas com deficiência em processos administrativos e judiciais.',
  },
  {
    id: '04',
    badge: 'Revisional',
    title: 'Revisão de Benefícios Previdenciários',
    text: 'Revisões para correção de valores, inclusão de períodos especiais e adequação à jurisprudência atual.',
  },
  {
    id: '05',
    badge: 'Planejamento',
    title: 'Planejamento Previdenciário',
    text: 'Estratégia preventiva para contribuir corretamente e obter o melhor benefício no momento adequado.',
  },
  {
    id: '06',
    badge: 'Cível',
    title: 'Direito Cível Estratégico',
    text: 'Suporte em responsabilidades civis, contratos e litígios relacionados à proteção social e patrimonial.',
  },
]

export default function PracticeAreas() {
  return (
    <section id="areas" className="section practice">
      <div className="section__inner">
        <div className="practice__header">
          <SectionHeading
            eyebrow="Áreas de atuação"
            title="Atuação jurídica com foco em resultado, clareza e estratégia sob medida."
            description="Frentes de atendimento desenhadas para reduzir riscos, acelerar decisões e sustentar cada etapa com base técnica consistente."
          />

          <Reveal delay={0.08}>
            <aside className="practice__intro-card" aria-label="Forma de atuação">
              <p className="practice__intro-kicker">Atendimento completo</p>
              <p className="practice__intro-text">
                Da análise documental ao contencioso, cada caso recebe leitura técnica, comunicação objetiva e construção de prova com critério.
              </p>
              <ul className="practice__pillars" aria-label="Pilares da atuação">
                <li>Diagnóstico jurídico preciso</li>
                <li>Condução administrativa e judicial</li>
                <li>Acompanhamento próximo e transparente</li>
              </ul>
            </aside>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <ul className="practice__grid" aria-label="Lista de áreas de atuação">
            {practiceAreas.map((area) => (
              <li key={area.title} className="practice__panel">
                <div className="practice__panel-top">
                  <span className="practice__badge">{area.badge}</span>
                  <span className="practice__id">{area.id}</span>
                </div>
                <h3 className="practice__title">{area.title}</h3>
                <p className="practice__text">{area.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
