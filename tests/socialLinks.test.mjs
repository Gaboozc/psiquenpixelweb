import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  SOCIAL_NETWORKS,
  FOOTER_SOCIAL_IDS,
  SOCIAL_FALLBACK,
  resolveSocialLink,
  socialLinks,
} from '../src/lib/socialLinks.js';

test('las 5 redes en el orden original', () => {
  assert.deepEqual(SOCIAL_NETWORKS.map((n) => n.id), ['youtube', 'discord', 'spotify', 'instagram', 'twitch']);
});

test('footer: un solo marco con las 5 redes en el orden original', () => {
  assert.deepEqual(FOOTER_SOCIAL_IDS, ['youtube', 'discord', 'spotify', 'instagram', 'twitch']);
  assert.deepEqual(FOOTER_SOCIAL_IDS, SOCIAL_NETWORKS.map((n) => n.id));
});

test('cada red tiene etiqueta, aria-label en español y asset optimizado', () => {
  for (const n of SOCIAL_NETWORKS) {
    assert.ok(n.label.length > 0);
    assert.match(n.ariaLabel, /YouTube|Discord|Spotify|Instagram|Twitch/);
    assert.equal(n.icon, '/brand/social-' + n.id);
  }
});

test('URL https de Ajustes: enlace externo', () => {
  assert.deepEqual(resolveSocialLink('https://twitch.tv/psiquenpixel'), {
    href: 'https://twitch.tv/psiquenpixel',
    external: true,
  });
});

test('URL http de Ajustes: enlace externo', () => {
  assert.equal(resolveSocialLink('http://example.com').external, true);
});

test('espacios alrededor de la URL se recortan', () => {
  assert.equal(resolveSocialLink('  https://discord.gg/abc  ').href, 'https://discord.gg/abc');
});

test('sin URL: cae a /comunidad como ruta interna', () => {
  for (const empty of ['', '   ', undefined, null]) {
    assert.deepEqual(resolveSocialLink(empty), { href: SOCIAL_FALLBACK, external: false });
  }
  assert.equal(SOCIAL_FALLBACK, '/comunidad');
});

test('ruta interna configurada: no es externa', () => {
  assert.deepEqual(resolveSocialLink('/media'), { href: '/media', external: false });
});

test('esquemas peligrosos o raros caen al fallback', () => {
  for (const bad of ['javascript:alert(1)', 'data:text/html,x', '//evil.com', 'ftp://x', 42, {}]) {
    assert.deepEqual(resolveSocialLink(bad), { href: '/comunidad', external: false });
  }
});

test('socialLinks resuelve todas las redes desde settings.social', () => {
  const links = socialLinks({ youtube: 'https://youtube.com/@psiquenpixel', discord: '' });
  assert.equal(links.youtube.href, 'https://youtube.com/@psiquenpixel');
  assert.equal(links.youtube.external, true);
  assert.equal(links.discord.href, '/comunidad');
  assert.equal(links.twitch.href, '/comunidad');
  assert.equal(Object.keys(links).length, 5);
});

test('socialLinks sin settings no rompe', () => {
  const links = socialLinks(undefined);
  assert.ok(Object.values(links).every((l) => l.href === '/comunidad' && !l.external));
});
