import { globalStyle, keyframes, style, styleVariants } from '@vanilla-extract/css';

// DT (01/12/2026): pantallas de entrada de Cinny (selector de app y login) con el mismo diseño
// que la web de dt (Req 8): apps/web/src/components/auth/app-selector/AppSelectorPage.tsx,
// BrandHeader.tsx y AuthShell.tsx. Los valores son los mismos que las clases Tailwind de allá.

const WIDE = 'screen and (min-width: 400px)';
const SCRIPT = "'Lora', Georgia, serif";

// Borde de las tarjetas de vidrio: un reflejo (brillante arriba a la izquierda, se apaga en
// los costados y vuelve suave abajo a la derecha), como capa border-box del fondo.
export const GLASS_EDGE =
  'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.25) 30%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.15) 75%, rgba(255,255,255,0.7) 100%) border-box';

const glassCard = {
  border: '1.5px solid transparent',
} as const;

/* ---------- Página ---------- */

export const Page = style({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0 16px',
  background: 'linear-gradient(to bottom, #FAD6E4, #FBDDE9, #FCE6EF)',
  color: '#24142B',
  fontFamily: "'InterVariable', sans-serif",
});

export const SelectorColumn = style({
  width: '100%',
  maxWidth: 460,
  padding: '32px 0',
});

export const AuthColumn = style({
  width: '100%',
  maxWidth: 384,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 16,
  padding: '24px 0',
});

// Reset sin especificidad (:where), así no les gana a los márgenes de cada clase
globalStyle(`:where(${Page}) :where(p, h1, h2, h3, ul)`, { margin: 0, padding: 0 });
globalStyle(`${Page} *`, { boxSizing: 'border-box' });

// Safari iOS pinta la franja de la hora y la de la barra de direcciones con el background-color
// del body. Antes de iniciar sesión el body tiene el tema claro original de Cinny (blanco), así
// que en estas pantallas toma el rosa del medio del degradado de la página. Con el teléfono en
// modo oscuro también: estas pantallas son siempre claras (`html` le gana a body.darkTheme).
// En la app instalada, la franja de la hora sigue en el rosa de la marca, como en SafeArea.css.ts.
const PAGE_PINK = '#FBDDE9';
globalStyle(`html body:has(${Page})`, {
  background: `linear-gradient(#E8829F 0 env(safe-area-inset-top, 0px), ${PAGE_PINK} env(safe-area-inset-top, 0px))`,
  backgroundColor: PAGE_PINK,
});

/* ---------- Encabezado de marca ---------- */

export const Brand = style({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  textAlign: 'center',
});

export const CrownBox = style({ position: 'relative' });

export const Sparkle = style({
  position: 'absolute',
  transform: 'translate(-50%, -50%)',
  filter: 'drop-shadow(0 1px 2px rgba(180,120,40,0.35))',
});

export const CrownCrop = style({
  position: 'absolute',
  left: '50%',
  top: 0,
  transform: 'translateX(-50%)',
  overflow: 'hidden',
});

export const CrownImg = style({
  position: 'absolute',
  left: '50%',
  top: 0,
  width: 'auto',
  maxWidth: 'none',
  transform: 'translateX(-50%)',
  filter: 'drop-shadow(0 1px 2px rgba(0,0,0,0.05))',
});

export const BrandAgencia = styleVariants({
  xl: { fontFamily: SCRIPT, lineHeight: 1, color: '#D63E6B', fontSize: 34 },
  md: { fontFamily: SCRIPT, lineHeight: 1, color: '#D63E6B', fontSize: 25 },
});

export const BrandName = styleVariants({
  xl: {
    fontFamily: SCRIPT,
    fontStyle: 'italic',
    lineHeight: 1.25,
    color: '#D63E6B',
    fontSize: 42,
    fontWeight: 400,
  },
  md: {
    fontFamily: SCRIPT,
    fontStyle: 'italic',
    lineHeight: 1.25,
    color: '#D63E6B',
    fontSize: 31,
    fontWeight: 400,
  },
});

export const BrandApp = style({ marginTop: 4, fontSize: 12, color: '#8B4A6B' });

export const LinkButton = style({
  background: 'none',
  border: 'none',
  padding: 0,
  font: 'inherit',
  color: 'inherit',
  textDecoration: 'underline',
  cursor: 'pointer',
  selectors: { '&:hover': { color: '#24142B' } },
});

/* ---------- Selector ---------- */

export const PickTitle = style({
  marginTop: 12,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 12,
});

