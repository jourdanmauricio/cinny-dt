import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { getInboxPath } from '../../pathUtils';

// DT: en el celular las notificaciones viven en /inbox/ (con la barra de abajo). Si se llega
// a /inbox/notifications (por ejemplo, al tocar una notificación del navegador), se pasa ahí
// conservando el filtro.
export function InboxMobileRedirect() {
  const { search } = useLocation();
  return <Navigate to={{ pathname: getInboxPath(), search }} replace />;
}
