import React, { useCallback, useLayoutEffect, useRef } from 'react';
import { Box, Text, config } from 'folds';
import { EventType } from 'matrix-js-sdk';
import { ReactEditor } from 'slate-react';
import { isKeyHotkey } from 'is-hotkey';
import { useStateEvent } from '../../hooks/useStateEvent';
import { StateEvent } from '../../../types/matrix/room';
import { usePowerLevelsContext } from '../../hooks/usePowerLevels';
import { useMatrixClient } from '../../hooks/useMatrixClient';
import { useEditor } from '../../components/editor';
import { RoomInputPlaceholder } from './RoomInputPlaceholder';
import { RoomTimeline } from './RoomTimeline';
import { RoomViewTyping } from './RoomViewTyping';
import { RoomTombstone } from './RoomTombstone';
import { RoomInput } from './RoomInput';
import { RoomViewFollowing } from './RoomViewFollowing';
import { Page } from '../../components/page';
import { useKeyDown } from '../../hooks/useKeyDown';
import { editableActiveElement } from '../../utils/dom';
import { settingsAtom } from '../../state/settings';
import { useSetting } from '../../state/hooks/settings';
import { useRoomPermissions } from '../../hooks/useRoomPermissions';
import { useRoomCreators } from '../../hooks/useRoomCreators';
import { useRoom, useIsDirectRoom } from '../../hooks/useRoom';
import { ThemeKind, useActiveTheme } from '../../hooks/useTheme';
import * as css from './RoomView.css';
import { useResizeObserver } from '../../hooks/useResizeObserver';
import { isDmBlockedByDtAdmin, useDtAdmins } from '../../state/dtAdmins';

const FN_KEYS_REGEX = /^F\d+$/;
const shouldFocusMessageField = (evt: KeyboardEvent): boolean => {
  const { code } = evt;
  if (evt.metaKey || evt.altKey || evt.ctrlKey) {
    return false;
  }

  if (FN_KEYS_REGEX.test(code)) return false;

  if (
    code.startsWith('OS') ||
    code.startsWith('Meta') ||
    code.startsWith('Shift') ||
    code.startsWith('Alt') ||
    code.startsWith('Control') ||
    code.startsWith('Arrow') ||
    code.startsWith('Page') ||
    code.startsWith('End') ||
    code.startsWith('Home') ||
    code === 'Tab' ||
    code === 'Space' ||
    code === 'Enter' ||
    code === 'NumLock' ||
    code === 'ScrollLock'
  ) {
    return false;
  }

  return true;
};

export function RoomView({ eventId }: { eventId?: string }) {
  const roomInputRef = useRef<HTMLDivElement>(null);
  const roomViewRef = useRef<HTMLDivElement>(null);
  const timelineAreaRef = useRef<HTMLDivElement>(null);
  const composerRef = useRef<HTMLDivElement>(null);

  const [hideActivity] = useSetting(settingsAtom, 'hideActivity');
  const isDirect = useIsDirectRoom();
  const theme = useActiveTheme();

  const room = useRoom();
  const { roomId } = room;
  const editor = useEditor();

  const mx = useMatrixClient();

  const tombstoneEvent = useStateEvent(room, StateEvent.RoomTombstone);
  const powerLevels = usePowerLevelsContext();
  const creators = useRoomCreators(room);

  const permissions = useRoomPermissions(creators, powerLevels);
  const canMessage = permissions.event(EventType.RoomMessage, mx.getSafeUserId());

  // DT (Req 9): chat privado con una admin que no recibe mensajes privados.
  // Del lado de la admin el DM no siempre figura en m.direct: se toma también
  // la sala de dos (el mismo criterio que RoomViewHeader). El conteo de unidos
  // viene del resumen de la sala, así que un canal grande nunca entra.
  const dtAdmins = useDtAdmins();
  const dmBlocked =
    (isDirect || room.getJoinedMemberCount() <= 2) &&
    isDmBlockedByDtAdmin(room, dtAdmins, mx.getSafeUserId());
  const isDtAdmin = localStorage.getItem('dt_is_admin') === 'true';

  useKeyDown(
    window,
    useCallback(
      (evt) => {
        if (editableActiveElement()) return;
        const portalContainer = document.getElementById('portalContainer');
        if (portalContainer && portalContainer.children.length > 0) {
          return;
        }
        if (shouldFocusMessageField(evt) || isKeyHotkey('mod+v', evt)) {
          ReactEditor.focus(editor);
        }
      },
      [editor]
    )
  );

  // DT: la barra de escritura flota sobre el timeline; exponemos su altura como
  // variable CSS para ubicar encima el indicador de escritura y "Ir al último mensaje"
  const syncComposerHeight = useCallback(() => {
    const height = composerRef.current?.offsetHeight ?? 0;
    timelineAreaRef.current?.style.setProperty(css.COMPOSER_HEIGHT_PROP, `${height}px`);
  }, []);
  useLayoutEffect(syncComposerHeight, [syncComposerHeight]);
  useResizeObserver(
    syncComposerHeight,
    useCallback(() => composerRef.current, [])
  );

  return (
    <Page ref={roomViewRef} className={css.RoomPatternContainer}>
      <div
        className={css.RoomPattern}
        style={{ opacity: theme.kind === ThemeKind.Dark ? 0.12 : 0.18 }}
      />
      <Box grow="Yes" direction="Column" className={css.TimelineArea} ref={timelineAreaRef}>
        {/* DT: se renderiza antes del timeline para que su ref exista en los layout effects de este */}
        <div ref={composerRef} className={css.ComposerOverlay}>
          {tombstoneEvent ? (
            <RoomTombstone
              roomId={roomId}
              body={tombstoneEvent.getContent().body}
              replacementRoomId={tombstoneEvent.getContent().replacement_room}
            />
          ) : (
            <>
              {dmBlocked && (
                <RoomInputPlaceholder
                  style={{ padding: config.space.S200 }}
                  alignItems="Center"
                  justifyContent="Center"
                >
                  <Text align="Center">
                    {isDtAdmin
                      ? 'Tus mensajes privados están desactivados por el momento.'
                      : 'Esta administradora no recibe mensajes privados por el momento.'}
                  </Text>
                </RoomInputPlaceholder>
              )}
              {!dmBlocked && canMessage && (
                <RoomInput
                  room={room}
                  editor={editor}
                  roomId={roomId}
                  fileDropContainerRef={roomViewRef}
                  ref={roomInputRef}
                />
              )}
              {!dmBlocked && !canMessage && (
                <RoomInputPlaceholder
                  style={{ padding: config.space.S200 }}
                  alignItems="Center"
                  justifyContent="Center"
                >
                  <Text align="Center">Este es un canal de solo lectura</Text>
                </RoomInputPlaceholder>
              )}
            </>
          )}
          {/* DT: la línea de "Leído por" va dentro de la capa flotante y transparente, y el
              timeline llega hasta abajo de todo: los mensajes se ven pasar por debajo de la
              barra de escritura (antes quedaba una franja lisa debajo). En las salas sin esa
              línea solo queda un margen chico. */}
          {hideActivity || !isDirect ? (
            <div className={css.ComposerBottomGap} />
          ) : (
            <RoomViewFollowing
              room={room}
              style={{ backgroundColor: 'transparent', padding: `0 ${config.space.S200}` }}
            />
          )}
        </div>
        <RoomTimeline
          key={roomId}
          room={room}
          eventId={eventId}
          roomInputRef={roomInputRef}
          composerRef={composerRef}
          editor={editor}
        />
        <RoomViewTyping room={room} />
      </Box>
    </Page>
  );
}
