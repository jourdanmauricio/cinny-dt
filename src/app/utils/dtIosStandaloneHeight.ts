import { APP_HEIGHT_PROP } from '../styles/SafeArea.css';

// DT (Dic-26): iOS 26 con la app instalada (pantalla de inicio) informa una altura igual a la
// pantalla menos la franja de la hora, aunque la app ocupa toda la pantalla (viewport-fit=cover).
// Cinny se dibujaba en esa altura y abajo quedaba un hueco. Solo en ese caso se usa la altura
// real de la pantalla. En el navegador, en Android y en iOS sin el error no hace nada.
export function fixIosStandaloneHeight() {
  const nav = navigator as Navigator & { standalone?: boolean };
  if (!nav.standalone) return;

  const root = document.documentElement;
  const apply = () => {
    const portrait = window.matchMedia('(orientation: portrait)').matches;
    const { width, height } = window.screen;
    const screenHeight = portrait ? Math.max(width, height) : Math.min(width, height);
    if (window.innerHeight < screenHeight) {
      root.style.setProperty(APP_HEIGHT_PROP, `${screenHeight}px`);
    } else {
      root.style.removeProperty(APP_HEIGHT_PROP);
    }
  };

  apply();
  window.addEventListener('resize', apply);
  window.addEventListener('orientationchange', apply);
}
