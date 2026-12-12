import Photo from './Photo.jsx'
import { RECORRIDO } from '../data/config.js'

export default function Gallery() {
  return (
    <section id="recorrido" className="section section--navy">
      <div className="container">
        <p className="eyebrow">El espacio</p>
        <h2>Pasá y <em>conocé el espacio</em></h2>
        <div className="gallery">
          {RECORRIDO.map((p) => (
            <Photo key={p.src} {...p} />
          ))}
        </div>
      </div>
    </section>
  )
}
