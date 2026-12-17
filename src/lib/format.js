// Fechas "YYYY-MM-DD" se interpretan en UTC: se formatean en UTC para no
// mostrar el día anterior en zonas al oeste de Greenwich.
export function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Intl.DateTimeFormat('es-ES', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(dateStr));
  } catch {
    return dateStr;
  }
}
