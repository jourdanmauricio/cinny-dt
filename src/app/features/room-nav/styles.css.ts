import { globalStyle, style } from '@vanilla-extract/css';
import { config } from 'folds';

export const CategoryButton = style({
  flexGrow: 1,
});
export const CategoryButtonIcon = style({
  opacity: config.opacity.P400,
});

// DT (Dic-26): en las filas grandes del Inicio el ícono de la sala es una ilustración que
// llega hasta el borde (megáfono, libros…). Se muestra entera: sin recortar las esquinas ni
// los costados (folds la ajusta con cover y la redondea).
export const LargeAvatar = style({
  overflow: 'visible',
  borderRadius: 0,
});
globalStyle(`${LargeAvatar} > img`, {
  objectFit: 'contain',
  borderRadius: 0,
});
