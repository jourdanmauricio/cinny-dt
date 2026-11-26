import { RefObject, useEffect } from 'react';
import { NAV_CAPSULE_ATTR } from './NavBar.css';

const GAP_PX = 12;

/**
 * DT (Req 14): la cápsula de navegación flota en la fila de los encabezados. Limita el ancho
 * del elemento para que termine antes de la cápsula (con un margen); si el elemento no
 * llega a la cápsula o no hay cápsula (celular), no lo limita.
 */
export function useAvoidNavCapsule(ref: RefObject<HTMLElement>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const update = () => {
      const capsule = document.querySelector(`[${NAV_CAPSULE_ATTR}]`);
      el.style.maxWidth = '';
      if (!capsule) return;
      const { left: elLeft } = el.getBoundingClientRect();
      const { left: capsuleLeft, right: capsuleRight } = capsule.getBoundingClientRect();
      // Solo si el elemento empieza antes de la cápsula (está a su izquierda)
      if (elLeft >= capsuleRight) return;
      el.style.maxWidth = `${Math.max(0, capsuleLeft - elLeft - GAP_PX)}px`;
    };

    update();
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    if (el.parentElement) observer.observe(el.parentElement);
    return () => observer.disconnect();
  }, [ref]);
}
