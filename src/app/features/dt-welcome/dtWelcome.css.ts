import { globalStyle, keyframes, style } from '@vanilla-extract/css';

// DT Dic-26 Req 1: bienvenida de la recién aprobada. Igual a la pantalla "¡Ya estás aprobada!"
// que tenía la web (apps/web/src/components/user/sections/approved-section.tsx, borrada en
// este req): los valores son los de sus clases Tailwind. En el celular ocupa toda la
// pantalla; en pantallas anchas, una tarjeta centrada sobre el chat.

const WIDE = 'screen and (min-width: 380px)';
const CARD = 'screen and (min-width: 640px)';
const SCRIPT = "'Lora', Georgia, serif";
const PINK = '#FDE2E7'; // mismo rosa que el fondo de aprobado-check.png, para que se funda

export const Overlay = style({
  position: 'fixed',
  inset: 0,
  zIndex: 10000,
  overflowY: 'auto',
  background: PINK,
  color: '#24142B',
  fontFamily: "'InterVariable', sans-serif",
  '@media': {
    [CARD]: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 24,
      background: 'rgba(36, 20, 43, 0.45)',
    },
  },
});

export const Card = style({
  margin: '0 auto',
  maxWidth: 448,
  minHeight: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: 'max(24px, env(safe-area-inset-top)) 16px max(64px, env(safe-area-inset-bottom))',
  textAlign: 'center',
  background: PINK,
  '@media': {
    [CARD]: {
      width: '100%',
      minHeight: 0,
      maxHeight: '100%',
      overflowY: 'auto',
      padding: '24px 24px 48px',
      borderRadius: 28,
      boxShadow: '0 24px 60px -20px rgba(36, 20, 43, 0.5)',
    },
  },
});

globalStyle(`${Overlay} *`, { boxSizing: 'border-box' });
globalStyle(`${Overlay} :where(p, h1, h2, h3)`, { margin: 0, padding: 0 });

/* ---------- Encabezado (AuthHeader de la web) ---------- */

export const Crown = style({ height: 56, width: 'auto' });

export const Agency = style({
  marginTop: 0,
  fontFamily: SCRIPT,
  fontSize: 24,
  lineHeight: '32px',
  fontWeight: 400,
  color: '#8B6B3E',
});

/* ---------- Saludo ---------- */

export const Hello = style({
  marginTop: 32,
  fontFamily: SCRIPT,
  fontSize: 36,
  lineHeight: '40px',
  fontWeight: 400,
  color: '#C2185B',
});

export const Badge = style({
  marginTop: 12,
  display: 'inline-flex',
  alignItems: 'center',
  gap: 8,
  borderRadius: 999,
  background: '#F8C6D2',
  padding: '6px 16px',
  fontSize: 14,
  fontWeight: 600,
  color: '#8B2346',
});

export const BadgeCheck = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: 20,
  height: 20,
  borderRadius: 999,
  background: '#C2185B',
  color: '#fff',
});

export const Picture = style({
  marginTop: 24,
  width: '100%',
  maxWidth: 320,
  height: 'auto',
});

export const Title = style({
  marginTop: 8,
  fontFamily: SCRIPT,
  fontSize: '2.1rem',
  lineHeight: 1.25,
  fontWeight: 400,
  color: '#C2185B',
  '@media': { [WIDE]: { fontSize: '2.5rem' } },
});

export const Text = style({
  marginTop: 12,
  maxWidth: 384,
  fontSize: 16,
  lineHeight: '24px',
  color: '#6B6478',
});

/* ---------- Botón Aceptar ---------- */

const tap = keyframes({
  '0%, 100%': { transform: 'translate(0, 0)' },
  '50%': { transform: 'translate(-3px, -3px)' },
});

const sparkle = keyframes({
  '0%, 100%': { opacity: 0.35, transform: 'scale(0.85)' },
  '50%': { opacity: 1, transform: 'scale(1)' },
});

export const Button = style({
  position: 'relative',
  marginTop: 32,
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  border: '1px solid rgba(194, 24, 91, 0.3)',
  borderRadius: 999,
  background: 'linear-gradient(to bottom, #EC6D96, #D23A6C)',
  padding: '14px 80px 14px 20px',
  color: '#fff',
  font: 'inherit',
  textAlign: 'center',
  cursor: 'pointer',
  boxShadow: '0 12px 24px -10px rgba(194, 24, 91, 0.6)',
  transition: 'filter 150ms, transform 150ms',
  WebkitTapHighlightColor: 'transparent',
  selectors: {
    '&:hover': { filter: 'brightness(1.05)' },
    '&:active': { transform: 'scale(0.99)' },
    '&:disabled': { cursor: 'default' },
  },
});

export const ButtonIcon = style({ width: 28, height: 28, flexShrink: 0 });

export const ButtonDivider = style({
  margin: '0 12px',
  height: 40,
  width: 1,
  flexShrink: 0,
  background: 'rgba(255, 255, 255, 0.4)',
  '@media': { [WIDE]: { margin: '0 16px' } },
});

export const ButtonLabel = style({ flex: 1 });

export const ButtonMain = style({
  display: 'block',
  fontSize: 20,
  lineHeight: '28px',
  fontWeight: 800,
  letterSpacing: '0.025em',
});

export const ButtonSub = style({
  display: 'block',
  whiteSpace: 'nowrap',
  fontSize: 11,
  color: 'rgba(255, 255, 255, 0.9)',
  '@media': { [WIDE]: { fontSize: 12 } },
});

export const Chevron = style({
  position: 'absolute',
  right: '3.75rem',
  width: 20,
  height: 20,
});

// Mano con destello sobre el borde derecho del botón
export const Hand = style({
  pointerEvents: 'none',
  position: 'absolute',
  bottom: -28,
  right: -8,
  width: 56,
  '@media': {
    '(prefers-reduced-motion: no-preference)': { animation: `${tap} 1.4s ease-in-out infinite` },
  },
});

export const HandImg = style({ display: 'block', width: '100%', height: 'auto' });

export const HandSparkle = style({
  position: 'absolute',
  left: -8,
  top: -12,
  width: 28,
  height: 28,
  color: '#fff',
  '@media': {
    '(prefers-reduced-motion: no-preference)': {
      animation: `${sparkle} 1.4s ease-in-out infinite`,
    },
  },
});
