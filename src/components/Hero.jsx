import { SITE } from '../data/config.js'

export default function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="hero__bg" style={{ backgroundImage: 'url(img/consultorio-2.jpg)' }} />
      <div className="container hero__in">
        <p className="eyebrow hero__eyebrow"><span>Consultorios profesionales</span><span className="hero__sep"> · </span><span>Bahía Blanca</span></p>
        <h1>
          Un espacio <em>de mujeres</em>
        </h1>
        <p className="hero__lead">
          Consultorios y módulos para profesionales mujeres, y un lugar cálido donde los pacientes se sienten en casa.
        </p>
        <div className="paths">
          <a className="path" href="#profesionales">
            <span className="path__k">Soy profesional</span>
            <strong>Alquilá tu consultorio o módulo</strong>
            <span className="path__go">Ver espacios →</span>
          </a>
          <a className="path path--alt" href="#pacientes">
            <span className="path__k">Soy paciente</span>
            <strong>Reservá turno con una profesional</strong>
            <span className="path__go">Reservar →</span>
          </a>
        </div>
        <p className="hero__addr">{SITE.direccion}</p>
      </div>
    </section>
  )
}
