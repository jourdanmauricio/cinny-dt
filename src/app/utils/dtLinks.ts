// Las chicas no pueden mandar links (Dic-26). Solo links: los emails, @usuarios y teléfonos
// pasan. Misma lógica en tres lugares, que tienen que quedar iguales:
//   dulce-terciopelo: apps/api/src/support/links.ts y apps/web/src/lib/links.ts
//   cinny-dt:         src/app/utils/dtLinks.ts
// (dt-api no puede importar @repo/shared y Cinny es otro repo.) Los casos de prueba están en
// apps/api/src/support/links.spec.ts.
//
// Detecta linkifyjs, la librería con la que Cinny vuelve clickeables los links: conoce todas
// las terminaciones oficiales (.com, .co, .xyz…) y separa los emails. Lo que se bloquea es lo
// que el chat mostraría como link.
//
// Única excepción: hay terminaciones que son palabras del castellano, y "Hola.me llamo" o
// "Bueno.es que" (sin espacio después del punto) no son links. Pasan si no tienen http, ni
// www., ni una ruta: https://algo.me, www.algo.es o wa.me/549… se siguen bloqueando. También
// pasa si la palabra sigue después: en "Gracias.Comí", linkifyjs ve "Gracias.Com".
import { find } from 'linkifyjs';

const SPANISH_WORDS = new Set([
  'al',
  'de',
  'do',
  'el',
  'en',
  'es',
  'ha',
  'he',
  'la',
  'le',
  'lo',
  'ma',
  'me',
  'mi',
  'ni',
  'no',
  'pa',
  're',
  'se',
  'si',
  'su',
  'te',
  'tu',
  'un',
  'uy',
  'va',
  've',
  'vi',
  'ya',
  'yo',
]);
const SCHEME_OR_WWW = /^(?:[a-z][a-z0-9+.-]*:\/\/|www\.)/i;
const LETTER = /\p{L}/u;

export const LINKS_NOT_ALLOWED = 'No se pueden enviar links en el chat.';

export function hasLink(text: string): boolean {
  return find(text, 'url').some((link) => {
    if (LETTER.test(text.charAt(link.end))) return false;
    if (SCHEME_OR_WWW.test(link.value)) return true;
    const [host, ...rest] = link.value.split(/(?=[/?#:])/);
    if (rest.join('').length > 1) return true; // ruta, consulta o puerto: wa.me/549…
    const tld = host.slice(host.lastIndexOf('.') + 1).toLowerCase();
    return !SPANISH_WORDS.has(tld);
  });
}

// ---- Solo en Cinny ----
// Una mención va en el texto como el ID de Matrix (@ana:dulceterciopelo.com, #sala:…), que
// parece un dominio. Se sacan antes de buscar links, pero solo los de nuestro servidor: así
// "@x:bit.ly/abc" no sirve para colar uno.
export function hasLinkInMessage(text: string, serverName: string): boolean {
  const server = serverName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const ownIds = new RegExp(`[@#!][^\\s:]+:${server}(?![a-z0-9.-])`, 'gi');
  return hasLink(text.replace(ownIds, ' '));
}
