import { createVar } from '@vanilla-extract/css';
import { RecipeVariants, recipe } from '@vanilla-extract/recipes';
import { config } from 'folds';

const outlinedWidth = createVar('0');
const radii = createVar(config.radii.R400);
export const SequenceCard = recipe({
  base: {
    vars: {
      [outlinedWidth]: '0',
    },
    borderStyle: 'solid',
    borderWidth: outlinedWidth,

    // DT (Dic-26): cada fila con sus cuatro esquinas redondeadas. Cinny redondeaba solo arriba de
    // la primera y abajo de la última; con esquinas de 16 px las del medio quedaban rectas.
    borderRadius: radii,

    selectors: {
      'button&': {
        cursor: 'pointer',
      },
    },
  },
  variants: {
    radii: {
      '0': {
        vars: {
          [radii]: config.radii.R0,
        },
      },
      '300': {
        vars: {
          [radii]: config.radii.R300,
        },
      },
      '400': {
        vars: {
          [radii]: config.radii.R400,
        },
      },
      '500': {
        vars: {
          [radii]: config.radii.R500,
        },
      },
    },
    outlined: {
      true: {
        vars: {
          [outlinedWidth]: config.borderWidth.B300,
        },
      },
    },
    mergeBorder: {
      true: {
        borderBottomWidth: 0,
        selectors: {
          '&:last-child, &:not(:has(+&))': {
            borderBottomWidth: outlinedWidth,
          },
        },
      },
    },
  },
  defaultVariants: {
    radii: '400',
  },
});
export type SequenceCardVariants = RecipeVariants<typeof SequenceCard>;