export const PickTitleText = style({
  fontFamily: SCRIPT,
  fontSize: 15,
  fontWeight: 600,
  letterSpacing: '0.18em',
  color: '#8E2A4E',
});

export const Community = style({
  ...glassCard,
  marginTop: 20,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  borderRadius: 30,
  padding: '10px 6px 10px 8px',
  boxShadow:
    '0 6px 20px rgba(236,76,132,0.25), inset 0 8px 16px rgba(255,255,255,0.28), inset 0 -6px 14px rgba(236,76,132,0.14)',
  '@media': { [WIDE]: { gap: 10, paddingLeft: 10, paddingRight: 8 } },
});

export const CommunityImg = style({
  width: 44,
  height: 44,
  flexShrink: 0,
  filter: 'brightness(1.06) saturate(0.8)',
  '@media': { [WIDE]: { width: 56, height: 56 } },
});

export const CommunityNumber = style({
  fontSize: 24,
  fontWeight: 800,
  lineHeight: 1,
  letterSpacing: '-0.025em',
  color: '#B0174D',
  '@media': { [WIDE]: { fontSize: 32 } },
});

export const CommunityLabel = style({
  marginTop: 4,
  fontSize: 11,
  fontWeight: 600,
  lineHeight: 1.375,
  color: '#24142B',
  '@media': { [WIDE]: { fontSize: 12 } },
});

export const CommunityRule = style({
  position: 'relative',
  height: 56,
  width: 1,
  flexShrink: 0,
  background: '#E0457F',
});

export const CommunityDot = style({
  position: 'absolute',
  left: '50%',
  top: '50%',
  width: 6,
  height: 6,
  borderRadius: '50%',
  transform: 'translate(-50%, -50%)',
  background: '#E0457F',
});

export const CommunityText = style({
  fontSize: 11,
  fontWeight: 500,
  lineHeight: 1.625,
  color: '#24142B',
  '@media': { [WIDE]: { fontSize: 12 } },
});

export const Divider = style({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
});

export const DividerLine = style({ height: 1, minWidth: 12, flex: 1, background: '#E9B8C9' });

export const DividerText = style({
  whiteSpace: 'nowrap',
  fontFamily: SCRIPT,
  fontSize: 13,
  color: '#2E1A2A',
  '@media': { [WIDE]: { fontSize: 15 } },
});

export const Warning = style({
  ...glassCard,
  marginTop: 16,
  display: 'flex',
  gap: 12,
  borderRadius: 26,
  padding: 16,
  boxShadow: '0 8px 22px rgba(214,62,107,0.12), inset 0 6px 14px rgba(255,255,255,0.35)',
  fontSize: 14,
  color: '#24142B',
});

export const WarningIcon = style({
  display: 'flex',
  width: 40,
  height: 40,
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  background: 'linear-gradient(to bottom, #FF7EAE, #E23B6E)',
  color: '#fff',
  boxShadow: '0 6px 12px rgba(226,59,110,0.3), inset 0 1px 0 rgba(255,255,255,0.5)',
});

export const Apps = style({
  marginTop: 16,
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: 12,
});

export const AppCard = style({
  ...glassCard,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 8,
  borderRadius: 28,
  padding: '14px 10px 16px',
  textAlign: 'center',
  cursor: 'pointer',
  font: 'inherit',
  boxShadow: '0 10px 26px rgba(150,70,130,0.14), inset 0 8px 16px rgba(255,255,255,0.3)',
  transition: 'transform 500ms cubic-bezier(.34,1.7,.5,1)',
  selectors: {
    '&:active': { transform: 'scale(1.03)', transitionDuration: '150ms' },
    '&:focus-visible': { outline: 'none', boxShadow: '0 0 0 2px var(--dt-ring)' },
  },
  '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } },
});

export const AppLogo = style({
  width: 92,
  height: 92,
  filter: 'drop-shadow(0 6px 10px rgba(150,70,130,0.18))',
});

export const AppTitle = style({ marginTop: 4, fontSize: 22, fontWeight: 700, lineHeight: 1.25 });

export const AppDescription = style({
  fontSize: 12,
  lineHeight: 1.3,
  color: '#120A18',
  '@media': { [WIDE]: { fontSize: 13.5 } },
});

export const AppButton = style({
  marginTop: 'auto',
  display: 'inline-flex',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 4,
  whiteSpace: 'nowrap',
  borderRadius: 9999,
  padding: '12px 8px',
  fontSize: 15,
  fontWeight: 500,
  color: '#fff',
  transition: 'filter 150ms',
  selectors: { [`${AppCard}:hover &`]: { filter: 'brightness(1.05)' } },
  '@media': { [WIDE]: { gap: 8, paddingTop: 14, paddingBottom: 14, fontSize: 17 } },
});

