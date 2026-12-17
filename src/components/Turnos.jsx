import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import { SITE, waLink } from '../data/config.js'
import { api, useConsultorio, nombreProf, fmtFecha } from '../lib/turnosApi.js'

// Pantalla de turnos: profesionales, días y horarios reales de TurnosOnlineBB, y la reserva completa.
// Los datos del paciente replican los de TurnosOnlineBB (DNI para pacientes existentes; alta completa para nuevos).
const NUEVO_VACIO = {
  dni: '', nombre: '', apellido: '', fecha_nacimiento: '', telefono: '', localidad: '', domicilio: '', mail: '',
  obra_social: '', numero_afiliado: '', plan: '', primera_consulta: '', terminos: false,
}
const PARTICULAR = 'PARTICULAR'
const FECHAS_VISIBLES = 10
const soloNumeros = (v) => v.replace(/\D/g, '')
const dniOk = (v) => /^\d{7,8}$/.test(v)
const hoyIso = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
const fmtHora = (h) => (h.horario2 ? `${h.horario} y ${h.horario2}` : h.horario)

const MOTIVO_DNI = {
  registro_pendiente: 'Tu registro todavía está pendiente de aprobación del consultorio. Te van a contactar.',
  contactar_consultorio: 'No podemos reservar online con este DNI. Comunicate con el consultorio.',
}

