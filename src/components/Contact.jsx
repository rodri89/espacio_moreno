import { SITE } from '../data/config.js'

const mapQ = encodeURIComponent(SITE.direccion + ', Argentina')

export default function Contact() {
  return (
    <section id="contacto" className="section">
      <div className="container contact">
        <div>
          <p className="eyebrow eyebrow--dark">Contacto</p>
          <h2>Te <em>esperamos</em></h2>
          <ul className="contact__list">
            <li><span>Dirección</span>{SITE.direccion}</li>
            <li><span>Horarios</span>{SITE.horarios}</li>
            <li><span>Instagram</span><a href={SITE.instagram} target="_blank" rel="noreferrer">{SITE.instagramUser}</a></li>
            <li><span>Email</span><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
          </ul>
        </div>
        <iframe
          className="map"
          title="Mapa Espacio Moreno"
          loading="lazy"
          src={`https://www.google.com/maps?q=${mapQ}&output=embed`}
        />
      </div>
    </section>
  )
}