export const Help = style({
  ...glassCard,
  marginTop: 20,
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  borderRadius: 26,
  padding: '14px 10px 14px 12px',
  textDecoration: 'none',
  boxShadow: '0 8px 22px rgba(214,62,107,0.12), inset 0 6px 14px rgba(255,255,255,0.35)',
  transition: 'transform 150ms',
  selectors: { '&:active': { transform: 'scale(0.99)' } },
  '@media': { [WIDE]: { gap: 10, paddingLeft: 14 } },
});

export const HelpText = style({
  minWidth: 0,
  flex: 1,
  fontSize: 12,
  lineHeight: 1.375,
  '@media': { [WIDE]: { fontSize: 13 } },
});

export const Features = style({
  marginTop: 24,
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  textAlign: 'center',
  listStyle: 'none',
});

export const Feature = style({
  position: 'relative',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: 6,
  padding: '0 4px',
});

// Divisoria corta y centrada entre los íconos del pie
export const FeatureWithRule = style({
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      left: 0,
      top: '50%',
      height: '70%',
      width: 1,
      transform: 'translateY(-50%)',
      background: '#E58AB4',
    },
  },
});

export const FeatureLabel = style({
  fontSize: 13,
  lineHeight: 1.375,
  color: '#24142B',
  '@media': { [WIDE]: { fontSize: 14 } },
});

/* ---------- Preguntas frecuentes ---------- */

export const FaqBlock = style({
  ...glassCard,
  borderRadius: 28,
  padding: 16,
  boxShadow: '0 10px 26px rgba(150,70,130,0.12), inset 0 8px 16px rgba(255,255,255,0.3)',
});

export const FaqTitle = style({
  marginBottom: 12,
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  fontSize: 16,
  fontWeight: 700,
  color: '#24142B',
});

export const FaqItem = style({
  borderRadius: 16,
  border: '1px solid rgba(255,255,255,0.8)',
  background: 'rgba(255,255,255,0.55)',
  boxShadow: '0 4px 12px rgba(107,61,78,0.06), inset 0 1px 0 #fff',
});

export const FaqQuestion = style({
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  borderRadius: 16,
  padding: '12px 16px',
  textAlign: 'left',
  fontSize: 14,
  fontWeight: 600,
  color: '#24142B',
  background: 'none',
  border: 'none',
  font: 'inherit',
  cursor: 'pointer',
});

export const FaqChevron = style({
  display: 'flex',
  width: 28,
  height: 28,
  flexShrink: 0,
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: '50%',
  background: 'linear-gradient(to bottom, #FD80BC, #EE4E8E)',
  color: '#fff',
  boxShadow: '0 3px 8px rgba(238,78,142,0.3), inset 0 1px 0 rgba(255,255,255,0.5)',
});

export const FaqChevronIcon = style({ transition: 'transform 300ms' });
export const FaqChevronOpen = style({ transform: 'rotate(180deg)' });

// La respuesta se desliza con grid-template-rows 0fr → 1fr (anda en todos los navegadores)
export const FaqPanel = style({
  display: 'grid',
  gridTemplateRows: '0fr',
  transition: 'grid-template-rows 300ms ease-in-out',
  '@media': { '(prefers-reduced-motion: reduce)': { transition: 'none' } },
});
export const FaqPanelOpen = style({ gridTemplateRows: '1fr' });

export const FaqAnswer = style({
  whiteSpace: 'pre-wrap',
  overflowWrap: 'break-word',
  padding: '0 16px 16px',
  fontSize: 14,
  lineHeight: 1.625,
  color: '#4A3048',
});

globalStyle(`${FaqAnswer} a`, {
  wordBreak: 'break-all',
  color: '#E8829F',
  textDecoration: 'underline',
});

/* ---------- Login ---------- */

export const AuthBody = style({ position: 'relative', width: '100%', padding: '20px 0 24px' });

export const AuthTitle = style({
  marginBottom: 20,
  textAlign: 'center',
  fontSize: 24,
  fontWeight: 700,
  color: '#24142B',
});

export const Form = style({ display: 'flex', flexDirection: 'column', gap: 16 });

export const FieldBox = style({
  borderRadius: 16,
  border: '1px solid #F3C6D6',
  background: 'rgba(255,255,255,0.8)',
  padding: '6px 12px 8px',
  transition: 'box-shadow 150ms',
  selectors: {
    '&:focus-within': { borderColor: '#E8829F', boxShadow: '0 0 0 2px #F8C7DA' },
  },
});

