import { createTheme, globalStyle } from '@vanilla-extract/css';
import { config, configClass, toRem } from 'folds';

export const onLightFontWeight = createTheme(config.fontWeight, {
  W100: '100',
  W200: '200',
  W300: '300',
  W400: '400',
  W500: '500',
  W600: '600',
  W700: '700',
  W800: '800',
  W900: '900',
});

export const onDarkFontWeight = createTheme(config.fontWeight, {
  W100: '100',
  W200: '200',
  W300: '300',
  W400: '400',
  W500: '500',
  W600: '600',
  W700: '700',
  W800: '800',
  W900: '900',
});

// DT (Dic-26): esquinas más redondeadas en todo el chat, con el criterio de la web (tarjetas a 16 px
// como los contadores del panel; campos y menús a 10 px). Pisa las medidas de folds (4, 8 y 12 px);
// body.<configClass> le gana a la clase sola de folds.
globalStyle(`body.${configClass}`, {
  vars: {
    [config.radii.R300]: toRem(10),
    [config.radii.R400]: toRem(16),
    [config.radii.R500]: toRem(20),
  },
});
