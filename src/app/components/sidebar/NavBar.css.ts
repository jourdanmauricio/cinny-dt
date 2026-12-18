import { globalStyle, style } from '@vanilla-extract/css';
import { color, toRem } from 'folds';
import { darkTheme } from '../../../colors.css';
import {
  GLASS_BAR_BLUR,
  GLASS_BAR_FILL,
  GLASS_BAR_FILL_DARK,
  GLASS_SHADOW,
  GLASS_SHADOW_DARK,
  GlassEdge,
} from '../../styles/Glass.css';
import { DT_WINE } from '../dt-button/DtButton.css';

// DT (Req 13): barra de navegación de vidrio (maqueta "Botones vidrio DT"). Mismo vidrio que
// la barra de escribir (Req 5).

// Espacio que dejan las listas al final cuando la barra flota sobre ellas
export const NAV_BAR_SPACE_PROP = '--dt-nav-bar-space';
export const NAV_BAR_SPACE = `var(${NAV_BAR_SPACE_PROP}, 0px)`;
export const NAV_BAR_HEIGHT = 62;
export const NAV_BAR_BOTTOM = 14;

export const NavBar = style([
  GlassEdge,
  {
    position: 'absolute',
    left: toRem(12),
    right: toRem(12),
    bottom: toRem(NAV_BAR_BOTTOM),
    zIndex: 10,
    height: toRem(NAV_BAR_HEIGHT),
    borderRadius: toRem(NAV_BAR_HEIGHT / 2),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
    padding: `0 ${toRem(6)}`,
    color: DT_WINE,
    backgroundColor: GLASS_BAR_FILL,
    backdropFilter: GLASS_BAR_BLUR,
    WebkitBackdropFilter: GLASS_BAR_BLUR,
    boxShadow: GLASS_SHADOW,
    selectors: {
      // En oscuro los íconos van claros: con 'inherit' tomaban un color oscuro y casi no se
      // veían sobre el vidrio oscuro
      [`${darkTheme} &`]: {
        color: color.Surface.OnContainer,
        backgroundColor: GLASS_BAR_FILL_DARK,
        boxShadow: GLASS_SHADOW_DARK,
      },
    },
  },
]);

// DT (Req 14): en tablet y computadora, la misma barra como cápsula que flota arriba y
// centrada, en la fila de los encabezados (que miden 54 px), sin franja propia
export const NAV_CAPSULE_ATTR = 'data-dt-nav-capsule';

export const NavBarTop = style({
  selectors: {
    [`${NavBar}&`]: {
      position: 'absolute',
      top: toRem(4),
      left: '50%',
      right: 'auto',
      bottom: 'auto',
      transform: 'translateX(-50%)',
      zIndex: 20,
      height: toRem(46),
      borderRadius: toRem(23),
      gap: toRem(4),
      padding: `0 ${toRem(4)}`,
      justifyContent: 'center',
      boxShadow: `${GLASS_SHADOW}, 0 6px 18px rgba(107, 61, 78, 0.10)`,
    },
    [`${darkTheme} ${NavBar}&`]: {
      boxShadow: GLASS_SHADOW_DARK,
    },
  },
});

// Pestaña: círculo de 46 px. La activa lleva un círculo de vidrio más claro detrás del ícono;
// al tocar crece un 18 % y vuelve con rebote.
export const NavBarItem = style({
  selectors: {
    '&&': {
      width: toRem(46),
      height: toRem(46),
      minWidth: 0,
      borderRadius: '50%',
      flexShrink: 0,
      transform: 'none',
      transition: 'transform .5s cubic-bezier(.34,1.7,.5,1), background-color .35s ease',
    },
    '&&::before': {
      display: 'none',
    },
    '&&[data-active=true]': {
      backgroundColor: 'rgba(255, 255, 255, 0.45)',
      boxShadow: '0 0 0 0.75px rgba(61, 31, 40, 0.18), inset 0 0 6px rgba(255, 255, 255, 0.5)',
    },
    '&&[data-pressed]': {
      transform: 'scale(1.18)',
      backgroundColor: 'rgba(255, 255, 255, 0.3)',
      transitionDuration: '.16s',
    },
    [`${darkTheme} &&[data-active=true]`]: {
      backgroundColor: 'rgba(255, 255, 255, 0.12)',
      boxShadow: '0 0 0 0.75px rgba(255, 255, 255, 0.14)',
    },
  },
  '@media': {
    '(prefers-reduced-motion: reduce)': {
      selectors: {
        '&&': {
          transition: 'none',
        },
      },
    },
  },
});

// Ícono de la pestaña: sin fondo ni borde, del color de la barra
export const NavBarIcon = style({
  selectors: {
    '&&': {
      width: toRem(46),
      height: toRem(46),
      backgroundColor: 'transparent',
      border: 'none',
      boxShadow: 'none',
      color: 'inherit',
      borderRadius: '50%',
      WebkitTapHighlightColor: 'transparent',
    },
  },
});

// Foto del perfil: círculo de 40 px con un aro blanco
export const NavBarPhoto = style({
  selectors: {
    '&&': {
      width: toRem(40),
      height: toRem(40),
      borderRadius: '50%',
      boxShadow: 'inset 0 0 0 2px rgba(255, 255, 255, 0.7)',
      WebkitTapHighlightColor: 'transparent',
    },
  },
});

// Contador de no leídos, arriba a la derecha del círculo
export const NavBarBadge = style({
  selectors: {
    '&&': {
      top: toRem(2),
      right: toRem(0),
      left: 'auto',
    },
  },
});

// Marca de "chat marcado como pendiente" (DMs, admins): abajo a la derecha, dentro del
// círculo de la pestaña, para no competir con el contador de arriba a la derecha
export const NavBarMarkedBadge = style({
  selectors: {
    '&&': {
      top: 'auto',
      left: 'auto',
      bottom: toRem(5),
      right: toRem(5),
    },
  },
});

// Contadores y marca en rosa fuerte con aro blanco, como la maqueta (en la barra lateral de
// la computadora quedan como siempre)
const BAR_BADGE_COLOR = '#E84A86';
globalStyle(`${NavBarBadge}${NavBarBadge} > *, ${NavBarMarkedBadge}${NavBarMarkedBadge} > *`, {
  backgroundColor: BAR_BADGE_COLOR,
  color: '#fff',
  boxShadow: '0 0 0 2px rgba(255, 255, 255, 0.8)',
});

// Cápsula de arriba: pestañas de 40 px y foto de 34 px (entra en la fila de 54 px)
globalStyle(`${NavBarTop} ${NavBarItem}${NavBarItem}, ${NavBarTop} ${NavBarIcon}${NavBarIcon}`, {
  width: toRem(40),
  height: toRem(40),
});
globalStyle(`${NavBarTop} ${NavBarPhoto}${NavBarPhoto}`, {
  width: toRem(34),
  height: toRem(34),
});
