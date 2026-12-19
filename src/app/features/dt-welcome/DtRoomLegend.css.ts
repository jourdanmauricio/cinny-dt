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
  opacity: 0.55,
  pointerEvents: 'none',
});

export const Card = style([
  GlassEdge,
  {
    display: 'flex',
    alignItems: 'center',
    gap: toRem(10),
    padding: `${toRem(10)} ${toRem(14)} ${toRem(10)} ${toRem(10)}`,
    borderRadius: toRem(18),
    color: color.Surface.OnContainer,
    background: 'rgba(255, 255, 255, 0.6)',
    boxShadow: GLASS_SHADOW,
    selectors: {
      [`${darkTheme} &`]: {
        background: `color-mix(in srgb, ${color.SurfaceVariant.Container} 70%, transparent)`,
        boxShadow: GLASS_SHADOW_DARK,
      },
    },
  },
]);

export const IconChip = style({
  flexShrink: 0,
  display: 'grid',
  placeItems: 'center',
  width: toRem(34),
  height: toRem(34),
  borderRadius: toRem(10),
  color: BRAND_PINK,
  backgroundColor: color.Secondary.Container,
  selectors: {
    [`${darkTheme} &`]: {
      color: color.Primary.Main,
    },
  },
});

export const Text = style({
  margin: 0,
  fontSize: toRem(14),
  lineHeight: 1.4,
});

export const Highlight = style({
  fontWeight: 600,
  color: BRAND_PINK,
  backgroundColor: 'rgba(214, 62, 107, 0.1)',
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
