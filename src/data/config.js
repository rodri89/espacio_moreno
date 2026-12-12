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
  // Cuando se conecte la agenda de Salud360 (turnos de pacientes), poner acá la URL.
  agendaUrl: '',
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
// TODO: reemplazar por las profesionales reales. "foto" es la ruta en public/img (ej: 'img/profesionales/ana.jpg').
// Mientras esté vacía se muestra un bloque de la marca.
export const PROFESIONALES = [
  { id: 1, nombre: 'Nombre y Apellido', especialidad: 'Especialidad', foto: '' },
  { id: 2, nombre: 'Nombre y Apellido', especialidad: 'Especialidad', foto: '' },
  { id: 3, nombre: 'Nombre y Apellido', especialidad: 'Especialidad', foto: '' },
]

// TODO: reemplazar por las obras sociales reales (en TurnosOnlineBB salen de la tabla de obras sociales)
export const OBRAS_SOCIALES = ['PARTICULAR', 'OSDE', 'Swiss Medical', 'IPROSS', 'PAMI', 'Galeno', 'Medifé', 'Otra']

// Horarios de ejemplo (la agenda real se conecta después)
export const HORARIOS_DEMO = ['09:00', '10:00', '11:30', '15:00', '16:30', '18:00']

// ---- Galería (fotos en public/img/) ----
export const RECORRIDO = [
  { src: 'img/consultorio-1.jpg', label: 'Consultorio' },
  { src: 'img/consultorio-2.jpg', label: 'Sala de espera' },
  { src: 'img/consultorio-3.jpg', label: 'Consultorio' },
  { src: 'img/consultorio-4.jpg', label: 'Consultorio' },
  { src: 'img/consultorio-5.jpg', label: 'Consultorio' },
]
