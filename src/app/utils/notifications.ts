import { MatrixClient, ReceiptType } from 'matrix-js-sdk';
import { isLargeRoom } from './room';

export async function markAsRead(mx: MatrixClient, roomId: string, privateReceipt: boolean) {
  const room = mx.getRoom(roomId);
  if (!room) return;

const timeline = room.getLiveTimeline().getEvents();
  const readEventId = room.getEventReadUpTo(mx.getUserId()!);

  const getLatestValidEvent = () => {
    for (let i = timeline.length - 1; i >= 0; i -= 1) {
      const latestEvent = timeline[i];
      if (latestEvent.getId() === readEventId) return null;
      if (!latestEvent.isSending()) return latestEvent;
    }
    return null;
  };
  if (timeline.length === 0) return;
  const latestEvent = getLatestValidEvent();
  if (latestEvent === null) return;

  // DT (Nov-26 Req 1): privada también en las salas grandes. El SDK toma la más
  // reciente entre pública y privada, así que el punto de no leído no cambia.
  await mx.sendReadReceipt(
    latestEvent,
    privateReceipt || isLargeRoom(room) ? ReceiptType.ReadPrivate : ReceiptType.Read
  );
}
