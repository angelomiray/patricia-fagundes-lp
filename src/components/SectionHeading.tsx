import Reveal from './Reveal'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <Reveal>
      <div style={{ textAlign: align }}>
        <div className="section__eyebrow">{eyebrow}</div>
        <h2 className="section__title">{title}</h2>
        <p className="section__description" style={align === 'center' ? { marginInline: 'auto' } : undefined}>
          {description}
        </p>
      </div>
    </Reveal>
  )
}