export default function Turnos({ profId }) {
  const { cargando, profesionales, error: errorProfs } = useConsultorio()
  const prof = profesionales.find((p) => p.id === profId) || null

  const [tipo, setTipo] = useState(null)
  const [pc, setPc] = useState('') // primera consulta, solo si la profesional tiene turnos dobles de primera vez
  const [fechas, setFechas] = useState({ cargando: false, lista: [], error: '' })
  const [verTodas, setVerTodas] = useState(false)
  const [fecha, setFecha] = useState('')
  const [horarios, setHorarios] = useState({ cargando: false, lista: [], error: '' })
  const [hora, setHora] = useState(null)
  const [obras, setObras] = useState({ lista: [], afiliado_obligatorio: false })

  const [tipoPac, setTipoPac] = useState('') // '' | 'existente' | 'nuevo'
  const [dniEx, setDniEx] = useState('')
  const [estadoDni, setEstadoDni] = useState(null)
  const [terminosEx, setTerminosEx] = useState(false)
  const [n, setN] = useState(NUEVO_VACIO)
  const [website, setWebsite] = useState('') // honeypot: los bots lo completan, las personas no lo ven

  const [enviando, setEnviando] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState(null)
  const [resultado, setResultado] = useState(null)

  const doble = Boolean(prof?.primer_control_doble)
  const tipos = prof?.tipos_turno?.length ? prof.tipos_turno : [{ id: 1, nombre: 'Consulta' }]
  const pcAgenda = doble ? pc : '0'
  const agendaLista = Boolean(prof && tipo && (!doble || pc))

  // Al cambiar de profesional se arranca de cero
  useEffect(() => {
    setTipo(prof ? tipos[0].id : null)
    setPc(''); setFecha(''); setHora(null); setVerTodas(false); setErrorEnvio(null); setResultado(null)
    setFechas({ cargando: false, lista: [], error: '' })
    if (!prof) return
    let vivo = true
    api.obrasSociales(prof.id)
      .then(({ data }) => vivo && data.ok && setObras({ lista: data.obras_sociales.map((o) => o.nombre), afiliado_obligatorio: Boolean(data.afiliado_obligatorio) }))
      .catch(() => {})
    return () => { vivo = false }
  }, [prof?.id])  // eslint-disable-line react-hooks/exhaustive-deps

  const cargarFechas = () => {
    if (!agendaLista) return () => {}
    let vivo = true
    setFechas({ cargando: true, lista: [], error: '' })
    api.fechas(prof.id, { tipo_turno: tipo, primer_control: pcAgenda, desde: hoyIso(), dias: Math.min(prof.ventana_dias || 31, 62) })
      .then(({ data }) => vivo && setFechas({ cargando: false, lista: data.ok ? data.fechas : [], error: data.ok ? '' : data.mensaje }))
      .catch((e) => vivo && setFechas({ cargando: false, lista: [], error: e.message }))
    return () => { vivo = false }
  }
  useEffect(() => { setFecha(''); setHora(null); return cargarFechas() }, [prof?.id, tipo, pcAgenda, agendaLista])  // eslint-disable-line react-hooks/exhaustive-deps

  const cargarHorarios = () => {
    if (!agendaLista || !fecha) { setHorarios({ cargando: false, lista: [], error: '' }); return () => {} }
    let vivo = true
    setHorarios({ cargando: true, lista: [], error: '' })
    api.horarios(prof.id, { fecha, tipo_turno: tipo, primer_control: pcAgenda })
      .then(({ data }) => vivo && setHorarios({ cargando: false, lista: data.ok ? data.horarios : [], error: data.ok ? '' : data.mensaje }))
      .catch((e) => vivo && setHorarios({ cargando: false, lista: [], error: e.message }))
    return () => { vivo = false }
  }
  useEffect(() => { setHora(null); return cargarHorarios() }, [fecha])  // eslint-disable-line react-hooks/exhaustive-deps

  // Paciente existente: con un DNI válido se consulta si puede reservar (no devuelve datos personales)
  useEffect(() => {
    setEstadoDni(null)
    if (tipoPac !== 'existente' || !prof || !dniOk(dniEx)) return
    let vivo = true
    const t = setTimeout(() => {
      api.consultar({ dni: dniEx, medico_id: prof.id, website })
        .then(({ data }) => vivo && setEstadoDni(data))
        .catch((e) => vivo && setEstadoDni({ ok: false, mensaje: e.message }))
    }, 400)
    return () => { vivo = false; clearTimeout(t) }
  }, [tipoPac, dniEx, prof?.id])  // eslint-disable-line react-hooks/exhaustive-deps

  const elegir = (id) => { window.location.hash = `#/turnos/${id}` }
  const setNf = (k) => (e) => setN({ ...n, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })

  const particular = n.obra_social === PARTICULAR
  const pideAfiliado = !particular && obras.afiliado_obligatorio
  const nuevoOk =
    dniOk(n.dni) && n.nombre.trim() && n.apellido.trim() && n.fecha_nacimiento && n.telefono.length >= 8 &&
    n.localidad.trim() && n.domicilio.trim() && /\S+@\S+\.\S+/.test(n.mail) && n.obra_social &&
    (!pideAfiliado || n.numero_afiliado.trim()) && (doble || n.primera_consulta) && n.terminos
  const existenteOk = Boolean(estadoDni?.ok && estadoDni.existe && estadoDni.puede_reservar && (!estadoDni.requiere_terminos || terminosEx))
  const pacienteOk = tipoPac === 'existente' ? existenteOk : tipoPac === 'nuevo' ? Boolean(nuevoOk) : false
  const listo = Boolean(agendaLista && fecha && hora && pacienteOk)

  const falta = !prof ? 'Elegí un profesional para continuar.'
    : !agendaLista ? 'Indicá si es tu primera consulta.'
    : !fecha ? 'Elegí un día para continuar.'
    : !hora ? 'Elegí un horario para continuar.'
    : !tipoPac ? 'Indicá si ya sos paciente o sos nuevo.'
    : !pacienteOk ? 'Completá tus datos para continuar.' : ''

  const quien = tipoPac === 'existente' ? `DNI ${dniEx}` : tipoPac === 'nuevo' ? `${n.nombre} ${n.apellido} (DNI ${n.dni})` : ''
  const msgWa = prof
    ? `Hola! Quiero reservar un turno con ${nombreProf(prof)}${fecha ? ` para el ${fmtFecha(fecha)}` : ''}${hora ? ` a las ${hora.horario}` : ''}.`
    : 'Hola! Quiero reservar un turno.'

  async function reservar(confirmarReemplazo = false) {
    setEnviando(true); setErrorEnvio(null)
    const primerControl = doble ? pc : tipoPac === 'nuevo' ? n.primera_consulta : '0'
    const paciente = tipoPac === 'existente'
      ? { modo: 'existente', dni: dniEx }
      : { modo: 'nuevo', ...n, primera_consulta: undefined, terminos: undefined }
    try {
      const { data } = await api.reservar({
        consultorio_id: SITE.consultorioId,
        medico_id: prof.id, fecha, horario: hora.horario, horario2: hora.horario2 || null,
        tipo_turno: tipo, primer_control: Number(primerControl || 0),
        terminos: tipoPac === 'nuevo' ? n.terminos : terminosEx || !estadoDni?.requiere_terminos,
        confirmar_reemplazo: confirmarReemplazo, paciente, website,
      })
      if (data.ok && data.estado === 'requiere_pago') {
        setResultado(data)
        window.location.href = data.pago.url
      } else if (data.ok) {
        setResultado(data)
        window.scrollTo(0, 0)
      } else {
        setErrorEnvio(data)
        if (data.codigo === 'ocupado' || data.codigo === 'horario_no_disponible') { setHora(null); cargarHorarios() }
      }
    } catch (e) {
      setErrorEnvio({ mensaje: e.message })
    } finally {
      setEnviando(false)
    }
  }

  if (resultado) return <Resultado r={resultado} prof={prof} fecha={fecha} hora={hora} />

  const sinAgenda = !cargando && profesionales.length === 0
  const fechasVisibles = verTodas ? fechas.lista : fechas.lista.slice(0, FECHAS_VISIBLES)
  let paso = 1

  return (
    <main className="turnos">
      <div className="container">
        <a className="turnos__back" href="#pacientes">← Volver</a>
        <p className="eyebrow eyebrow--dark">Turnos</p>
        <h1 className="turnos__title">Reservar <em>turno</em></h1>

        {sinAgenda ? (
          <p className="turnos__aviso">
            {errorProfs && errorProfs !== 'sin_configurar' ? `${errorProfs} ` : 'La reserva online estará disponible muy pronto. '}
            Mientras tanto podés pedir tu turno por <a href={waLink(msgWa)} target="_blank" rel="noreferrer">WhatsApp</a>.
          </p>
        ) : (
        <div className="turnos__grid">
          <div className="turnos__main">
            <div className="booker__step">
              <h3><span>{paso++}</span> {prof ? 'Profesional' : 'Elegí un profesional'}</h3>
              {cargando && <p className="pform__help">Cargando profesionales…</p>}
              <div className="pros">
                {profesionales.map((p) => (
                  <button key={p.id} type="button" className={`pro ${prof?.id === p.id ? 'pro--on' : ''}`} onClick={() => elegir(p.id)}>
                    <i className="pro__av" style={p.foto_url ? { backgroundImage: `url(${p.foto_url})` } : undefined} />
                    <strong>{nombreProf(p)}</strong>
                    <small>{p.especialidad?.nombre}</small>
                  </button>
                ))}
              </div>
            </div>

            {prof && (tipos.length > 1 || doble) && (
              <div className="booker__step">
                <h3><span>{paso++}</span> Consulta</h3>
                {tipos.length > 1 && (
                  <div className="chips">
                    {tipos.map((t) => (
                      <button key={t.id} type="button" className={`chip ${tipo === t.id ? 'chip--on' : ''}`} onClick={() => setTipo(t.id)}>{t.nombre}</button>
                    ))}
                  </div>
                )}
                {doble && (
                  <div className="seg" role="tablist" style={{ marginTop: tipos.length > 1 ? 14 : 0 }}>
                    <button type="button" className={`seg__b ${pc === '1' ? 'seg__b--on' : ''}`} onClick={() => setPc('1')}>Es mi primera consulta</button>
                    <button type="button" className={`seg__b ${pc === '0' ? 'seg__b--on' : ''}`} onClick={() => setPc('0')}>Ya me atendí con ella</button>
                  </div>
                )}
              </div>
            )}

            <div className={`booker__step ${agendaLista ? '' : 'booker__step--off'}`}>
              <h3><span>{paso++}</span> Día</h3>
              {fechas.cargando && <p className="pform__help">Buscando días con turnos…</p>}
              {fechas.error && <p className="pform__error">{fechas.error}</p>}
              {agendaLista && !fechas.cargando && !fechas.error && fechas.lista.length === 0 && (
                <p className="pform__help">No hay turnos disponibles por ahora. Escribinos por <a href={waLink(msgWa)} target="_blank" rel="noreferrer">WhatsApp</a>.</p>
              )}
              <div className="chips">
                {fechasVisibles.map((f) => (
                  <button key={f} type="button" className={`chip ${fecha === f ? 'chip--on' : ''}`} onClick={() => setFecha(f)}>{fmtFecha(f)}</button>
                ))}
                {!verTodas && fechas.lista.length > FECHAS_VISIBLES && (
                  <button type="button" className="chip chip--mas" onClick={() => setVerTodas(true)}>Ver más días</button>
                )}
              </div>
            </div>

            <div className={`booker__step ${fecha ? '' : 'booker__step--off'}`}>
              <h3><span>{paso++}</span> Horario</h3>
              {horarios.cargando && <p className="pform__help">Buscando horarios…</p>}
              {horarios.error && <p className="pform__error">{horarios.error}</p>}
              {fecha && !horarios.cargando && !horarios.error && horarios.lista.length === 0 && (
                <p className="pform__help">Ya no quedan horarios ese día. Elegí otro.</p>
              )}
              <div className="chips">
                {horarios.lista.map((h) => (
                  <button key={fmtHora(h)} type="button" className={`chip ${hora?.horario === h.horario ? 'chip--on' : ''}`} onClick={() => setHora(h)}>{fmtHora(h)}</button>
                ))}
              </div>
            </div>

            <div className={`booker__step ${prof ? '' : 'booker__step--off'}`}>
              <h3><span>{paso++}</span> Tus datos</h3>
              <div className="seg" role="tablist">
                <button type="button" disabled={!prof} className={`seg__b ${tipoPac === 'existente' ? 'seg__b--on' : ''}`} onClick={() => setTipoPac('existente')}>Ya soy paciente</button>
                <button type="button" disabled={!prof} className={`seg__b ${tipoPac === 'nuevo' ? 'seg__b--on' : ''}`} onClick={() => setTipoPac('nuevo')}>Soy paciente nuevo</button>
              </div>

              {tipoPac === 'existente' && (
                <div className="pform">
                  <p className="pform__help">Si ya sacaste turno en TurnosOnlineBB, solo ingresá tu DNI.</p>
                  <label>DNI
                    <input inputMode="numeric" maxLength={8} placeholder="Sin puntos, solo números" value={dniEx} onChange={(e) => setDniEx(soloNumeros(e.target.value))} />
                  </label>
                  {estadoDni && !estadoDni.ok && <p className="pform__error">{estadoDni.mensaje}</p>}
                  {estadoDni?.ok && !estadoDni.existe && (
                    <p className="pform__error">
                      No encontramos ese DNI. Si es tu primera vez,{' '}
                      <button type="button" className="linklike" onClick={() => { setTipoPac('nuevo'); setN({ ...n, dni: dniEx }) }}>registrate como paciente nuevo</button>.
                    </p>
                  )}
                  {estadoDni?.ok && estadoDni.existe && !estadoDni.puede_reservar && (
                    <p className="pform__error">{MOTIVO_DNI[estadoDni.motivo] || MOTIVO_DNI.contactar_consultorio}</p>
                  )}
                  {estadoDni?.ok && estadoDni.existe && estadoDni.puede_reservar && estadoDni.requiere_terminos && (
                    <label className="pform__check">
                      <input type="checkbox" checked={terminosEx} onChange={(e) => setTerminosEx(e.target.checked)} />
                      <span>He leído y acepto los Términos y Condiciones</span>
                    </label>
                  )}
                  {existenteOk && <p className="pform__ok">¡Listo! Ya podés reservar.</p>}
                </div>
              )}

              {tipoPac === 'nuevo' && (
                <div className="pform">
                  <p className="pform__help">Es la primera vez: completá tus datos para registrarte. Los campos con * son obligatorios.</p>
                  <div className="pform__grid">
                    <label>* DNI<input inputMode="numeric" maxLength={8} placeholder="Sin puntos, solo números" value={n.dni} onChange={(e) => setN({ ...n, dni: soloNumeros(e.target.value) })} /></label>
                    <label>* Fecha de nacimiento<input type="date" max={hoyIso()} value={n.fecha_nacimiento} onChange={setNf('fecha_nacimiento')} /></label>
                    <label>* Nombre<input value={n.nombre} onChange={setNf('nombre')} autoComplete="given-name" maxLength={60} /></label>
                    <label>* Apellido<input value={n.apellido} onChange={setNf('apellido')} autoComplete="family-name" maxLength={60} /></label>
                    <label>* Celular<input type="tel" inputMode="numeric" maxLength={15} placeholder="Solo números (ej: 2915050050)" value={n.telefono} onChange={(e) => setN({ ...n, telefono: soloNumeros(e.target.value) })} /></label>
                    <label>* Mail<input type="email" value={n.mail} onChange={setNf('mail')} autoComplete="email" maxLength={120} /></label>
                    <label>* Localidad<input value={n.localidad} onChange={setNf('localidad')} /></label>
                    <label>* Domicilio<input value={n.domicilio} onChange={setNf('domicilio')} autoComplete="street-address" /></label>
                    <label>* Obra social
                      <select value={n.obra_social} onChange={setNf('obra_social')}>
                        <option value="">Elegí una opción</option>
                        <option value={PARTICULAR}>Particular</option>
                        {obras.lista.filter((o) => o.toUpperCase() !== PARTICULAR).map((o) => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </label>
                    {!particular && (
                      <label>{pideAfiliado ? '* ' : ''}N° de afiliado<input value={n.numero_afiliado} onChange={setNf('numero_afiliado')} disabled={!n.obra_social} /></label>
                    )}
                    {!particular && (
                      <label>Plan<input value={n.plan} onChange={setNf('plan')} disabled={!n.obra_social} /></label>
                    )}
                    {!doble && (
                      <fieldset className="pform__radio">
                        <legend>* ¿Es primera consulta?</legend>
                        <label><input type="radio" name="primera" checked={n.primera_consulta === '1'} onChange={() => setN({ ...n, primera_consulta: '1' })} /> Sí</label>
                        <label><input type="radio" name="primera" checked={n.primera_consulta === '0'} onChange={() => setN({ ...n, primera_consulta: '0' })} /> No</label>
                      </fieldset>
                    )}
                  </div>
                  <label className="pform__check">
                    <input type="checkbox" checked={n.terminos} onChange={setNf('terminos')} />
                    <span>He leído y acepto los Términos y Condiciones</span>
                  </label>
                </div>
              )}
              {/* honeypot: oculto para las personas */}
              <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} name="website" />
            </div>
          </div>

          <aside className="resumen">
            <Logo size={44} light={false} />
            <h3>Tu turno</h3>
            <dl>
              <dt>Profesional</dt><dd>{prof ? `${nombreProf(prof)} · ${prof.especialidad?.nombre || ''}` : 'Sin elegir'}</dd>
              <dt>Día</dt><dd>{fecha ? fmtFecha(fecha) : '—'}</dd>
              <dt>Horario</dt><dd>{hora ? fmtHora(hora) : '—'}</dd>
              <dt>Paciente</dt><dd>{pacienteOk ? quien : '—'}</dd>
            </dl>
            <button className="btn" type="button" disabled={!listo || enviando} onClick={() => reservar(false)}>
              {enviando ? 'Reservando…' : 'Reservar turno'}
            </button>
            {!listo && <p className="resumen__hint">{falta}</p>}
            {errorEnvio && (
              <div className="booker__aviso">
                <p>{errorEnvio.mensaje || 'No pudimos reservar el turno.'}</p>
                {errorEnvio.errores && (
                  <ul>{Object.values(errorEnvio.errores).flat().map((e) => <li key={e}>{e}</li>)}</ul>
                )}
                {errorEnvio.codigo === 'reemplaza_turnos_previos' && (
                  <button className="btn btn--sm" type="button" disabled={enviando} onClick={() => reservar(true)}>Sí, reservar y cancelar el anterior</button>
                )}
                {errorEnvio.codigo === 'paciente_no_existe' && (
                  <p><button type="button" className="linklike" onClick={() => { setTipoPac('nuevo'); setN({ ...n, dni: dniEx }); setErrorEnvio(null) }}>Registrarme como paciente nuevo</button></p>
                )}
                <p>Si el problema sigue, pedí tu turno por <a href={waLink(msgWa)} target="_blank" rel="noreferrer">WhatsApp</a>.</p>
              </div>
            )}
          </aside>
        </div>
        )}
      </div>
    </main>
  )
}

function Resultado({ r, prof, fecha, hora }) {
  const t = r.turno
  let titulo, texto
  if (r.estado === 'confirmado') {
    titulo = <>¡Turno <em>confirmado</em>!</>
    texto = r.mail_enviado ? 'Te enviamos un mail con los datos del turno.' : 'Guardá estos datos. Te vamos a recordar el turno por WhatsApp.'
  } else if (r.estado === 'requiere_pago') {
    titulo = <>Te llevamos a <em>pagar</em></>
    texto = `Para confirmar el turno hay que pagar la reserva en Mercado Pago. El turno queda guardado por ${r.pago.vence_en_min} minutos.`
  } else if (r.estado === 'registro_pendiente') {
    titulo = <>Registro <em>recibido</em></>
    texto = 'Tu registro quedó pendiente de aprobación del consultorio. Cuando te habiliten, vas a poder reservar con tu DNI.'
  } else {
    titulo = <>Solicitud <em>recibida</em></>
    texto = 'Recibimos tu pedido.'
  }
  return (
    <main className="turnos">
      <div className="container">
        <p className="eyebrow eyebrow--dark">Turnos</p>
        <h1 className="turnos__title">{titulo}</h1>
        <div className="resumen resumen--ok">
          <Logo size={44} light={false} />
          <p>{texto}</p>
          {(t || r.estado === 'requiere_pago') && (
            <dl>
              <dt>Profesional</dt><dd>{t?.profesional || (prof && nombreProf(prof))}</dd>
              <dt>Día</dt><dd>{fmtFecha(t?.fecha || fecha, { weekday: 'long', day: 'numeric', month: 'long' })}</dd>
              <dt>Horario</dt><dd>{t ? (t.horario2 ? `${t.horario} y ${t.horario2}` : t.horario) : hora && fmtHora(hora)}</dd>
              {t?.consultorio && <><dt>Dónde</dt><dd>{t.consultorio.nombre} · {t.consultorio.direccion}</dd></>}
            </dl>
          )}
          {r.estado === 'requiere_pago' && <a className="btn" href={r.pago.url}>Ir a Mercado Pago</a>}
          {r.calendario?.google_url && <a className="btn btn--sm" href={r.calendario.google_url} target="_blank" rel="noreferrer">Agregar a Google Calendar</a>}
          <a className="turnos__back" href="#inicio">← Volver al inicio</a>
        </div>
      </div>
    </main>
  )
}
