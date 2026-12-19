import { style } from '@vanilla-extract/css';
import { color, toRem } from 'folds';
import { darkTheme } from '../../../colors.css';
import { GLASS_SHADOW, GLASS_SHADOW_DARK, GlassEdge } from '../../styles/Glass.css';

// Tipografía y rosa de marca, los mismos de la entrada de Cinny (dtAuth.css.ts)
const SCRIPT = "'Lora', Georgia, serif";
const BRAND_PINK = '#D63E6B';

// Tarjeta de vidrio, como la barra de escribir, con un rosa apenas más intenso que el fondo
export const Banner = style([
  GlassEdge,
  {
    margin: `${toRem(4)} ${toRem(4)} 0`,
    padding: `${toRem(16)} ${toRem(20)} ${toRem(18)}`,
    borderRadius: toRem(24),
    textAlign: 'center',
    color: color.Surface.OnContainer,
    background:
      'linear-gradient(160deg, rgba(255, 255, 255, 0.75) 0%, rgba(252, 228, 237, 0.7) 100%)',
    boxShadow: `${GLASS_SHADOW}, 0 6px 20px rgba(214, 62, 107, 0.12)`,
    selectors: {
      [`${darkTheme} &`]: {
        background: `color-mix(in srgb, ${color.SurfaceVariant.Container} 70%, transparent)`,
        boxShadow: GLASS_SHADOW_DARK,
      },
    },
  },
]);

export const Title = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: toRem(10),
  margin: 0,
  fontFamily: SCRIPT,
  fontStyle: 'italic',
  fontWeight: 500,
  fontSize: toRem(30),
  lineHeight: 1.15,
  color: BRAND_PINK,
  selectors: {
    [`${darkTheme} &`]: {
      color: color.Primary.Main,
    },
  },
});

export const Sparkle = style({
  fontStyle: 'normal',
  fontSize: toRem(16),
  opacity: 0.8,
});

export const Text = style({
  margin: `${toRem(8)} 0 0`,
  fontSize: toRem(15),
  lineHeight: 1.4,
  color: color.SurfaceVariant.OnContainer,
});

export const Brand = style({
  fontFamily: SCRIPT,
  fontStyle: 'italic',
  fontWeight: 500,
  fontSize: toRem(17),
  color: color.Surface.OnContainer,
  whiteSpace: 'nowrap',
});

export const Heart = style({
  color: BRAND_PINK,
  selectors: {
    [`${darkTheme} &`]: {
      color: color.Primary.Main,
    },
  },
});
