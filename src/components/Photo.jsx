// Muestra la foto si existe en /public/img; si no, un bloque de la paleta de marca.
export default function Photo({ src, label, className = '' }) {
  return (
    <figure className={`photo ${className}`} style={{ backgroundImage: `url(${src})` }}>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  )
}
