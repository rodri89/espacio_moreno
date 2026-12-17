// Todo lo editable del sitio está acá. Los valores marcados con TODO son provisorios.
export const SITE = {
  nombre: 'Espacio Moreno',
  subtitulo: 'Consultorios',
  lema: 'Un espacio de mujeres',
  direccion: 'Moreno 291, Bahía Blanca',
  instagram: 'https://www.instagram.com/espacio_moreno/',
  instagramUser: '@espacio_moreno',
  // TODO: reemplazar por el WhatsApp real (formato internacional, sin + ni espacios)
  whatsapp: '5492910000000',
  // TODO: email de contacto
  email: 'hola@espaciomoreno.com.ar',
  // TODO: horarios reales
  horarios: 'Lunes a viernes de 8 a 20 h',
  // Agenda de profesionales, administración y secretarias (botón "Ingresar")
  loginUrl: 'https://salud360.turnosonlinebb.com',
  // API pública de TurnosOnlineBB: profesionales, horarios libres y reserva de turnos
  turnosApi: import.meta.env.VITE_TURNOS_API || 'https://turnosonlinebb.com/api/publico',
  // id del consultorio "Espacio Moreno" en TurnosOnlineBB (tabla consultorios). Mientras sea 0 no se muestra la agenda.
  consultorioId: Number(import.meta.env.VITE_CONSULTORIO_ID || 0),
}

export const waLink = (msg) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`

// ---- Para profesionales: espacios que se alquilan (solo mujeres profesionales) ----
// TODO: confirmar descripciones y precios reales ("Consultar" mientras tanto)
export const ESPACIOS = [
  {
    titulo: 'Consultorio',
    texto: 'Consultorio privado, amueblado y listo para atender. Ideal para quien tiene agenda propia y busca un lugar cálido para sus pacientes.',
    items: ['Escritorio, sillas y mobiliario', 'Luz natural', 'Sala de espera compartida'],
    precio: 'Consultar',
  },
  {
    titulo: 'Módulo',
    texto: 'Un módulo para sumar días y horarios sin el costo de un consultorio completo. Perfecto para empezar o atender pocas horas por semana.',
    items: ['Por hora, turno o día fijo', 'Mobiliario incluido', 'Sala de espera compartida'],
    precio: 'Consultar',
  },
]

export const INCLUYE = [
  'Agenda online para gestionar tus propios turnos',
  'Recepción de pacientes',
  'Ubicación céntrica en Bahía Blanca',
  'Comunidad de profesionales mujeres',
]

export const MODALIDADES = ['Por hora', 'Por turno (mañana o tarde)', 'Día fijo semanal', 'Mensual']

export const PASOS = [
  ['Contanos', 'Completá el formulario o escribinos por WhatsApp.'],
  ['Conocé el espacio', 'Coordinamos una visita para que veas los consultorios.'],
  ['Elegí tu modalidad', 'Definimos días, horarios y tipo de espacio.'],
  ['Empezá a atender', 'Te damos acceso a tu agenda y listo.'],
]

// ---- Para pacientes ----
// Las profesionales, sus horarios y las obras sociales vienen de TurnosOnlineBB (src/lib/turnosApi.js).
// Para que una profesional aparezca, en TurnosOnlineBB tiene que tener a Espacio Moreno como consultorio
// y estar visible para pacientes.

// ---- Galería (fotos en public/img/) ----
export const RECORRIDO = [
  { src: 'img/consultorio-1.jpg', label: 'Consultorio' },
  { src: 'img/consultorio-2.jpg', label: 'Sala de espera' },
  { src: 'img/consultorio-3.jpg', label: 'Consultorio' },
  { src: 'img/consultorio-4.jpg', label: 'Consultorio' },
  { src: 'img/consultorio-5.jpg', label: 'Consultorio' },
]