export const FieldBoxError = style({ borderColor: '#E8829F' });

export const FieldLabel = style({
  display: 'block',
  fontSize: 12,
  fontWeight: 600,
  color: '#6B1F45',
});

export const FieldInput = style({
  width: '100%',
  height: 28,
  padding: 0,
  border: 'none',
  outline: 'none',
  background: 'transparent',
  fontFamily: 'inherit',
  fontSize: 16,
  color: '#24142B',
  selectors: { '&::placeholder': { color: '#D9A3B8' } },
});

// Contraseña: el nombre y el campo a la izquierda, el ojo a la altura del campo
export const PasswordRow = style({ display: 'flex', alignItems: 'flex-end', gap: 8 });

export const EyeButton = style({
  height: 28,
  alignItems: 'center',
  display: 'flex',
  padding: 0,
  background: 'none',
  border: 'none',
  color: '#6B1F45',
  cursor: 'pointer',
  selectors: { '&:hover': { color: '#8E1F4A' } },
});

export const FieldFoot = style({
  marginTop: 4,
  display: 'flex',
  alignItems: 'flex-start',
  justifyContent: 'space-between',
  gap: 8,
  padding: '0 4px',
  fontSize: 12,
});

export const FieldError = style({ color: '#EF4444' });

export const AuthLink = style({
  fontWeight: 600,
  color: '#C7387F',
  textDecoration: 'none',
  textUnderlineOffset: 2,
  selectors: { '&:hover': { textDecoration: 'underline', color: '#C7387F' } },
});

export const ServerError = style({
  borderRadius: 12,
  border: '1px solid rgba(239,68,68,0.5)',
  background: '#fff',
  padding: '12px 16px',
  fontSize: 14,
  color: '#EF4444',
});

// Botones en píldora, como los de la web: al tocar crecen apenas y vuelven con un rebote
const pill = {
  display: 'inline-flex',
  width: '100%',
  height: 48,
  alignItems: 'center',
  justifyContent: 'center',
  gap: 8,
  whiteSpace: 'nowrap',
  borderRadius: 9999,
  fontFamily: 'inherit',
  fontSize: 16,
  cursor: 'pointer',
  transition: 'transform 500ms cubic-bezier(.34,1.7,.5,1), filter 500ms, background 500ms',
} as const;

export const PrimaryButton = style({
  ...pill,
  border: 'none',
  fontWeight: 600,
  color: '#fff',
  background: 'linear-gradient(to bottom, #F959A1, #F13983)',
  boxShadow:
    '0 8px 18px rgba(241,57,131,0.32), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -3px 6px rgba(160,20,60,0.22)',
  selectors: {
    '&:active:not(:disabled)': {
      transform: 'scale(1.04)',
      filter: 'brightness(1.05)',
      transitionDuration: '150ms',
    },
    '&:disabled': {
      background: '#FAD4E4',
      color: '#9B5A78',
      boxShadow: 'none',
      cursor: 'not-allowed',
    },
  },
});

export const OutlineButton = style({
  ...pill,
  fontWeight: 600,
  color: '#6B1F45',
  border: '1px solid rgba(255,255,255,0.9)',
  background: 'linear-gradient(to bottom, rgba(255,255,255,0.85), #FFE6F3)',
  boxShadow: '0 4px 12px rgba(107,61,78,0.09), inset 0 1px 0 #fff',
  selectors: {
    '&:hover': { background: 'linear-gradient(to bottom, rgba(255,255,255,0.85), #FFDCEC)' },
    '&:active': {
      transform: 'scale(1.04)',
      filter: 'brightness(1.05)',
      transitionDuration: '150ms',
    },
  },
});

export const AuthDividerText = style({
  whiteSpace: 'nowrap',
  fontFamily: SCRIPT,
  fontSize: 14,
  color: '#4A3048',
});

export const SignupLine = style({
  paddingTop: 4,
  textAlign: 'center',
  fontSize: 14,
  color: '#4A3048',
});

const spin = keyframes({ to: { transform: 'rotate(360deg)' } });
export const Spinner = style({
  width: 18,
  height: 18,
  borderRadius: '50%',
  border: '2px solid rgba(255,255,255,0.5)',
  borderTopColor: '#fff',
  animation: `${spin} 0.8s linear infinite`,
});

/* ---------- Mientras conecta con el servidor del chat ---------- */

export const Status = style({ marginTop: 8, textAlign: 'center', fontSize: 14, color: '#4A3048' });
export const StatusError = style({ color: '#DC2626' });
