import { useEffect, useMemo, useState } from 'react'
import { FiChevronDown, FiMapPin, FiNavigation } from 'react-icons/fi'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

type OfficeUnit = {
  id: number
  title: string
  address: string
  state: 'RN' | 'PB' | 'CE'
}

const officeUnits: OfficeUnit[] = [
  { id: 1, title: 'Unidade 1', address: 'Rua Apodi, 414, Tirol - Natal/RN', state: 'RN' },
  { id: 2, title: 'Unidade 2', address: 'Av. Lima e Silva, 2761, Nazaré - Natal/RN', state: 'RN' },
  { id: 3, title: 'Unidade 3', address: 'Rua Dr. Carlos Matheus, 213, Centro - Parnamirim/RN', state: 'RN' },
  { id: 4, title: 'Unidade 4', address: 'Rua Cornélio Barbalho, 70, Aeroporto - Mossoró/RN', state: 'RN' },
  { id: 5, title: 'Unidade 5', address: 'Rua Paulino dos Santos Coelho, 94, Bancários - João Pessoa/PB', state: 'PB' },
  { id: 6, title: 'Unidade 6', address: 'Rua Cajazeiras, 100 - Shopping Extremoz, Sala 02, Extremoz/RN', state: 'RN' },
  { id: 7, title: 'Unidade 7', address: 'Rua Sabiniano Maia, 1085, Bairro Novo - Guarabira/PB', state: 'PB' },
  { id: 8, title: 'Unidade 8', address: 'Rua Antônio Guedes Pessoa, nº625-D, Padre Romualdo, Caucaia-CE', state: 'CE' },
]

const stateLabels = [
  { key: 'RN', label: 'Rio Grande do Norte' },
  { key: 'PB', label: 'Paraíba' },
  { key: 'CE', label: 'Ceará' },
] as const

type StateKey = (typeof stateLabels)[number]['key']

export default function Location() {
  const [activeState, setActiveState] = useState<StateKey>('RN')
  const [activeUnitId, setActiveUnitId] = useState<number>(1)
  const [stateMenuOpen, setStateMenuOpen] = useState(false)

  const filteredUnits = useMemo(
    () => officeUnits.filter((unit) => unit.state === activeState),
    [activeState],
  )

  useEffect(() => {
    if (!filteredUnits.some((unit) => unit.id === activeUnitId) && filteredUnits.length > 0) {
      setActiveUnitId(filteredUnits[0].id)
    }
  }, [filteredUnits, activeUnitId])

  const activeUnit = filteredUnits.find((unit) => unit.id === activeUnitId) ?? filteredUnits[0]
  const activeMapEmbed = activeUnit ? `https://www.google.com/maps?q=${encodeURIComponent(activeUnit.address)}&output=embed` : ''
  const activeMapUrl = activeUnit ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeUnit.address)}` : '#'

  return (
    <section id="localizacao" className="section location">
      <div className="section__inner">
        <div className="location__layout">
          <Reveal>
            <div className="location__left">
              <SectionHeading
                eyebrow="Localização"
                title="Escolha o estado e a unidade de atendimento."
                description="Selecione abaixo para visualizar no mapa."
              />

              <div className="location__field">
                <label className="location__label" htmlFor="location-state">
                  Estado
                </label>
                <div className="location__dropdown">
                  <button
                    id="location-state"
                    type="button"
                    className="location__select location__select-button"
                    onClick={() => setStateMenuOpen((open) => !open)}
                    aria-expanded={stateMenuOpen}
                    aria-controls="location-state-list"
                  >
                    <span>{stateLabels.find((state) => state.key === activeState)?.label}</span>
                    <FiChevronDown className={stateMenuOpen ? 'location__chevron location__chevron--open' : 'location__chevron'} />
                  </button>

                  {stateMenuOpen ? (
                    <ul id="location-state-list" className="location__dropdown-list" role="listbox" aria-label="Estados disponíveis">
                      {stateLabels.map((stateOption) => (
                        <li key={stateOption.key}>
                          <button
                            type="button"
                            className={`location__dropdown-option ${activeState === stateOption.key ? 'location__dropdown-option--active' : ''}`}
                            onClick={() => {
                              setActiveState(stateOption.key)
                              setStateMenuOpen(false)
                            }}
                          >
                            {stateOption.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </div>

              <div className="location__field">
                <label className="location__label" id="location-unit-list-label">
                  Unidade
                </label>
                <ul className="location__unit-list" aria-labelledby="location-unit-list-label">
                  {filteredUnits.map((unit) => (
                    <li key={unit.id}>
                      <button
                        type="button"
                        className={`location__unit-item ${activeUnit?.id === unit.id ? 'location__unit-item--active' : ''}`}
                        onClick={() => setActiveUnitId(unit.id)}
                      >
                        <strong>{unit.title}</strong>
                        <span>{unit.address}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="location__map-wrap">
              {activeUnit ? (
                <>
                  <div className="location__map-head">
                    <p>{activeUnit.title}</p>
                    <span>{activeUnit.state}</span>
                  </div>

                  <p className="location__map-address">
                    <FiMapPin />
                    {activeUnit.address}
                  </p>

                  <div className="location__frame">
                    <iframe
                      src={activeMapEmbed}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      title={activeUnit.title}
                    />
                  </div>

                  <a className="location__map-link" href={activeMapUrl} target="_blank" rel="noopener noreferrer">
                    <FiNavigation />
                    Abrir no Google Maps
                  </a>
                </>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
