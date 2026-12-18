import { globalStyle } from '@vanilla-extract/css';
import { color } from 'folds';
import { darkTheme } from '../../colors.css';

// DT (Req 6): iPhone con la app instalada. index.html tiene viewport-fit=cover y la barra de
// estado en black-translucent: iOS dibuja la página debajo de la hora y de la barrita de inicio.
// En vez de correr cada encabezado, la app entera queda dentro de la zona segura y las franjas
// de afuera toman el color del fondo del body. En Android y en la computadora los env() valen
// 0, así que ahí no cambia nada.
const TOP = 'env(safe-area-inset-top, 0px)';
const RIGHT = 'env(safe-area-inset-right, 0px)';
const BOTTOM = 'env(safe-area-inset-bottom, 0px)';
const LEFT = 'env(safe-area-inset-left, 0px)';

// Franja de la hora: rosa de la marca (el mismo theme-color que usa Android en su barra de
// estado), para que la hora en blanco se lea. El resto, el fondo de la app.
const STATUS_BAR_COLOR = '#E8829F';

// El color liso va debajo del degradado: Safari iOS (navegador) pinta la franja de la hora y
// la de la barra de direcciones con el background-color de la página, y el degradado no cuenta
// como color. Sin él quedaban blancas. En la app instalada el degradado lo sigue tapando.
globalStyle('body', {
  background: `linear-gradient(${STATUS_BAR_COLOR} 0 ${TOP}, ${color.Background.Container} ${TOP})`,
  backgroundColor: color.Background.Container,
});
globalStyle(`body${darkTheme}`, {
  background: color.Background.Container,
});

globalStyle('#root', {
  paddingTop: TOP,
  paddingRight: RIGHT,
  paddingBottom: BOTTOM,
  paddingLeft: LEFT,
});

// Ventanas a pantalla completa (visores de imagen, PDF y texto, ajustes, etc.): el centro de
// folds Overlay (OverlayCenter, clase de folds 2.6.2) también deja afuera las mismas zonas.
globalStyle('body ._1oc5jl83', {
  paddingTop: TOP,
  paddingRight: RIGHT,
  paddingBottom: BOTTOM,
  paddingLeft: LEFT,
});
