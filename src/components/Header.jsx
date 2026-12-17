import { useState } from 'react'
import Logo from './Logo.jsx'
import { SITE } from '../data/config.js'

const LINKS = [
  ['#profesionales', 'Soy profesional'],
  ['#pacientes', 'Soy paciente'],
  ['#recorrido', 'El espacio'],
  ['#contacto', 'Contacto'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="header">
      <div className="container header__in">
        <a href="#inicio" className="brand" onClick={close}>
          <Logo size={40} />
          <span className="brand__txt">
            <strong>{SITE.nombre.toUpperCase()}</strong>
            <small>{SITE.subtitulo.toUpperCase()}</small>
          </span>
        </a>
        <button className="burger" aria-label="Menú" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav className={`nav ${open ? 'nav--open' : ''}`}>
          {LINKS.map(([href, txt]) => (
            <a key={href} href={href} onClick={close}>{txt}</a>
          ))}
          <a className="btn btn--sm btn--ghost" href={SITE.loginUrl} target="_blank" rel="noreferrer" onClick={close} title="Agenda para profesionales, administración y secretarías">Ingresar</a>
          <a className="btn btn--sm" href="#/turnos" onClick={close}>Reservar turno</a>
        </nav>
      </div>
    </header>
  )
}
