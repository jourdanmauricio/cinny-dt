import React, { ReactNode } from 'react';
import { useAtomValue } from 'jotai';
import { Icon, IconSrc, Icons } from 'folds';
import { dtWelcomeBannerAtom } from './welcomeBanner';
import * as css from './DtRoomLegend.css';

// DT Dic-26: junto con el cartel "¡Bienvenida!", un globito debajo de Anuncios y Material
// que cuenta para qué sirve cada sala. Mismos IDs que dt-api (rooms / material-rooms.ts).
type Legend = { icon: IconSrc; text: ReactNode };

const anuncios = (): Legend => ({
  icon: Icons.Clock,
  text: (
    <>
      Aquí encontrarás los horarios de capacitación, que se realizan{' '}
      <span className={css.Highlight}>todos los días.</span>
    </>
  ),
});

const material = (app: string): Legend => ({
  icon: Icons.File,
  text: (
    <>
      Aquí tienes toda la información y guías para comenzar a trabajar en{' '}
      <span className={css.Highlight}>{app}.</span>
    </>
  ),
});

const LEGENDS: Record<string, () => Legend> = {
  '!hyTRtVFKXMvJNwPmbe:dulceterciopelo.com': anuncios,
  '!yJAXZqlzsQOlCMIsLX:dulceterciopelo.com': anuncios,
  '!abVlWMgudmPNVzrjnX:dulceterciopelo.com': () => material('Sugo'),
  '!MRcTczZjRlASDWYpaC:dulceterciopelo.com': () => material('Contigo'),
};

/** Globito debajo de la fila de la sala, solo mientras se ve la bienvenida. */
export function DtRoomLegend({ roomId }: { roomId: string }) {
  const show = useAtomValue(dtWelcomeBannerAtom);
  const legend = show ? LEGENDS[roomId]?.() : undefined;
  if (!legend) return null;

  return (
    <div className={css.Legend}>
      <span className={css.Connector} aria-hidden />
      <div className={css.Card}>
        <span className={css.IconChip} aria-hidden>
          <Icon src={legend.icon} size="200" />
        </span>
        <p className={css.Text}>{legend.text}</p>
      </div>
    </div>
  );
}
