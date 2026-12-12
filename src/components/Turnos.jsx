import { useMemo, useState } from 'react'
import Logo from './Logo.jsx'
import { SITE, PROFESIONALES, HORARIOS_DEMO, OBRAS_SOCIALES, waLink } from '../data/config.js'

// Pantalla de turnos. Por ahora es solo visual: la conexión con la agenda real (Salud360) se hace después.
// Los datos del paciente replican los de TurnosOnlineBB (DNI para pacientes existentes; alta completa para nuevos).
function proximosDias(n = 7) {
  const out = []
  const d = new Date()
  while (out.length < n) {
    d.setDate(d.getDate() + 1)
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push(new Date(d))
  }
  return out
}
const fmtDia = (d) => d.toLocaleDateString('es-AR', { weekday: 'short', day: 'numeric', month: 'short' })

const NUEVO_VACIO = {
  dni: '', nombre: '', apellido: '', fecha_nacimiento: '', telefono: '', localidad: '', domicilio: '', mail: '',
  obra_social: '', numero_afiliado: '', plan: '', primera_consulta: '', terminos: false,
}
const soloNumeros = (v) => v.replace(/\D/g, '')
const dniOk = (v) => /^\d{7,8}$/.test(v)

export default function Turnos({ profId }) {
  const dias = useMemo(() => proximosDias(), [])
  const [dia, setDia] = useState(0)
  const [hora, setHora] = useState('')
  const [tipo, setTipo] = useState('') // '' | 'existente' | 'nuevo'
  const [dniEx, setDniEx] = useState('')
  const [n, setN] = useState(NUEVO_VACIO)
  const [aviso, setAviso] = useState(false)

  const prof = PROFESIONALES.find((p) => p.id === profId) || null
  const elegir = (id) => { window.location.hash = `#/turnos/${id}` }
  const setNf = (k) => (e) => setN({ ...n, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const particular = n.obra_social === 'PARTICULAR'
  const nuevoOk =
    dniOk(n.dni) && n.nombre.trim() && n.apellido.trim() && n.fecha_nacimiento && n.telefono.length >= 8 &&
    n.localidad.trim() && n.domicilio.trim() && /\S+@\S+\.\S+/.test(n.mail) && n.obra_social &&
    (particular || n.numero_afiliado.trim()) && n.primera_consulta && n.terminos
  const pacienteOk = tipo === 'existente' ? dniOk(dniEx) : tipo === 'nuevo' ? Boolean(nuevoOk) : false
  const listo = Boolean(prof && hora && pacienteOk)

  const falta = !prof ? 'Elegí un profesional para continuar.'
    : !hora ? 'Elegí un horario para continuar.'
    : !tipo ? 'Indicá si ya sos paciente o sos nuevo.'
    : !pacienteOk ? 'Completá tus datos para continuar.' : ''

  const quien = tipo === 'existente' ? `DNI ${dniEx}` : tipo === 'nuevo' ? `${n.nombre} ${n.apellido} (DNI ${n.dni})` : ''
  const msg = prof
    ? `Hola! Quiero reservar un turno con ${prof.nombre} (${prof.especialidad}) para el ${fmtDia(dias[dia])}${hora ? ` a las ${hora}` : ''}. Paciente: ${quien}.`
    : 'Hola! Quiero reservar un turno.'

  const off = !prof

  return (
    <main className="turnos">
      <div className="container">
        <a className="turnos__back" href="#pacientes">← Volver</a>
        <p className="eyebrow eyebrow--dark">Turnos</p>
        <h1 className="turnos__title">Reservar <em>turno</em></h1>

        <div className="turnos__grid">
          <div className="turnos__main">
            <div className="booker__step">
              <h3><span>1</span> {prof ? 'Profesional' : 'Elegí un profesional'}</h3>
              <div className="pros">
                {PROFESIONALES.map((p) => (
                  <button key={p.id} type="button" className={`pro ${prof?.id === p.id ? 'pro--on' : ''}`} onClick={() => elegir(p.id)}>
                    <i className="pro__av" style={p.foto ? { backgroundImage: `url(${p.foto})` } : undefined} />
                    <strong>{p.nombre}</strong>
                    <small>{p.especialidad}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className={`booker__step ${off ? 'booker__step--off' : ''}`}>
              <h3><span>2</span> Día</h3>
              <div className="chips">
                {dias.map((d, i) => (
                  <button key={i} type="button" disabled={off} className={`chip ${prof && dia === i ? 'chip--on' : ''}`} onClick={() => setDia(i)}>{fmtDia(d)}</button>
                ))}
              </div>
            </div>

            <div className={`booker__step ${off ? 'booker__step--off' : ''}`}>
              <h3><span>3</span> Horario</h3>
              <div className="chips">
                {HORARIOS_DEMO.map((h) => (
                  <button key={h} type="button" disabled={off} className={`chip ${hora === h ? 'chip--on' : ''}`} onClick={() => setHora(h)}>{h}</button>
                ))}
              </div>
            </div>

            <div className={`booker__step ${off ? 'booker__step--off' : ''}`}>
              <h3><span>4</span> Tus datos</h3>
              <div className="seg" role="tablist">
                <button type="button" disabled={off} className={`seg__b ${tipo === 'existente' ? 'seg__b--on' : ''}`} onClick={() => setTipo('existente')}>Ya soy paciente</button>
                <button type="button" disabled={off} className={`seg__b ${tipo === 'nuevo' ? 'seg__b--on' : ''}`} onClick={() => setTipo('nuevo')}>Soy paciente nuevo</button>
              </div>

              {tipo === 'existente' && (
                <div className="pform">
                  <p className="pform__help">Si ya usaste el sitio, solo ingresá tu DNI.</p>
                  <label>DNI
                    <input inputMode="numeric" maxLength={8} placeholder="Sin puntos, solo números" value={dniEx} onChange={(e) => setDniEx(soloNumeros(e.target.value))} />
                  </label>
                </div>
              )}

              {tipo === 'nuevo' && (
                <div className="pform">
                  <p className="pform__help">Es la primera vez: completá tus datos para registrarte. Los campos con * son obligatorios.</p>
                  <div className="pform__grid">
                    <label>* DNI<input inputMode="numeric" maxLength={8} placeholder="Sin puntos, solo números" value={n.dni} onChange={(e) => setN({ ...n, dni: soloNumeros(e.target.value) })} /></label>
                    <label>* Fecha de nacimiento<input type="date" value={n.fecha_nacimiento} onChange={setNf('fecha_nacimiento')} /></label>
                    <label>* Nombre<input value={n.nombre} onChange={setNf('nombre')} autoComplete="given-name" /></label>
                    <label>* Apellido<input value={n.apellido} onChange={setNf('apellido')} autoComplete="family-name" /></label>
                    <label>* Celular<input type="tel" inputMode="numeric" placeholder="Solo números (ej: 2915050050)" value={n.telefono} onChange={(e) => setN({ ...n, telefono: soloNumeros(e.target.value) })} /></label>
                    <label>* Mail<input type="email" value={n.mail} onChange={setNf('mail')} autoComplete="email" /></label>
                    <label>* Localidad<input value={n.localidad} onChange={setNf('localidad')} /></label>
                    <label>* Domicilio<input value={n.domicilio} onChange={setNf('domicilio')} autoComplete="street-address" /></label>
                    <label>* Obra social
                      <select value={n.obra_social} onChange={setNf('obra_social')}>
                        <option value="">Elegí una opción</option>
                        {OBRAS_SOCIALES.map((o) => <option key={o}>{o}</option>)}
                      </select>
                    </label>
                    {!particular && (
                      <label>* N° de afiliado<input value={n.numero_afiliado} onChange={setNf('numero_afiliado')} disabled={!n.obra_social} /></label>
                    )}
                    {!particular && (
                      <label>Plan<input value={n.plan} onChange={setNf('plan')} disabled={!n.obra_social} /></label>
                    )}
                    <fieldset className="pform__radio">
                      <legend>* ¿Es primera consulta?</legend>
                      <label><input type="radio" name="primera" checked={n.primera_consulta === '1'} onChange={() => setN({ ...n, primera_consulta: '1' })} /> Sí</label>
                      <label><input type="radio" name="primera" checked={n.primera_consulta === '0'} onChange={() => setN({ ...n, primera_consulta: '0' })} /> No</label>
                    </fieldset>
                  </div>
                  <label className="pform__check">
                    <input type="checkbox" checked={n.terminos} onChange={setNf('terminos')} />
                    <span>He leído y acepto los <a href="#/turnos" onClick={(e) => e.preventDefault()}>Términos y Condiciones</a></span>
                  </label>
                </div>
              )}
            </div>
          </div>

          <aside className="resumen">
            <Logo size={44} light={false} />
            <h3>Tu turno</h3>
            <dl>
              <dt>Profesional</dt><dd>{prof ? `${prof.nombre} · ${prof.especialidad}` : 'Sin elegir'}</dd>
              <dt>Día</dt><dd>{prof ? fmtDia(dias[dia]) : '—'}</dd>
              <dt>Horario</dt><dd>{hora || '—'}</dd>
              <dt>Paciente</dt><dd>{pacienteOk ? quien : '—'}</dd>
            </dl>
            {SITE.agendaUrl ? (
              <a className={`btn ${listo ? '' : 'btn--off'}`} href={listo ? SITE.agendaUrl : undefined} target="_blank" rel="noreferrer">Reservar turno</a>
            ) : (
              <button className="btn" type="button" disabled={!listo} onClick={() => setAviso(true)}>Reservar turno</button>
            )}
            {!listo && <p className="resumen__hint">{falta}</p>}
            {aviso && listo && (
              <p className="booker__aviso">
                La reserva online estará disponible pronto. Por ahora podés pedir el turno por{' '}
                <a href={waLink(msg)} target="_blank" rel="noreferrer">WhatsApp</a>.
              </p>
            )}
          </aside>
        </div>
      </div>
    </main>
  )
}
