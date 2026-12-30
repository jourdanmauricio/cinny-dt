import { Box, config, Icon, Icons } from 'folds';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserHero, UserHeroName } from './UserHero';
import { getMxIdServer, mxcUrlToHttp, USER_FALLBACK_NAME } from '../../utils/matrix';
import { getMemberAvatarMxc, getMemberDisplayName } from '../../utils/room';
import { useMatrixClient } from '../../hooks/useMatrixClient';
import { useMediaAuthentication } from '../../hooks/useMediaAuthentication';
import { usePowerLevels } from '../../hooks/usePowerLevels';
import { useRoom } from '../../hooks/useRoom';
import { useUserPresence } from '../../hooks/useUserPresence';
import { IgnoredUserAlert, MutualRoomsChip, OptionsChip, ServerChip } from './UserChips';
import { useCloseUserRoomProfile } from '../../state/hooks/userRoomProfile';
import { useCloseRoomSettings } from '../../state/hooks/roomSettings';
import { PowerChip } from './PowerChip';
import { UserInviteAlert, UserBanAlert, UserModeration, UserKickAlert } from './UserModeration';
import { useIgnoredUsers } from '../../hooks/useIgnoredUsers';
import { useMembership } from '../../hooks/useMembership';
import { Membership } from '../../../types/matrix/room';
import { useRoomCreators } from '../../hooks/useRoomCreators';
import { DtButton } from '../dt-button';
import { useRoomPermissions } from '../../hooks/useRoomPermissions';
import { useMemberPowerCompare } from '../../hooks/useMemberPowerCompare';
import { CreatorChip } from './CreatorChip';
import { getDirectCreatePath, withSearchParam } from '../../pages/pathUtils';
import { DirectCreateSearchParams } from '../../pages/paths';
import { isDtAdminDmOff, useDtAdmins } from '../../state/dtAdmins';

type AppOrigin = 'sugo' | 'contigo';
type ProfileInfo = { sugoId: string | null; appOrigin: AppOrigin | null };

const profileInfoCache = new Map<string, ProfileInfo>();

