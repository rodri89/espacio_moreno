import Logo from './Logo.jsx'
import { SITE } from '../data/config.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__in">
        <Logo size={36} />
        <p>{SITE.nombre} · {SITE.subtitulo} · {SITE.direccion}</p>
        <p>© {new Date().getFullYear()} {SITE.nombre} · <a href={SITE.loginUrl} target="_blank" rel="noreferrer">Acceso profesionales</a></p>
      </div>
    </footer>
  )
}
