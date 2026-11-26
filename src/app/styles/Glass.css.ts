import { style } from '@vanilla-extract/css';
import { color } from 'folds';
import { darkTheme } from '../../colors.css';

// DT: vidrio compartido (maqueta "Botones vidrio DT"). Lo usan la barra de escribir (Req 5),
// los adjuntos (Req 3), el encabezado (Req 4) y las barras de navegación (Req 13 y 14).
// El relieve está en el canto: línea oscura finita por fuera, sombras suaves por dentro y un
// brillo en diagonal (::before de GlassEdge). El relleno y el desenfoque los pone cada componente.

export const GLASS_SHADOW = [
  '0 0 0 0.75px rgba(61, 31, 40, 0.28)',
  'inset 0 0 8px rgba(255, 255, 255, 0.45)',
  'inset 0 -3px 6px rgba(61, 31, 40, 0.07)',
  '0 2px 8px rgba(107, 61, 78, 0.10)',
].join(', ');

// En oscuro: canto claro y sombra exterior más marcada (la maqueta es solo de tema claro)
export const GLASS_SHADOW_DARK = [
  '0 0 0 0.75px rgba(255, 255, 255, 0.14)',
  'inset 0 0 8px rgba(255, 255, 255, 0.06)',
  'inset 0 -3px 6px rgba(0, 0, 0, 0.20)',
  '0 2px 10px rgba(0, 0, 0, 0.35)',
].join(', ');

// Barra de escribir y barras de navegación: poco relleno, para que se adivine lo de atrás
export const GLASS_BAR_FILL = 'rgba(255, 248, 251, 0.32)';
export const GLASS_BAR_FILL_DARK = `color-mix(in srgb, ${color.SurfaceVariant.Container} 45%, transparent)`;
export const GLASS_BAR_BLUR = 'blur(8px) saturate(180%)';

const EDGE_MASK = 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)';

// Brillo en diagonal del canto (arriba a la izquierda y abajo a la derecha). Sigue la forma del
// elemento (border-radius: inherit), también cuando crece a varias líneas.
export const GlassEdge = style({
  position: 'relative',
  selectors: {
    '&::before': {
      content: '""',
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
      padding: '1.5px',
      pointerEvents: 'none',
      background:
        'linear-gradient(135deg, rgba(255,255,255,1) 0%, rgba(255,255,255,.25) 35%, rgba(255,255,255,.1) 55%, rgba(255,255,255,.9) 100%)',
      WebkitMask: EDGE_MASK,
      WebkitMaskComposite: 'xor',
      mask: EDGE_MASK,
      maskComposite: 'exclude',
    },
    [`${darkTheme} &::before`]: {
      background:
        'linear-gradient(135deg, rgba(255,255,255,.28) 0%, rgba(255,255,255,.05) 35%, rgba(255,255,255,0) 55%, rgba(255,255,255,.2) 100%)',
    },
  },
});
