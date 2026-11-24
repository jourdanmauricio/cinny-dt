import { useEffect } from 'react';
import { atom, useAtom } from 'jotai';
import { Room } from 'matrix-js-sdk';

// DT (Nov-26 Req 9): acceptsDirectMessages = "Recibe mensajes privados", lo
// maneja la admin principal desde el panel. Apagado: la admin no aparece en la
// lista para escribirle y sus chats privados con usuarias quedan sin barra de
// escribir, en los dos sentidos. El bloqueo es en la app, no en Synapse.
export type DtAdmin = {
  synapseUserId: string;
  displayName: string;
  acceptsDirectMessages: boolean;
};
export const dtAdminsAtom = atom<DtAdmin[] | null>(null);

let inflight: Promise<DtAdmin[]> | null = null;

const fetchDtAdmins = (): Promise<DtAdmin[]> => {
  if (!inflight) {
    const apiUrl = import.meta.env.VITE_DT_API_URL as string;
    inflight = fetch(`${apiUrl}/matrix/admins`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data: DtAdmin[]) =>
        // Una API vieja no manda el campo: se toma como encendido
        data.map((a) => ({ ...a, acceptsDirectMessages: a.acceptsDirectMessages !== false }))
      )
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
};

/**
 * Lista de admins (sin la cuenta semilla), pedida una vez por sesión: un cambio
 * del interruptor se ve al volver a abrir el chat. null mientras carga; si el
 * pedido falla queda vacía.
 */
export function useDtAdmins(): DtAdmin[] | null {
  const [admins, setAdmins] = useAtom(dtAdminsAtom);
  useEffect(() => {
    if (admins !== null) return;
    fetchDtAdmins()
      .then(setAdmins)
      .catch(() => setAdmins([]));
  }, [admins, setAdmins]);
  return admins;
}

/** La admin con este ID de Synapse tiene apagado "Recibe mensajes privados". */
export const isDtAdminDmOff = (admins: DtAdmin[] | null, userId: string): boolean =>
  admins?.some((a) => a.synapseUserId === userId && !a.acceptsDirectMessages) ?? false;

/**
 * Chat privado entre una admin apagada y una usuaria: se ve el historial, pero
 * no se escribe. Los chats entre admins no se bloquean.
 */
export function isDmBlockedByDtAdmin(
  room: Room,
  admins: DtAdmin[] | null,
  myUserId: string
): boolean {
  if (!admins || admins.length === 0) return false;
  // Todos los miembros (también la admin que archivó el chat y salió)
  const others = room
    .getMembers()
    .map((m) => m.userId)
    .filter((id) => id !== myUserId);
  if (others.length !== 1) return false;
  const [otherId] = others;

  const adminIds = new Set(admins.map((a) => a.synapseUserId));
  const meIsAdmin = adminIds.has(myUserId);
  if (meIsAdmin === adminIds.has(otherId)) return false;

  return isDtAdminDmOff(admins, meIsAdmin ? myUserId : otherId);
}
