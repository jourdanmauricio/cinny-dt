import { style } from '@vanilla-extract/css';
import { toRem } from 'folds';
import { Editor } from '../../components/editor/Editor.css';
import { darkTheme } from '../../../colors.css';
import {
  GLASS_BAR_BLUR,
  GLASS_BAR_FILL,
  GLASS_BAR_FILL_DARK,
  GLASS_SHADOW,
  GLASS_SHADOW_DARK,
  GlassEdge,
} from '../../styles/Glass.css';

// DT (Req 5): barra de escribir flotante con el vidrio compartido; los mensajes pasan por
// detrás apenas desenfocados
export const RoomInputGlass = style([
  GlassEdge,
  {
    selectors: {
      [`${Editor}&`]: {
        // Píldora: con una línea la barra mide ~48px (extremos completamente redondos)
        borderRadius: toRem(24),
        backgroundColor: GLASS_BAR_FILL,
        backdropFilter: GLASS_BAR_BLUR,
        WebkitBackdropFilter: GLASS_BAR_BLUR,
        boxShadow: GLASS_SHADOW,
      },
      [`${darkTheme} ${Editor}&`]: {
        backgroundColor: GLASS_BAR_FILL_DARK,
        boxShadow: GLASS_SHADOW_DARK,
      },
    },
  },
]);
