import { useState } from 'react'
import { SITE, ESPACIOS, INCLUYE, MODALIDADES, PASOS, waLink } from '../data/config.js'

export default function ForProfessionals() {
  const [f, setF] = useState({ nombre: '', profesion: '', matricula: '', tel: '', espacio: 'Consultorio', modalidad: MODALIDADES[0], msg: '' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  const enviar = (e) => {
    e.preventDefault()
    const txt =
      `Hola! Soy ${f.nombre}, ${f.profesion}${f.matricula ? ` (matrícula ${f.matricula})` : ''}.\n` +
      `Me interesa: ${f.espacio} · ${f.modalidad}.\n` +
      (f.msg ? `${f.msg}\n` : '') +
      `Mi teléfono: ${f.tel}`
    window.open(waLink(txt), '_blank', 'noreferrer')
  }

  return (
    <section id="profesionales" className="section section--cream">
      <div className="container">
        <p className="eyebrow eyebrow--dark">Para profesionales</p>
        <h2>Tu lugar <em>para atender</em></h2>
        <p className="lead">
          Alquilá un consultorio o un módulo en Espacio Moreno.{' '}
          <span className="badge">Exclusivo para mujeres profesionales</span>
        </p>

        <div className="spaces">
          {ESPACIOS.map((e) => (
            <article className="space" key={e.titulo}>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
              <ul>{e.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <p className="space__price">{e.precio}</p>
            </article>
          ))}
          <article className="space space--incl">
            <h3>Qué incluye</h3>
            <ul>{INCLUYE.map((i) => <li key={i}>{i}</li>)}</ul>
          </article>
        </div>

        <ol className="steps">
          {PASOS.map(([t, d], i) => (
            <li key={t}><span>{String(i + 1).padStart(2, '0')}</span><strong>{t}</strong><p>{d}</p></li>
          ))}
        </ol>

        <form className="form" onSubmit={enviar}>
          <h3>Quiero mi espacio</h3>
          <div className="form__grid">
            <label>Nombre y apellido<input required value={f.nombre} onChange={set('nombre')} /></label>
            <label>Profesión / especialidad<input required value={f.profesion} onChange={set('profesion')} /></label>
            <label>Matrícula<input value={f.matricula} onChange={set('matricula')} /></label>
            <label>WhatsApp<input required type="tel" value={f.tel} onChange={set('tel')} /></label>
            <label>Espacio
              <select value={f.espacio} onChange={set('espacio')}>{ESPACIOS.map((e) => <option key={e.titulo}>{e.titulo}</option>)}</select>
            </label>
            <label>Modalidad
              <select value={f.modalidad} onChange={set('modalidad')}>{MODALIDADES.map((m) => <option key={m}>{m}</option>)}</select>
            </label>
            <label className="form__full">Mensaje (opcional)<textarea rows="3" value={f.msg} onChange={set('msg')} /></label>
          </div>
          <button className="btn" type="submit">Enviar consulta por WhatsApp</button>
          <p className="form__note">Los espacios son solo para mujeres profesionales. Te respondemos a la brevedad.</p>
        </form>
      </div>
    </section>
  )
}
