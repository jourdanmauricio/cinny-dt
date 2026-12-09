import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { MatrixClient } from 'matrix-js-sdk';
import { useMatrixClient } from '../../hooks/useMatrixClient';
import { getHomeRoomPath } from '../../pages/pathUtils';
import { isDtAdminSession } from '../dt-archive/archivedDms';
import * as css from './dtWelcome.css';

// DT Dic-26 Req 1: bienvenida de la recién aprobada, en su primer acceso. Reemplaza a la
// pantalla "¡Ya estás aprobada!" de la web, cuyo botón las usuarias no tocaban. Tapa el chat
// hasta que toca "Aceptar" (no se cierra de otra forma); dt-api lo registra y la lleva a la
// sala Material de su app. A las admins y a las aprobadas antes de este req, nunca.

const API_URL = import.meta.env.VITE_DT_API_URL;

type Welcome = { show: false } | { show: true; name: string; materialRoomId: string | null };

async function dtFetch(mx: MatrixClient, path: string, method = 'GET') {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: { Authorization: `Bearer ${mx.getAccessToken() ?? ''}` },
  });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width={14}
      height={14}
      fill="none"
      stroke="currentColor"
      strokeWidth={3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className={css.ButtonIcon}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className={css.Chevron}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

/** Montado una vez en el cliente: pregunta a dt-api si corresponde mostrarla. */
export function DtWelcomeFeature() {
  const mx = useMatrixClient();
  const navigate = useNavigate();
  const [welcome, setWelcome] = useState<Welcome>({ show: false });
  const [accepting, setAccepting] = useState(false);

  useEffect(() => {
    if (isDtAdminSession()) return undefined;
    let cancelled = false;
    // Si falla, no se muestra: vuelve a preguntar en el próximo acceso.
    dtFetch(mx, '/matrix/welcome')
      .then((data: Welcome) => {
        if (!cancelled) setWelcome(data);
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [mx]);

  if (!welcome.show) return null;

  const accept = async () => {
    if (accepting) return;
    setAccepting(true);
    // Si no se pudo registrar, igual la deja pasar: se le vuelve a mostrar la próxima vez.
    await dtFetch(mx, '/matrix/welcome/accept', 'POST').catch(() => undefined);
    setWelcome({ show: false });
    if (welcome.materialRoomId) navigate(getHomeRoomPath(welcome.materialRoomId));
  };

  return createPortal(
    <div className={css.Overlay} role="dialog" aria-modal="true" aria-labelledby="dt-welcome-title">
      <main className={css.Card}>
        <img src="/corona-dt.png" alt="" className={css.Crown} />
        <p className={css.Agency}>Agencia Dulce Terciopelo</p>

        <h2 className={css.Hello}>Hola, {welcome.name}</h2>
        <span className={css.Badge}>
          <span className={css.BadgeCheck}>
            <CheckIcon />
          </span>
          Aprobado
        </span>

        <img
          src="/dt-auth/aprobado-check.png"
          alt=""
          width={536}
          height={318}
          className={css.Picture}
        />

        <h3 id="dt-welcome-title" className={css.Title}>
          ¡Ya estás aprobada!
        </h3>
        <p className={css.Text}>
          Tocá Aceptar para ir al canal de material, donde vas a encontrar toda la información para
          empezar a trabajar.
        </p>

        <button
          type="button"
          className={css.Button}
          onClick={accept}
          disabled={accepting}
          aria-busy={accepting}
        >
          <LinkIcon />
          <span className={css.ButtonDivider} />
          <span className={css.ButtonLabel}>
            <span className={css.ButtonMain}>ACEPTAR</span>
            <span className={css.ButtonSub}>
              {accepting ? 'abriendo el canal…' : 'para ingresar al canal de material'}
            </span>
          </span>
          <ChevronIcon />
          <span className={css.Hand}>
            <img
              src="/dt-auth/mano-click.png"
              alt=""
              width={141}
              height={159}
              className={css.HandImg}
            />
            <svg
              viewBox="0 0 28 28"
              className={css.HandSparkle}
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              strokeLinecap="round"
              aria-hidden
            >
              <path d="M1 14h5M4 4l4 4M14 1v5M24 4l-4 4" />
            </svg>
          </span>
        </button>
      </main>
    </div>,
    document.body
  );
}
