import { useEffect, useState } from 'react'
import { SITE } from '../data/config.js'

// Cliente de la API pública de TurnosOnlineBB (/api/publico). Ver md/API_PUBLICA.md en ese repo.
// Todas las funciones devuelven { status, data }; si no hay conexión tiran Error con un mensaje para mostrar.
async function req(path, { method = 'GET', body } = {}) {
  let res
  try {
    res = await fetch(`${SITE.turnosApi}/${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json', Accept: 'application/json' } : { Accept: 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
    })
  } catch {
    throw new Error('No pudimos conectarnos con la agenda. Revisá tu conexión e intentá de nuevo.')
  }
  let data = null
  try { data = await res.json() } catch { /* respuesta sin JSON (ej. 500 del servidor) */ }
  if (res.status === 429) {
    data = { ok: false, codigo: 'limite', mensaje: 'Hiciste muchos intentos seguidos. Esperá un minuto y probá de nuevo.' }
  }
  if (!data) data = { ok: false, mensaje: 'La agenda no respondió bien. Intentá de nuevo en unos minutos.' }
  return { status: res.status, data }
}

const qs = (o) => new URLSearchParams(Object.entries(o).filter(([, v]) => v !== undefined && v !== null)).toString()

export const api = {
  consultorio: () => req(`consultorios/${SITE.consultorioId}`),
  obrasSociales: (medicoId) => req(`obras-sociales?${qs({ medico_id: medicoId })}`),
  fechas: (medicoId, p) => req(`medicos/${medicoId}/fechas?${qs(p)}`),
  horarios: (medicoId, p) => req(`medicos/${medicoId}/horarios?${qs(p)}`),
  consultar: (body) => req('pacientes/consultar', { method: 'POST', body }),
  reservar: (body) => req('turnos', { method: 'POST', body }),
}

// Profesionales del consultorio. Se piden una sola vez y se comparten entre Home y Turnos.
let cache = null
function cargarConsultorio() {
  if (!SITE.consultorioId) return Promise.resolve({ profesionales: [], error: 'sin_configurar' })
  if (!cache) {
    cache = api.consultorio()
      .then(({ data }) => (data.ok ? { consultorio: data.consultorio, profesionales: data.profesionales } : { profesionales: [], error: data.mensaje }))
      .catch((e) => { cache = null; return { profesionales: [], error: e.message } })
  }
  return cache
}

export function useConsultorio() {
  const [st, setSt] = useState({ cargando: true, profesionales: [] })
  useEffect(() => {
    let vivo = true
    cargarConsultorio().then((r) => vivo && setSt({ cargando: false, ...r }))
    return () => { vivo = false }
  }, [])
  return st
}

export const nombreProf = (p) => `${p.nombre} ${p.apellido}`.trim()

// Fechas de la API (YYYY-MM-DD) como fecha local, sin corrimiento de zona horaria
export const aFecha = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
export const fmtFecha = (s, opts = { weekday: 'short', day: 'numeric', month: 'short' }) => aFecha(s).toLocaleDateString('es-AR', opts)
