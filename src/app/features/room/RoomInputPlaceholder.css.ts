import { style } from '@vanilla-extract/css';
import { color, toRem } from 'folds';
import { darkTheme } from '../../../colors.css';
import {
  GLASS_BAR_BLUR,
  GLASS_BAR_FILL,
  GLASS_BAR_FILL_DARK,
  GLASS_SHADOW,
  GLASS_SHADOW_DARK,
  GlassEdge,
} from '../../styles/Glass.css';

// DT (Req 5): el aviso de las salas donde no se puede escribir, con el mismo vidrio que la barra
export const RoomInputPlaceholder = style([
  GlassEdge,
  {
    minHeight: toRem(48),
    color: color.SurfaceVariant.OnContainer,
    borderRadius: toRem(24),
    backgroundColor: GLASS_BAR_FILL,
    backdropFilter: GLASS_BAR_BLUR,
    WebkitBackdropFilter: GLASS_BAR_BLUR,
    boxShadow: GLASS_SHADOW,
    selectors: {
      [`${darkTheme} &`]: {
        backgroundColor: GLASS_BAR_FILL_DARK,
        boxShadow: GLASS_SHADOW_DARK,
      },
    },
  },
]);
