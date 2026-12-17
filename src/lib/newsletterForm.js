// Validación y mensajes del formulario de newsletter (texto, no solo color).
// Puro: seguro en cliente. La API (/api/newsletter) vuelve a validar en servidor.

const MAX_EMAIL_LENGTH = 254;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MESSAGES = {
  success: 'te avisaremos con el próximo análisis.',
  error: 'no pudimos suscribirte. Inténtalo de nuevo.',
};

function emailError(email) {
  if (!email) return 'escribe tu correo para suscribirte.';
  if (!email.includes('@')) return 'revisa el correo: falta el @.';
  if (email.length > MAX_EMAIL_LENGTH || !EMAIL_PATTERN.test(email)) {
    return 'revisa el correo: el formato no es válido.';
  }
  return null;
}

export function validateEmailInput(value) {
  const email = String(value ?? '').trim().toLowerCase();
  const error = emailError(email);
  return error ? { ok: false, error } : { ok: true, email };
}

export function statusFromResponse(response) {
  return response?.ok ? 'success' : 'error';
}

// Mensaje final; "Ya estás suscrito" de la API sustituye al de éxito.
export function newsletterMessage(status, apiMessage) {
  if (status === 'success' && apiMessage) return `${apiMessage}.`;
  return MESSAGES[status] ?? '';
}
