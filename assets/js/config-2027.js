/* ==========================================================================
   Configuración centralizada de FLISoL Medellín 2027
   Edita únicamente este archivo cuando tengas los enlaces de tus formularios
   externos (Google Forms, Nextcloud Forms, Tally, etc.) o confirmes la sede.
   ========================================================================== */

window.FLISOL_2027_CONFIG = {
  editionYear: 2027,
  eventDateISO: '2027-04-24T09:00:00-05:00',
  eventDateLabel: 'Sábado 24 de abril de 2027',
  eventTimeLabel: '09:00 AM (hora Colombia)',
  venueName: 'Sede por confirmar en Medellín',
  venueStatus: 'En gestión con aliados locales',
  contactEmail: 'flisolmedellinofficial@gmail.com',
  telegramUrl: 'https://t.me/comunidadflisolmedellin',

  // Pega aquí las URLs de tus formularios externos cuando los publiques.
  // Si se dejan vacías (""), el sitio usa automáticamente un enlace de respaldo
  // por correo o Telegram con el asunto prellenado.
  forms: {
    speakers: '',     // Ej: 'https://forms.gle/...' (Convocatoria de Ponentes y Talleres)
    volunteers: '',   // Ej: 'https://forms.gle/...' (Voluntarios e Instaladores)
    sponsors: '',     // Ej: 'https://forms.gle/...' (Aliados y Patrocinadores)
    preregister: ''   // Ej: 'https://forms.gle/...' (Lista de aviso / Pre-registro asistentes)
  }
};
