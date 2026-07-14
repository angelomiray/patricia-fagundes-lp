import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const differentiators = [
  {
    title: 'Diagnóstico técnico inicial',
    text: 'Leitura aprofundada da documentação para orientar a melhor rota previdenciária ou judicial desde o início.',
  },
  {
    title: 'Acompanhamento contínuo',
    text: 'Atualizações claras de prazos, movimentações e próximos passos, com comunicação acessível ao cliente.',
  },
  {
    title: 'Atuação administrativa e judicial',
    text: 'Condução integrada perante INSS e Judiciário, com estratégia consistente em todas as fases.',
  },
  {
    title: 'Foco em resultado previdenciário',
    text: 'Planejamento para concessão, revisão ou restabelecimento de benefícios com segurança jurídica.',
  },
]

export default function Differentials() {
  return (
    <section id="diferenciais" className="section differentials">
      <div className="section__inner">
        <SectionHeading
          eyebrow="Diferenciais"
          title="Metodologia jurídica orientada por prova, tempo e efetividade."
          description="Cada caso recebe estratégia específica, análise normativa atualizada e condução técnica até a conclusão."
          align="center"
        />

        <Reveal delay={0.1}>
          <div className="differentials__grid">
            {differentiators.map((item) => (
              <article key={item.title} className="differentials__item">
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
