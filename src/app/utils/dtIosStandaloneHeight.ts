import { APP_HEIGHT_PROP } from '../styles/SafeArea.css';

// DT (Dic-26): iOS 26 con la app instalada (pantalla de inicio) dibuja la página en una altura
// igual a la pantalla menos la franja de la hora, aunque la app ocupa toda la pantalla
// (viewport-fit=cover). Abajo quedaba un hueco del alto de esa franja y la barra de navegación
// quedaba alta. En ese caso se usa la altura real de la pantalla.
// El primer arreglo miraba solo innerHeight, pero en iOS 26 innerHeight puede venir bien y la
// altura de la página (100% de html, que es la que ve clientHeight) no: por eso se miran las dos.
// En el navegador, en Android y en iOS sin el error no hace nada.
export function fixIosStandaloneHeight() {
  const nav = navigator as Navigator & { standalone?: boolean };
  if (!nav.standalone) return;

  const root = document.documentElement;
  const apply = () => {
    const portrait = window.matchMedia('(orientation: portrait)').matches;
    const { width, height } = window.screen;
    const screenWidth = portrait ? Math.min(width, height) : Math.max(width, height);
    const screenHeight = portrait ? Math.max(width, height) : Math.min(width, height);
    // iPad con la app en una parte de la pantalla: la ventana no es la pantalla, no se toca
    const fullWidth = window.innerWidth >= screenWidth - 1;
    const pageHeight = Math.min(window.innerHeight, root.clientHeight);
    if (fullWidth && pageHeight < screenHeight) {
      root.style.setProperty(APP_HEIGHT_PROP, `${screenHeight}px`);
    } else {
      root.style.removeProperty(APP_HEIGHT_PROP);
    }
  };

  apply();
  window.addEventListener('resize', apply);
  window.addEventListener('orientationchange', apply);
  // iOS a veces informa las medidas finales recién después de mostrar la app
  window.addEventListener('pageshow', apply);
  setTimeout(apply, 300);
}
