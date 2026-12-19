import React from 'react';

// DT Dic-26: ícono de Mensajes directos. La persona (Icons.User) se confundía con el perfil;
// la clienta pidió un globito de chat redondo con tres puntos. folds solo tiene uno cuadrado
// con rayitas (Icons.Message), así que se dibuja acá, con el mismo grosor que los demás.
// Seleccionado: globito relleno con los puntos calados.
const BUBBLE = 'M7.9 20A9 9 0 1 0 4 16.1L2 22Z';
const DOTS = [8, 12, 16];

const DOT_HOLES = DOTS.map((x) => `M${x - 1.1} 12a1.1 1.1 0 1 0 2.2 0a1.1 1.1 0 1 0 -2.2 0Z`).join(
  ' '
);

/** Se usa como `src` de folds `Icon` (IconSrc). */
export function DtChatIcon(filled?: boolean) {
  if (filled) {
    return (
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        fill="currentColor"
        d={`${BUBBLE} ${DOT_HOLES}`}
      />
    );
  }
  return (
    <>
      <path
        d={BUBBLE}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {DOTS.map((x) => (
        <circle key={x} cx={x} cy="12" r="1.1" fill="currentColor" />
      ))}
    </>
  );
}
