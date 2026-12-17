// Registro de fallos de lectura de Supabase en páginas públicas.
// En desarrollo sin credenciales (falta SUPABASE_SERVICE_ROLE_KEY / SUPABASE_URL)
// el fallo es el respaldo esperado (datos de ejemplo o valores por defecto), así
// que se avisa con console.warn: console.error lo cuenta el overlay de Next dev
// como "issue" (badge rojo). Cualquier otro error, y todo en producción, sigue
// registrándose con console.error. Solo se registra el mensaje, nunca claves.

const MISSING_ENV = /^Falta (SUPABASE_SERVICE_ROLE_KEY|SUPABASE_URL)/;
const DEV_NOTE = ' (desarrollo: se usan datos de ejemplo o valores por defecto)';

export function isExpectedDevMiss(env, message) {
  return env?.NODE_ENV === 'development' && MISSING_ENV.test(String(message ?? ''));
}

export function logReadFailure(scope, error, env = process.env, logger = console) {
  const message = typeof error?.message === 'string' ? error.message : 'error desconocido';
  const line = '[supabase] ' + scope + ': ' + message;
  if (isExpectedDevMiss(env, message)) logger.warn(line + DEV_NOTE);
  else logger.error(line);
}
