import React from 'react';
import { useAtomValue } from 'jotai';
import { dtWelcomeBannerAtom } from './welcomeBanner';
import * as css from './DtWelcomeBanner.css';

/** Cartel de bienvenida arriba de las salas del Inicio (solo en el primer acceso). */
export function DtWelcomeBanner() {
  const show = useAtomValue(dtWelcomeBannerAtom);
  if (!show) return null;

  return (
    <div className={css.Banner} role="status">
      <p className={css.Title}>
        <span className={css.Sparkle} aria-hidden>
          ✦
        </span>
        ¡Bienvenida!
        <span className={css.Sparkle} aria-hidden>
          ✦
        </span>
      </p>
      <p className={css.Text}>
        Gracias por unirte a la Agencia <span className={css.Brand}>Dulce Terciopelo</span>{' '}
        <span className={css.Heart}>♡</span>
      </p>
    </div>
  );
}
