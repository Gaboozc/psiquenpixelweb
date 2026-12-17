import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateEmailInput, statusFromResponse, newsletterMessage } from '../src/lib/newsletterForm.js';

test('correo vacío', () => {
  assert.deepEqual(validateEmailInput('   '), { ok: false, error: 'escribe tu correo para suscribirte.' });
  assert.equal(validateEmailInput(undefined).ok, false);
});

test('correo sin @ (estado de error del mockup)', () => {
  assert.deepEqual(validateEmailInput('heroe.mazmorra.gg'), { ok: false, error: 'revisa el correo: falta el @.' });
});

test('correo con formato inválido o demasiado largo', () => {
  assert.equal(validateEmailInput('heroe@mazmorra').error, 'revisa el correo: el formato no es válido.');
  assert.equal(validateEmailInput(`${'a'.repeat(250)}@x.gg`).ok, false);
});

test('correo válido se normaliza', () => {
  assert.deepEqual(validateEmailInput(' Heroe@Mazmorra.GG '), { ok: true, email: 'heroe@mazmorra.gg' });
});

test('estado según la respuesta de la API', () => {
  assert.equal(statusFromResponse({ ok: true, status: 200 }), 'success');
  assert.equal(statusFromResponse({ ok: false, status: 400 }), 'error');
  assert.equal(statusFromResponse({ ok: false, status: 500 }), 'error');
  assert.equal(statusFromResponse(null), 'error');
});

test('mensajes con texto (no solo color)', () => {
  assert.equal(newsletterMessage('success'), 'te avisaremos con el próximo análisis.');
  assert.equal(newsletterMessage('success', 'Ya estás suscrito'), 'Ya estás suscrito.');
  assert.equal(newsletterMessage('error'), 'no pudimos suscribirte. Inténtalo de nuevo.');
  assert.equal(newsletterMessage('idle'), '');
});
