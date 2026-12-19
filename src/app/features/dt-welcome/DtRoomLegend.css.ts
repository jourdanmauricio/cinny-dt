import { style } from '@vanilla-extract/css';
import { color, toRem } from 'folds';
import { darkTheme } from '../../../colors.css';
import { GLASS_SHADOW, GLASS_SHADOW_DARK, GlassEdge } from '../../styles/Glass.css';

const BRAND_PINK = '#D63E6B';
// Centro del ícono de 56 px de la fila grande (padding izquierdo de NavItemContent + 28 px)
const AVATAR_CENTER = 36;
const LINE = 2;

export const Legend = style({
  position: 'relative',
  padding: `${toRem(2)} ${toRem(8)} ${toRem(10)} ${toRem(AVATAR_CENTER + 14)}`,
});

// Línea en "L" que baja del ícono de la sala y entra al globito
export const Connector = style({
  position: 'absolute',
  left: toRem(AVATAR_CENTER - LINE / 2),
  top: toRem(-6),
  width: toRem(16),
  height: toRem(34),
  borderLeft: `${LINE}px solid ${BRAND_PINK}`,
  borderBottom: `${LINE}px solid ${BRAND_PINK}`,
  borderBottomLeftRadius: toRem(12),
  opacity: 0.45,
  pointerEvents: 'none',
});

// Globito rosa (antes casi blanco): degradé de rosa suave a rosa de las tarjetas, canto de
// vidrio y una sombra rosada para que se despegue del fondo
export const Card = style([
  GlassEdge,
  {
    display: 'flex',
    alignItems: 'center',
    gap: toRem(10),
    padding: `${toRem(8)} ${toRem(12)} ${toRem(8)} ${toRem(8)}`,
    borderRadius: toRem(16),
    color: color.Surface.OnContainer,
    background: 'linear-gradient(160deg, #FDEAF1 0%, #F8D3E1 100%)',
    boxShadow: `${GLASS_SHADOW}, 0 4px 14px rgba(214, 62, 107, 0.14)`,
    selectors: {
      [`${darkTheme} &`]: {
        background: `color-mix(in srgb, ${color.Primary.Main} 16%, ${color.SurfaceVariant.Container})`,
        boxShadow: GLASS_SHADOW_DARK,
      },
    },
  },
]);

// Ícono en un cuadradito blanco con borde rosa, como en el mockup
export const IconChip = style({
  flexShrink: 0,
  display: 'grid',
  placeItems: 'center',
  width: toRem(30),
  height: toRem(30),
  borderRadius: toRem(9),
  color: BRAND_PINK,
  backgroundColor: 'rgba(255, 255, 255, 0.85)',
  boxShadow: `inset 0 0 0 1.5px rgba(214, 62, 107, 0.45)`,
  selectors: {
    [`${darkTheme} &`]: {
      color: color.Primary.Main,
      backgroundColor: 'rgba(255, 255, 255, 0.08)',
    },
  },
});

export const Text = style({
  margin: 0,
  fontSize: toRem(13),
  lineHeight: 1.35,
  color: color.SurfaceVariant.OnContainer,
});

export const Highlight = style({
  fontWeight: 600,
  color: BRAND_PINK,
  backgroundColor: 'rgba(255, 255, 255, 0.6)',
  borderRadius: toRem(6),
  padding: `0 ${toRem(4)}`,
  WebkitBoxDecorationBreak: 'clone',
  boxDecorationBreak: 'clone',
  selectors: {
    [`${darkTheme} &`]: {
      color: color.Primary.Main,
    },
  },
});
