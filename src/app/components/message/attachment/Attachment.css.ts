import { style } from '@vanilla-extract/css';
import { RecipeVariants, recipe } from '@vanilla-extract/recipes';
import { DefaultReset, color, config, toRem } from 'folds';
import { darkTheme } from '../../../../colors.css';

// DT (Req 3): tarjeta de vidrio con bordes más redondeados (maqueta "Botones vidrio DT")
export const Attachment = recipe({
  base: {
    background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.6), rgba(255, 240, 247, 0.45))',
    color: color.SurfaceVariant.OnContainer,
    border: '1px solid rgba(255, 255, 255, 0.85)',
    boxShadow: '0 6px 20px rgba(107, 61, 78, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
    borderRadius: toRem(18),
    overflow: 'hidden',
    maxWidth: '100%',
    width: toRem(400),
    selectors: {
      // En oscuro el blanco no va: se queda el fondo de la superficie con un canto tenue
      [`${darkTheme} &`]: {
        background: color.SurfaceVariant.Container,
        borderColor: 'rgba(255, 255, 255, 0.08)',
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.25)',
      },
    },
  },
  // "outlined" queda sin efecto: la tarjeta ya tiene su canto
  variants: {
    outlined: {
      true: {},
    },
  },
});

export type AttachmentVariants = RecipeVariants<typeof Attachment>;

export const AttachmentHeader = style({
  padding: config.space.S300,
});

export const AttachmentBox = style([
  DefaultReset,
  {
    maxWidth: '100%',
    maxHeight: toRem(600),
    width: toRem(400),
    overflow: 'hidden',
  },
]);

export const AttachmentContent = style({
  padding: config.space.S300,
  paddingTop: 0,
});
