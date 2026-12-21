import { RecipeVariants, recipe } from '@vanilla-extract/recipes';
import { color, toRem } from 'folds';

// DT (Req 3): botones de la maqueta "Botones vidrio DT". Píldora con texto bordó; al tocar
// crece un 5 % y se ilumina, y al soltar vuelve con un rebote.
export const DT_WINE = '#6B1F45';

const PRESSED = '&[data-pressed]';

export const DtButton = recipe({
  base: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: toRem(8),
    minWidth: 0,
    margin: 0,
    borderRadius: '999px',
    borderWidth: '1px',
    borderStyle: 'solid',
    color: DT_WINE,
    fontFamily: 'inherit',
    fontWeight: 600,
    lineHeight: 1,
    cursor: 'pointer',
    userSelect: 'none',
    WebkitTapHighlightColor: 'transparent',
    transition: 'transform .5s cubic-bezier(.34,1.7,.5,1), filter .35s ease',
    selectors: {
      [PRESSED]: {
        transform: 'scale(1.05)',
        filter: 'brightness(1.08) saturate(1.1)',
        transitionDuration: '.16s',
      },
      '&:disabled': {
        cursor: 'default',
        opacity: 0.75,
      },
      '&:focus-visible': {
        outline: `2px solid ${DT_WINE}`,
        outlineOffset: '2px',
      },
    },
    '@media': {
      '(prefers-reduced-motion: reduce)': {
        transition: 'none',
      },
    },
  },
  variants: {
    variant: {
      // "Abrir PDF", "Activar": degradado rosa
      Primary: {
        background: 'linear-gradient(180deg, #F8B6D9, #F5A0C8)',
        borderColor: 'rgba(255, 255, 255, 0.7)',
        boxShadow: [
          '0 6px 16px rgba(245, 160, 200, 0.45)',
          'inset 0 1px 0 rgba(255, 255, 255, 0.75)',
          'inset 0 -2px 6px rgba(214, 90, 150, 0.18)',
        ].join(', '),
      },
      // "Descargar": vidrio blanco rosado
      Glass: {
        background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.85), #FFE6F3)',
        borderColor: 'rgba(255, 255, 255, 0.9)',
        boxShadow: '0 4px 12px rgba(107, 61, 78, 0.09), inset 0 1px 0 #fff',
      },
      // Acciones que no se deshacen (cerrar sesión, bloquear): el "destructive" de la web
      Danger: {
        background: 'linear-gradient(180deg, #F0727E, #DC3D52)',
        color: '#fff',
        borderColor: 'rgba(255, 255, 255, 0.6)',
        boxShadow: '0 6px 16px rgba(220, 61, 82, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.45)',
      },
      // Error al cargar: misma forma, con los colores de error para que se distinga
      Critical: {
        background: color.Critical.Container,
        color: color.Critical.OnContainer,
        borderColor: color.Critical.ContainerLine,
      },
    },
    size: {
      // Botones de la tarjeta del adjunto y del diálogo
      '400': { height: toRem(42), padding: `0 ${toRem(18)}`, fontSize: toRem(14) },
      // Aviso de notificaciones
      '300': { height: toRem(32), padding: `0 ${toRem(14)}`, fontSize: toRem(13) },
      // Redondo y solo con ícono (descarga de videos y audios)
      icon: { width: toRem(32), height: toRem(32), padding: 0, flexShrink: 0 },
    },
  },
  defaultVariants: {
    variant: 'Glass',
    size: '400',
  },
});

export type DtButtonVariants = RecipeVariants<typeof DtButton>;

export const DtButtonLabel = recipe({
  base: {
    minWidth: 0,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
});
