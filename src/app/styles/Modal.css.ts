import { style } from '@vanilla-extract/css';

export const ModalWide = style({
  minWidth: '85vw',
  // DT (Req 6): sin pasarse del alto disponible (en iPhone, sin la zona de la hora)
  minHeight: 'min(90vh, 100%)',
});