type UserRoomProfileProps = {
  userId: string;
};
export function UserRoomProfile({ userId }: UserRoomProfileProps) {
  const mx = useMatrixClient();
  const useAuthentication = useMediaAuthentication();
  const navigate = useNavigate();
  const closeUserRoomProfile = useCloseUserRoomProfile();
  const closeRoomSettings = useCloseRoomSettings();
  const ignoredUsers = useIgnoredUsers();
  const ignored = ignoredUsers.includes(userId);

  const room = useRoom();
  const powerLevels = usePowerLevels(room);
  const creators = useRoomCreators(room);

  const permissions = useRoomPermissions(creators, powerLevels);
  const { hasMorePower } = useMemberPowerCompare(creators, powerLevels);

  const myUserId = mx.getSafeUserId();
  const creator = creators.has(userId);

  const canKickUser = permissions.action('kick', myUserId) && hasMorePower(myUserId, userId);
  const canBanUser = permissions.action('ban', myUserId) && hasMorePower(myUserId, userId);
  const canUnban = permissions.action('ban', myUserId);
  const canInvite = permissions.action('invite', myUserId);

  const member = room.getMember(userId);
  const membership = useMembership(room, userId);

  const server = getMxIdServer(userId);
  const displayName = getMemberDisplayName(room, userId);
  const avatarMxc = getMemberAvatarMxc(room, userId);
  const avatarUrl = (avatarMxc && mxcUrlToHttp(mx, avatarMxc, useAuthentication)) ?? undefined;

  const presence = useUserPresence(userId);

  const isAdmin = localStorage.getItem('dt_is_admin') === 'true';
  // DT (Req 9): sin "Mensaje" para una admin que no recibe mensajes privados
  const dtAdmins = useDtAdmins();
  const myDmOff = isDtAdminDmOff(dtAdmins, myUserId);

  const [profileInfo, setProfileInfo] = useState<ProfileInfo>({ sugoId: null, appOrigin: null });

  useEffect(() => {
    if (!isAdmin || userId === myUserId) return;
    const token = localStorage.getItem('dt_access_token');
    if (!token) return;

    const cached = profileInfoCache.get(userId);
    if (cached !== undefined) {
      setProfileInfo(cached);
      return;
    }

    const apiUrl = import.meta.env.VITE_DT_API_URL;
    fetch(`${apiUrl}/matrix/sugo-id?synapseUserId=${encodeURIComponent(userId)}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => {
        const value: ProfileInfo = {
          sugoId: data.sugoId ?? null,
          appOrigin: data.appOrigin ?? null,
        };
        profileInfoCache.set(userId, value);
        setProfileInfo(value);
      })
      .catch(() => {});
  }, [userId, isAdmin, myUserId]);

  const handleMessage = () => {
    closeUserRoomProfile();
    // DT: si el perfil se abrió desde Miembros de la configuración de la sala,
    // esa ventana también se cierra para que se vea el chat
    closeRoomSettings();
    const directSearchParam: DirectCreateSearchParams = {
      userId,
    };
    navigate(withSearchParam(getDirectCreatePath(), directSearchParam));
  };

  // DT: el nombre, nunca el @usuario
  const nameOf = (id?: string) => id && (getMemberDisplayName(room, id) ?? USER_FALLBACK_NAME);

  return (
    <Box direction="Column">
      <UserHero
        userId={userId}
        avatarUrl={avatarUrl}
        presence={presence && presence.lastActiveTs !== 0 ? presence : undefined}
      />
      <Box direction="Column" gap="500" style={{ padding: config.space.S400 }}>
        <Box direction="Column" gap="400">
          <Box gap="400" alignItems="Start">
            <UserHeroName
              displayName={displayName}
              sugoId={isAdmin && userId !== myUserId ? profileInfo.sugoId : null}
              appOrigin={isAdmin && userId !== myUserId ? profileInfo.appOrigin : null}
            />
            {userId !== myUserId && isAdmin && !myDmOff && (
              <Box shrink="No">
                {/* DT: botón rosa, como los de la web */}
                <DtButton
                  size="300"
                  variant="Primary"
                  before={<Icon size="50" src={Icons.Message} filled />}
                  onClick={handleMessage}
                >
                  Mensaje
                </DtButton>
              </Box>
            )}
          </Box>
          <Box alignItems="Center" gap="200" wrap="Wrap">
            {server && <ServerChip server={server} />}
            {creator ? <CreatorChip /> : <PowerChip userId={userId} />}
            {userId !== myUserId && <MutualRoomsChip userId={userId} />}
            {userId !== myUserId && <OptionsChip userId={userId} />}
          </Box>
        </Box>
        {ignored && <IgnoredUserAlert />}
        {member && membership === Membership.Ban && (
          <UserBanAlert
            userId={userId}
            reason={member.events.member?.getContent().reason}
            canUnban={canUnban}
            bannedBy={nameOf(member.events.member?.getSender())}
            ts={member.events.member?.getTs()}
          />
        )}
        {member &&
          membership === Membership.Leave &&
          member.events.member &&
          member.events.member.getSender() !== userId && (
            <UserKickAlert
              reason={member.events.member?.getContent().reason}
              kickedBy={nameOf(member.events.member?.getSender())}
              ts={member.events.member?.getTs()}
            />
          )}
        {member && membership === Membership.Invite && (
          <UserInviteAlert
            userId={userId}
            reason={member.events.member?.getContent().reason}
            canKick={canKickUser}
            invitedBy={nameOf(member.events.member?.getSender())}
            ts={member.events.member?.getTs()}
          />
        )}
        <UserModeration
          userId={userId}
          canInvite={canInvite && membership === Membership.Leave}
          canKick={canKickUser && membership === Membership.Join}
          canBan={canBanUser && membership !== Membership.Ban}
        />
      </Box>
    </Box>
  );
}
