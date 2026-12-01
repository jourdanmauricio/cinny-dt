import React, { useId } from 'react';
import * as css from './dtAuth.css';
import { APP_LABEL, type AppOrigin } from './dtAuthData';

// Mismo encabezado que la web (BrandHeader "xl" del selector y "md" de login): corona entre
// estrellas en arco, "Agencia" y "Dulce Terciopelo" en Lora rosa. Con `appOrigin`, debajo la
// app elegida y "Cambiar".

export function SparkleIcon({ style }: { style?: React.CSSProperties }) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" className={css.Sparkle} style={style} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#F9DE95" />
          <stop offset="1" stopColor="#D49A35" />
        </linearGradient>
      </defs>
      <path
        d="M12 0C12.7 7.2 16.8 11.3 24 12 16.8 12.7 12.7 16.8 12 24 11.3 16.8 7.2 12.7 0 12 7.2 11.3 11.3 7.2 12 0Z"
        fill={`url(#${id})`}
      />
    </svg>
  );
}

/** Corazón relleno rosa claro con brillo. */
export function GlossyHeartIcon({ size }: { size: number }) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} style={{ flexShrink: 0 }} aria-hidden>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB3CF" />
          <stop offset="1" stopColor="#EE5F93" />
        </linearGradient>
      </defs>
      <path
        d="M12 21.2S2.8 15.6 2.8 9.2C2.8 6 5.3 3.6 8.3 3.6c1.6 0 3 .8 3.7 2.1.7-1.3 2.1-2.1 3.7-2.1 3 0 5.5 2.4 5.5 5.6 0 6.4-9.2 12-9.2 12Z"
        fill={`url(#${id})`}
      />
      <ellipse
        cx="7.6"
        cy="7.8"
        rx="2.3"
        ry="1.3"
        fill="#fff"
        opacity="0.7"
        transform="rotate(-35 7.6 7.8)"
      />
    </svg>
  );
}

// Estrellas alrededor de la corona: [desplazamiento horizontal desde el centro, alto, tamaño]
const CROWN_SPARKLES: [number, number, number][] = [
  [-54, 30, 12],
  [54, 30, 12],
  [-86, 50, 20],
  [86, 50, 20],
  [-110, 72, 11],
  [110, 72, 11],
];

export function BrandHeader({
  size,
  appOrigin,
  onChangeApp,
}: {
  size: 'xl' | 'md';
  appOrigin?: AppOrigin;
  onChangeApp?: () => void;
}) {
  // md: todo al 72 %
  const k = size === 'md' ? 0.72 : 1;
  const crown = Math.round(72 * k);
  return (
    <header className={css.Brand}>
      <div
        className={css.CrownBox}
        style={{ height: Math.round(76 * k), width: Math.round(240 * k) }}
      >
        {CROWN_SPARKLES.map(([x0, y0, s0]) => {
          const [x, y, s] = [x0 * k, y0 * k, s0 * k];
          return (
            <SparkleIcon
              key={`${x0}-${y0}`}
              style={{ left: `calc(50% + ${x}px)`, top: y, width: s, height: s }}
            />
          );
        })}
        {/* De corona-dt.png se muestra solo el centro (corona y corazón), sin sus destellos */}
        <div className={css.CrownCrop} style={{ height: crown, width: crown }}>
          <img src="/corona-dt.png" alt="" className={css.CrownImg} style={{ height: crown }} />
        </div>
      </div>
      <p className={css.BrandAgencia[size]}>Agencia</p>
      <h1 className={css.BrandName[size]}>Dulce Terciopelo</h1>
      {appOrigin && (
        <p className={css.BrandApp}>
          {APP_LABEL[appOrigin]} ·{' '}
          <button type="button" className={css.LinkButton} onClick={onChangeApp}>
            Cambiar
          </button>
        </p>
      )}
    </header>
  );
}
