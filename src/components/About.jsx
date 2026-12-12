import Photo from './Photo.jsx'

export default function About() {
  return (
    <section id="nosotros" className="section section--cream">
      <div className="container about">
        <div className="about__txt">
          <p className="eyebrow eyebrow--dark">Nosotras</p>
          <h2>Un lugar pensado <em>por y para mujeres</em></h2>
          <p>
            Espacio Moreno nace para ofrecer a profesionales de la salud y el bienestar un lugar propio donde trabajar:
            cuidado, bien ubicado y con la calidez que los pacientes buscan.
          </p>
          <p>
            Nuestros consultorios y módulos son <strong>exclusivos para mujeres profesionales</strong>. Creemos en los
            espacios que acompañan: ambientes tranquilos, buena atención y una comunidad que se potencia entre sí.
          </p>
        </div>
        <Photo src="img/consultorio-2.jpg" label="Sala de espera" className="about__img" />
      </div>
    </section>
  )
}
