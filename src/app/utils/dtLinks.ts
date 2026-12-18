// Las chicas no pueden mandar links (Dic-26). Solo links: los emails, @usuarios y teléfonos
// pasan. Misma lógica en tres lugares, que tienen que quedar iguales:
//   dulce-terciopelo: apps/api/src/support/links.ts y apps/web/src/lib/links.ts
//   cinny-dt:         src/app/utils/dtLinks.ts
// (dt-api no puede importar @repo/shared y Cinny es otro repo.)
//
// Cuenta como link:
// - http://, https:// o www.
// - un dominio con una terminación que casi no aparece al escribir en castellano
//   (instagram.com, bit.ly, onlyfans.com, algo.com.ar)
// - cualquier dominio seguido de una ruta (wa.me/549…, t.me/ana, linktr.ee/ana)
// Terminaciones como .me, .es, .co o .ve no van solas en la lista: "Hola.me llamo" o
// "Bueno.es que" (sin espacio después del punto) no son links.

const SAFE_TLDS =
  'com|net|org|info|biz|io|ly|gl|gg|xyz|app|link|site|online|store|shop|live|club|top|tv|bio|' +
  'page|vip|fans|chat|social|digital|lat|ar|mx|cl|pe|uy|bo|ec|py|br|ru|us|uk|ee';
// Después de la terminación: fin, espacio, puntuación o ruta. Una letra (con tilde o no)
// significa que la palabra sigue: "Gracias.Comí" no es un link.
const END = `(?=$|[\\s/?#:)\\]}>,!.;'"¡¿])`;
const START = '(?:^|[^a-z0-9.@-])';
const NAME = '[a-z0-9-]+(?:\\.[a-z0-9-]+)*';

const SCHEME = /(?:https?|ftp):\/\/|(?:^|[^a-z0-9])www\.[a-z0-9-]/i;
const DOMAIN = new RegExp(`${START}${NAME}\\.(?:${SAFE_TLDS})${END}`, 'i');
const DOMAIN_WITH_PATH = new RegExp(`${START}${NAME}\\.[a-z]{2,}\\/\\S`, 'i');
// Un email no es un link. Va antes de buscar dominios, para que gmail.com no cuente.
const EMAIL = /[a-z0-9._%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi;

export const LINKS_NOT_ALLOWED = 'No se pueden enviar links en el chat.';

export function hasLink(text: string): boolean {
  if (SCHEME.test(text)) return true;
  const withoutEmails = text.replace(EMAIL, ' ');
  return DOMAIN.test(withoutEmails) || DOMAIN_WITH_PATH.test(withoutEmails);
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
