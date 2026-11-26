import { style } from '@vanilla-extract/css';
import { DT_WINE } from '../dt-button/DtButton.css';

// DT (Req 3): etiqueta del tipo de archivo (PDF, MP4...) en rosa translúcido y texto bordó
export const FileBadge = style({
  selectors: {
    '&&': {
      backgroundColor: 'rgba(248, 182, 217, 0.45)',
      color: DT_WINE,
      boxShadow: 'none',
    },
  },
});
