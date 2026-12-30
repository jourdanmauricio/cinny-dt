import React, { ReactNode } from 'react';
import { IconSrc, Icons } from 'folds';
import { MatrixEvent, RoomMember } from 'matrix-js-sdk';
import { IMemberContent, Membership } from '../../types/matrix/room';
import { USER_FALLBACK_NAME } from '../utils/matrix';
import { isMembershipChanged } from '../utils/room';

export type ParsedResult = {
  icon: IconSrc;
  body: ReactNode;
};

export type MemberEventParser = (mEvent: MatrixEvent) => ParsedResult;

export const useMemberEventParser = (): MemberEventParser => {
  const parseMemberEvent: MemberEventParser = (mEvent) => {
    const content = mEvent.getContent<IMemberContent>();
    const prevContent = mEvent.getPrevContent() as IMemberContent;
    const senderId = mEvent.getSender();
    const userId = mEvent.getStateKey();
    const reason = typeof content.reason === 'string' ? content.reason : undefined;

    if (!senderId || !userId)
      return {
        icon: Icons.User,
        body: 'Broken membership event',
      };

    // DT: nunca el @usuario. Al salir o ser expulsada el evento no trae nombre: vale el anterior.
    const knownName = (member: RoomMember | null, id: string) =>
      member?.rawDisplayName && member.rawDisplayName !== id ? member.rawDisplayName : undefined;
    const senderName = knownName(mEvent.sender, senderId) ?? USER_FALLBACK_NAME;
    const userName =
      content.displayname ||
      prevContent.displayname ||
      (knownName(mEvent.target, userId) ?? USER_FALLBACK_NAME);

    if (isMembershipChanged(mEvent)) {
      // DT (Nov-26 Req 7): avisos en castellano, fijos en el código. Al traducirlos se
      // corrigieron dos que Cinny tenía cruzados: cancelar una invitación decía
      // "rejected X's join request" y rechazar una solicitud decía "revoked X's invite".
      if (content.membership === Membership.Invite) {
        if (prevContent.membership === Membership.Knock) {
          return {
            icon: Icons.ArrowGoRightPlus,
            body: (
              <>
                <b>{senderName}</b>
                {' aceptó la solicitud de '}
                <b>{userName}</b>
                {' para unirse '}
                {reason}
              </>
            ),
          };
        }

        return {
          icon: Icons.ArrowGoRightPlus,
          body: (
            <>
              <b>{senderName}</b>
              {' invitó a '}
              <b>{userName}</b> {reason}
            </>
          ),
        };
      }

      if (content.membership === Membership.Knock) {
        return {
          icon: Icons.ArrowGoRightPlus,
          body: (
            <>
              <b>{userName}</b>
              {' pidió unirse a la sala '}
              {reason}
            </>
          ),
        };
      }

      if (content.membership === Membership.Join) {
        return {
          icon: Icons.ArrowGoRight,
          body: (
            <>
              <b>{userName}</b>
              {' se unió a la sala'}
            </>
          ),
        };
      }

      if (content.membership === Membership.Leave) {
        if (prevContent.membership === Membership.Invite) {
          return {
            icon: Icons.ArrowGoRightCross,
            body:
              senderId === userId ? (
                <>
                  <b>{userName}</b>
                  {' rechazó la invitación '}
                  {reason}
                </>
              ) : (
                <>
                  <b>{senderName}</b>
                  {' canceló la invitación de '}
                  <b>{userName}</b> {reason}
                </>
              ),
          };
        }

        if (prevContent.membership === Membership.Knock) {
          return {
            icon: Icons.ArrowGoRightCross,
            body:
              senderId === userId ? (
                <>
                  <b>{userName}</b>
                  {' retiró su solicitud para unirse '}
                  {reason}
                </>
              ) : (
                <>
                  <b>{senderName}</b>
                  {' rechazó la solicitud de '}
                  <b>{userName}</b>
                  {' para unirse '}
                  {reason}
                </>
              ),
          };
        }

        if (prevContent.membership === Membership.Ban) {
          return {
            icon: Icons.ArrowGoLeft,
            body: (
              <>
                <b>{senderName}</b>
                {' desbloqueó a '}
                <b>{userName}</b> {reason}
              </>
            ),
          };
        }

        return {
          icon: Icons.ArrowGoLeft,
          body:
            senderId === userId ? (
              <>
                <b>{userName}</b>
                {' salió de la sala '}
                {reason}
              </>
            ) : (
              <>
                <b>{senderName}</b>
                {' expulsó a '}
                <b>{userName}</b> {reason}
              </>
            ),
        };
      }

      if (content.membership === Membership.Ban) {
        return {
          icon: Icons.ArrowGoLeft,
          body: (
            <>
              <b>{senderName}</b>
              {' bloqueó a '}
              <b>{userName}</b> {reason}
            </>
          ),
        };
      }
    }

    if (content.displayname !== prevContent.displayname) {
      const prevUserName = prevContent.displayname || USER_FALLBACK_NAME;

      return {
        icon: Icons.Mention,
        body:
          typeof content.displayname === 'string' ? (
            <>
              <b>{prevUserName}</b>
              {' cambió su nombre a '}
              <b>{userName}</b>
            </>
          ) : (
            <>
              <b>{prevUserName}</b>
              {' borró su nombre '}
            </>
          ),
      };
    }
    if (content.avatar_url !== prevContent.avatar_url) {
      return {
        icon: Icons.User,
        body:
          content.avatar_url && typeof content.avatar_url === 'string' ? (
            <>
              <b>{userName}</b>
              {' cambió su foto'}
            </>
          ) : (
            <>
              <b>{userName}</b>
              {' borró su foto '}
            </>
          ),
      };
    }

    return {
      icon: Icons.User,
      body: 'Membership event with no changes',
    };
  };

  return parseMemberEvent;
};
