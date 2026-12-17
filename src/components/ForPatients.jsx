import Logo from './Logo.jsx'
import { waLink } from '../data/config.js'
import { useConsultorio, nombreProf } from '../lib/turnosApi.js'

export default function ForPatients() {
  const { cargando, profesionales } = useConsultorio()
  return (
    <section id="pacientes" className="section">
      <div className="container">
        <p className="eyebrow eyebrow--dark">Para pacientes</p>
        <h2>Reservá tu turno <em>con una profesional</em></h2>
        <p className="lead">Tocá en una profesional para ver su agenda y reservar.</p>

        {cargando && <p className="pcards__msg">Cargando profesionales…</p>}
        {!cargando && profesionales.length === 0 && (
          <p className="pcards__msg">
            Muy pronto vas a poder reservar online. Mientras tanto, pedí tu turno por{' '}
            <a href={waLink('Hola! Quiero pedir un turno en Espacio Moreno.')} target="_blank" rel="noreferrer">WhatsApp</a>.
          </p>
        )}

        <div className="pcards">
          {profesionales.map((p) => (
            <a className="pcard" key={p.id} href={`#/turnos/${p.id}`}>
              <div className="pcard__img" style={p.foto_url ? { backgroundImage: `url(${p.foto_url})` } : undefined}>
                {!p.foto_url && <Logo size={64} />}
              </div>
              <div className="pcard__txt">
                <strong>{nombreProf(p)}</strong>
                <small>{p.especialidad?.nombre}</small>
                <span>Reservar turno →</span>
              </div>
            </a>
          ))}
        </div>

        {profesionales.length > 0 && (
          <div className="pcards__cta">
            <a className="btn" href="#/turnos">Reservar turno</a>
          </div>
        )}
      </div>
    </section>
  )
}
