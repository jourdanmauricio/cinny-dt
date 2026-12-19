import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSetAtom } from 'jotai';
import { MatrixClient } from 'matrix-js-sdk';
import { useMatrixClient } from '../../hooks/useMatrixClient';
import { getHomeRoomPath } from '../../pages/pathUtils';
import { isDtAdminSession } from '../dt-archive/archivedDms';
import { dtWelcomeBannerAtom } from './welcomeBanner';

// DT Dic-26 Req 1: primer acceso de la recién aprobada. La lleva directo a la sala Material
// de su app, sin mostrar nada (la clienta pidió sacar la bienvenida "¡Ya estás aprobada!",
// 13/12). Al volver al Inicio ve el cartel "¡Bienvenida!" (DtWelcomeBanner) hasta que recarga
// (pedido del 19/12). Sirve entre por la web o directo por Cinny. dt-api registra el primer acceso para
// que no vuelva a pasar. A las admins y a las aprobadas antes de este req, nunca.

const API_URL = import.meta.env.VITE_DT_API_URL;

type FirstAccess = { show: false } | { show: true; materialRoomId: string | null };

async function dtFetch(mx: MatrixClient, path: string, method = 'GET') {
  const res = await fetch(`${API_URL}${path}`, {
    method,
    headers: { Authorization: `Bearer ${mx.getAccessToken() ?? ''}` },
  });
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
}

/** Montado una vez en el cliente: pregunta a dt-api si es su primer acceso. */
export function DtWelcomeFeature() {
  const mx = useMatrixClient();
  const navigate = useNavigate();
  const setBanner = useSetAtom(dtWelcomeBannerAtom);

  useEffect(() => {
    // Solo en desarrollo: ?bienvenida muestra el cartel sin ser el primer acceso
    if (import.meta.env.DEV && new URLSearchParams(window.location.search).has('bienvenida')) {
      setBanner(true);
    }
    if (isDtAdminSession()) return undefined;
    let cancelled = false;
    // Si falla, no hace nada: vuelve a preguntar en el próximo acceso.
    dtFetch(mx, '/matrix/welcome')
      .then((data: FirstAccess) => {
        if (cancelled || !data.show) return;
        setBanner(true);
        // Si no se pudo registrar, la próxima vez la vuelve a llevar a Material.
        dtFetch(mx, '/matrix/welcome/accept', 'POST').catch(() => undefined);
        if (!data.materialRoomId) return;
        const path = getHomeRoomPath(data.materialRoomId);
        if (window.location.pathname !== path) navigate(path, { replace: true });
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
    // Solo al abrir Cinny, no en cada cambio de sala.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mx]);

  return null;
}
