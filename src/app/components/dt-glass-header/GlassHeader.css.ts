import { globalStyle, style } from '@vanilla-extract/css';
import { color, toRem } from 'folds';
import { darkTheme } from '../../../colors.css';
import { GlassEdge } from '../../styles/Glass.css';

// DT (Req 4): encabezado translúcido y sin línea. En la sala flota sobre el timeline (lo
// ubica Room.tsx) y el chat pasa desenfocado por detrás; en las demás pantallas con volver
// (búsqueda, notificaciones, etc.) se usa el mismo color, para que se vean iguales.
const HEADER_BLUR = 'blur(16px) saturate(150%)';
export const GlassHeaderSurface = style({
  color: color.Surface.OnContainer,
  backgroundColor: 'rgba(251, 234, 239, 0.85)',
  backdropFilter: HEADER_BLUR,
  WebkitBackdropFilter: HEADER_BLUR,
  selectors: {
    [`${darkTheme} &`]: {
      backgroundColor: `color-mix(in srgb, ${color.Surface.Container} 85%, transparent)`,
    },
  },
});

// Vidrio del encabezado: casi sin relleno, para que se mezcle con el rosa; la forma la da el canto
const HEADER_GLASS_SHADOW = [
  '0 0 0 0.75px rgba(61, 31, 40, 0.22)',
  'inset 0 0 6px rgba(255, 255, 255, 0.22)',
  'inset 0 -2px 5px rgba(61, 31, 40, 0.05)',
].join(', ');
const HEADER_GLASS_SHADOW_DARK = [
  '0 0 0 0.75px rgba(255, 255, 255, 0.14)',
  'inset 0 0 6px rgba(255, 255, 255, 0.05)',
  'inset 0 -2px 5px rgba(0, 0, 0, 0.18)',
].join(', ');
const HEADER_GLASS_FILL = 'rgba(255, 255, 255, 0.08)';

// Al tocar: crece un 22 %, pasa a blanco al 25 % y conserva el canto, con un halo
const PRESSED_SHADOW = [
  '0 0 0 0.75px rgba(61, 31, 40, 0.32)',
  'inset 0 0 8px rgba(255, 255, 255, 0.3)',
  'inset 0 -3px 6px rgba(61, 31, 40, 0.09)',
  '0 4px 18px rgba(255, 255, 255, 0.3)',
  '0 3px 10px rgba(107, 61, 78, 0.14)',
].join(', ');

// Cápsula con Buscar, Fijados y Más opciones
export const HeaderCapsule = style([
  GlassEdge,
  {
    display: 'flex',
    alignItems: 'center',
    gap: toRem(2),
    padding: `${toRem(2)} ${toRem(4)}`,
    borderRadius: '999px',
    backgroundColor: HEADER_GLASS_FILL,
    boxShadow: HEADER_GLASS_SHADOW,
    selectors: {
      [`${darkTheme} &`]: {
        boxShadow: HEADER_GLASS_SHADOW_DARK,
      },
    },
  },
]);

// Botón redondo del encabezado (los de la cápsula y el de volver). El brillo del canto
// (::before de GlassEdge) solo aparece al tocar; en el de volver está siempre.
export const HeaderGlassButton = style([
  GlassEdge,
  {
    selectors: {
      '&&': {
        width: toRem(40),
        height: toRem(40),
        padding: 0,
        borderRadius: '50%',
        backgroundColor: 'transparent',
        outlineOffset: 0,
        transition:
          'transform .5s cubic-bezier(.34,1.7,.5,1), background-color .35s ease, box-shadow .35s ease',
        WebkitTapHighlightColor: 'transparent',
      },
      // Menú abierto (Fijados, Más opciones)
      '&&[aria-pressed=true]': {
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
      },
      '&&::before': {
        opacity: 0,
        transition: 'opacity .35s ease',
      },
      '&&[data-pressed]': {
        transform: 'scale(1.22)',
        backgroundColor: 'rgba(255, 255, 255, 0.25)',
        boxShadow: PRESSED_SHADOW,
        transitionDuration: '.16s',
        zIndex: 1,
      },
      '&&[data-pressed]::before': {
        opacity: 1,
        transitionDuration: '.16s',
      },
      [`${darkTheme} &&[data-pressed]`]: {
        backgroundColor: 'rgba(255, 255, 255, 0.12)',
        boxShadow: HEADER_GLASS_SHADOW_DARK,
      },
    },
    '@media': {
      // Con mouse: un leve aclarado al pasar por encima
      '(hover: hover)': {
        selectors: {
          '&&:hover': {
            backgroundColor: 'rgba(255, 255, 255, 0.18)',
          },
        },
      },
      '(prefers-reduced-motion: reduce)': {
        selectors: {
          '&&, &&::before': {
            transition: 'none',
          },
        },
      },
    },
  },
]);

// Volver: círculo de vidrio de 44 px, con el canto siempre visible
export const HeaderBackButton = style({
  selectors: {
    [`${HeaderGlassButton}&`]: {
      width: toRem(44),
      height: toRem(44),
      backgroundColor: HEADER_GLASS_FILL,
      boxShadow: HEADER_GLASS_SHADOW,
    },
    [`${HeaderGlassButton}&::before`]: {
      opacity: 1,
    },
    [`${darkTheme} ${HeaderGlassButton}&`]: {
      boxShadow: HEADER_GLASS_SHADOW_DARK,
    },
  },
});

// Número de mensajes fijados, sobre el borde del botón redondo
export const HeaderPinBadge = style({
  position: 'absolute',
  top: toRem(-2),
  right: toRem(-2),
  pointerEvents: 'none',
});

// DT (Req 14): pantallas con el título centrado (búsqueda, notificaciones, Archivados…). En
// tablet y computadora la cápsula de navegación flota en el centro de esta fila: el título
// pasa a la izquierda (se oculta el espaciador de la izquierda, que ahí está vacío).
export const GlassHeaderTitleStart = style({});
globalStyle(`${GlassHeaderTitleStart} > * > *:first-child`, {
  '@media': {
    'screen and (min-width: 751px)': {
      display: 'none',
    },
  },
});
