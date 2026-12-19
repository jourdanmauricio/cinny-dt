import React, { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useMatrixClient } from '../../../hooks/useMatrixClient';
import { useSpaces } from '../../../state/hooks/roomList';
import { allRoomsAtom } from '../../../state/room-list/roomList';
import { useSelectedSpace } from '../../../hooks/router/useSelectedSpace';
import { SpaceProvider } from '../../../hooks/useSpace';
import { getHomePath } from '../../pathUtils';

type RouteSpaceProviderProps = {
  children: ReactNode;
};
export function RouteSpaceProvider({ children }: RouteSpaceProviderProps) {
  const mx = useMatrixClient();
  const joinedSpaces = useSpaces(mx, allRoomsAtom);

  const selectedSpaceId = useSelectedSpace();
  const space = mx.getRoom(selectedSpaceId);

  // DT: no se usan espacios. Una ruta desconocida (p. ej. /bienvenda, mal tipeada) caía acá
  // como "espacio" y ofrecía unirse ("Join"); ahora vuelve al Inicio, como las salas de Home.
  if (!space || !joinedSpaces.includes(space.roomId)) {
    return <Navigate to={getHomePath()} replace />;
  }

  return (
    <SpaceProvider key={space.roomId} value={space}>
      {children}
    </SpaceProvider>
  );
}
