import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import ForProfessionals from './components/ForProfessionals.jsx'
import Gallery from './components/Gallery.jsx'
import ForPatients from './components/ForPatients.jsx'
import Turnos from './components/Turnos.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import { waLink } from './data/config.js'

// Ruteo simple por hash (funciona en MAMP sin configurar nada):
//   #/turnos       -> pantalla de turnos, hay que elegir profesional
//   #/turnos/2     -> pantalla de turnos con la profesional 2 elegida
//   cualquier otro -> home (los #ids son anclas de las secciones)
function useHash() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const f = () => setHash(window.location.hash)
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  const m = hash.match(/^#\/turnos(?:\/(\d+))?\/?$/)
  const enTurnos = Boolean(m)
  const profId = m && m[1] ? Number(m[1]) : null

  useEffect(() => {
    if (enTurnos) {
      window.scrollTo(0, 0)
    } else if (hash.length > 1) {
      // al volver al home desde Turnos, ir a la sección pedida
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView())
    }
  }, [enTurnos])  // eslint-disable-line react-hooks/exhaustive-deps

  const wa = waLink('Hola! Quiero consultar por Espacio Moreno.')
  return (
    <>
      <Header />
      {enTurnos ? (
        <Turnos profId={profId} />
      ) : (
        <main>
          <Hero />
          <ForProfessionals />
          <ForPatients />
          <Gallery />
          <About />
          <Contact />
        </main>
      )}
      <Footer />
      <a className="wa-float" href={wa} target="_blank" rel="noreferrer" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"><path d="M4 20l1.3-4.2A8 8 0 1 1 8.300 18.800L4 20z"/><path d="M9 9.500c.3 2.500 3 5 5.500 5.500l1.200-1.200-1.800-1-.9.700c-1-.4-2-1.400-2.400-2.400l.7-.9-1-1.800L9 9.500z" fill="currentColor" stroke="none"/></svg>
      </a>
    </>
  )
}
