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

// Franja de la hora: el mismo rosa suave del fondo de la app (Dic-26; antes rosa fuerte #E8829F
// para que la hora en blanco se leyera). iOS 26 elige solo el color de la hora según el fondo
// (sale oscura). En iOS anteriores, con black-translucent, la hora sale blanca y sobre este
// rosa se lee poco.
// El color va como background-color: Safari iOS (navegador) pinta la franja de la hora y la de
// la barra de direcciones con el background-color de la página.
globalStyle('body', {
  backgroundColor: color.Background.Container,
});
globalStyle(`body${darkTheme}`, {
  background: color.Background.Container,
});

// iOS 26, app instalada: el sistema informa una altura igual a la pantalla menos la franja de
// la hora, y abajo quedaba un hueco de ese alto (la barra de navegación quedaba alta). Si pasa,
// fixIosStandaloneHeight pone la altura real de la pantalla en esta variable.
export const APP_HEIGHT_PROP = '--dt-app-height';
globalStyle('html, body, #root', {
  height: `var(${APP_HEIGHT_PROP}, 100%)`,
});
// Las ventanas de folds (Overlay: position absolute, en #portalContainer) se miden contra el body
// y no contra la altura que informa iOS.
globalStyle('body', {
  position: 'relative',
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
