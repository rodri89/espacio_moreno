import Logo from './Logo.jsx'
import { PROFESIONALES } from '../data/config.js'

export default function ForPatients() {
  return (
    <section id="pacientes" className="section">
      <div className="container">
        <p className="eyebrow eyebrow--dark">Para pacientes</p>
        <h2>Reservá tu turno <em>con una profesional</em></h2>
        <p className="lead">Tocá en una profesional para ver su agenda y reservar.</p>

        <div className="pcards">
          {PROFESIONALES.map((p) => (
            <a className="pcard" key={p.id} href={`#/turnos/${p.id}`}>
              <div className="pcard__img" style={p.foto ? { backgroundImage: `url(${p.foto})` } : undefined}>
                {!p.foto && <Logo size={64} />}
              </div>
              <div className="pcard__txt">
                <strong>{p.nombre}</strong>
                <small>{p.especialidad}</small>
                <span>Reservar turno →</span>
              </div>
            </a>
          ))}
        </div>

        <div className="pcards__cta">
          <a className="btn" href="#/turnos">Reservar turno</a>
        </div>
      </div>
    </section>
  )
}
