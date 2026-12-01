import React from 'react';
import * as css from './dtAuth.css';
import { BrandHeader, GlossyHeartIcon } from './BrandHeader';
import { FaqAccordion } from './FaqAccordion';
import {
  APP_DESCRIPTION,
  APP_LABEL,
  APP_OPTIONS,
  type AppOrigin,
  usePublicFaqs,
  usePublicSettings,
} from './dtAuthData';
import { useCommunityStats } from '../../../hooks/useCommunityStats';

// Selector de app igual al de la web (AppSelectorPage.tsx, Req 8): número de la comunidad,
// aviso "Elegí UNA sola aplicación", tarjetas de vidrio de cada app, ayuda por Telegram,
// íconos del pie y preguntas frecuentes de cada app.

const { GLASS_EDGE } = css;

const APP_STYLE: Record<
  AppOrigin,
  {
    background: string;
    title: string;
    button: string;
    buttonShadow: string;
    ring: string;
    logo: string;
  }
> = {
  sugo: {
    // Arriba la imagen de la clienta (brillos del vidrio); abajo, su color liso
    background:
      'url(/dt-auth/tarjeta-sugo-v2.png) top center / 100% auto no-repeat padding-box, linear-gradient(#E7DCF7, #E7DCF7) padding-box',
    title: '#0B0618',
    button: 'linear-gradient(to bottom, #985BF7, #763CE9)',
    buttonShadow:
      '0 8px 18px rgba(118,60,233,0.35), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -3px 6px rgba(60,20,160,0.25)',
    ring: '#8F62F6',
    logo: '/dt-auth/logo-sugo-vidrio.png',
  },
  contigo: {
    background:
      'url(/dt-auth/tarjeta-contigo-v2.png) top center / 100% auto no-repeat padding-box, linear-gradient(#F9E2F2, #F9E2F2) padding-box',
    title: '#3A0A2A',
    button: 'linear-gradient(to bottom, #F959A1, #F13983)',
    buttonShadow:
      '0 8px 18px rgba(241,57,131,0.35), inset 0 1px 0 rgba(255,255,255,0.4), inset 0 -3px 6px rgba(160,20,60,0.25)',
    ring: '#EF4370',
    logo: '/dt-auth/logo-contigo-vidrio.png',
  },
};

const FAQ_BLOCK_BG: Record<AppOrigin, string> = {
  sugo: `linear-gradient(180deg, #F1EAFB, #E7DCF7) padding-box, ${GLASS_EDGE}`,
  contigo: `linear-gradient(180deg, #FCEAF5, #F9E2F2) padding-box, ${GLASS_EDGE}`,
};

const COMMUNITY_CARD_BG = `linear-gradient(115deg, #F7B4D1 0%, #F9C6DC 45%, #FCDDEA 100%) padding-box, ${GLASS_EDGE}`;
const HELP_CARD_BG = `linear-gradient(115deg, #FDE6F1 0%, #FCDCEC 55%, #FED8ED 100%) padding-box, ${GLASS_EDGE}`;

// Íconos recortados de la imagen de la clienta; siempre en dos renglones
const FEATURES = [
  { icon: '/dt-auth/pie-rayo.png', label: ['Registro', 'rápido'] },
  { icon: '/dt-auth/pie-auricular.png', label: ['Soporte y', 'acompañamiento'] },
  { icon: '/dt-auth/pie-regalo.png', label: ['Bonos y', 'recompensas'] },
];

function SectionDivider({ children, style }: { children: string; style?: React.CSSProperties }) {
  return (
    <div className={css.Divider} style={style}>
      <span className={css.DividerLine} />
      <p className={css.DividerText}>{children}</p>
      <span className={css.DividerLine} />
    </div>
  );
}

function ArrowRight() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function AlertTriangle() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
      <path d="M12 9v4" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function OutlineHeart() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#EE7AA6"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ position: 'absolute', bottom: -2, right: 0 }}
      aria-hidden
    >
      <path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" />
    </svg>
  );
}

export function AppSelector({ onSelect }: { onSelect: (app: AppOrigin) => void }) {
  const stats = useCommunityStats();
  const settings = usePublicSettings();
  const faqs = usePublicFaqs();
  // Sin link configurado (o si dt-api no responde) se oculta el bloque de ayuda
  const telegramSupportUrl = settings?.telegramSupportUrl;
  // Número exacto de aprobadas de las dos apps; si dt-api no responde, sin tarjeta
  const communityTotal = stats ? Object.values(stats.counts).reduce((sum, n) => sum + n, 0) : null;
  const faqApps = APP_OPTIONS.filter((app) => (faqs?.[app]?.length ?? 0) > 0);

  return (
    <div className={css.SelectorColumn}>
      <BrandHeader size="xl" />
      <div className={css.PickTitle}>
        <GlossyHeartIcon size={20} />
        <p className={css.PickTitleText}>ELEGÍ TU APLICACIÓN</p>
        <GlossyHeartIcon size={20} />
      </div>

      {communityTotal !== null && communityTotal > 0 && (
        <div className={css.Community} style={{ background: COMMUNITY_CARD_BG }}>
          <img src="/dt-auth/comunidad.png" alt="" className={css.CommunityImg} />
          <div style={{ flexShrink: 0 }}>
            {/* "+": la cifra es la de aprobadas, y la comunidad crece todos los días */}
            <p className={css.CommunityNumber}>+{communityTotal.toLocaleString('es-AR')}</p>
            <p className={css.CommunityLabel}>
              Chicas registradas
              <br />
              en nuestra plataforma
            </p>
          </div>
          <span className={css.CommunityRule} aria-hidden>
            <span className={css.CommunityDot} />
          </span>
          <div style={{ display: 'flex', minWidth: 0, flex: 1, justifyContent: 'center' }}>
            <div style={{ position: 'relative' }}>
              <p className={css.CommunityText}>
                <span style={{ fontWeight: 700 }}>Una comunidad</span>
                <br />
                que ya está generando
                <br />
                ingresos
              </p>
              <OutlineHeart />
            </div>
          </div>
        </div>
      )}

      <SectionDivider style={{ marginTop: 24 }}>
        Seleccioná la app con la que querés trabajar
      </SectionDivider>

      <div className={css.Warning} style={{ background: HELP_CARD_BG }}>
        <span className={css.WarningIcon}>
          <AlertTriangle />
        </span>
        <div>
          <p style={{ fontWeight: 700 }}>
            Elegí <span style={{ color: '#D6336F' }}>UNA</span> sola aplicación.
          </p>
          <p style={{ marginTop: 4, color: '#4A3048' }}>
            Enfocate al 100% en ella para lograr ganancias estables.{' '}
            <span style={{ fontWeight: 700, color: '#D6336F' }}>No te registres en ambas.</span>
          </p>
          <p
            style={{
              marginTop: 8,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 12,
              fontWeight: 600,
              color: '#C7387F',
            }}
          >
            <GlossyHeartIcon size={16} />
            Enfocate en una, crecé y lográ tus metas
          </p>
        </div>
      </div>

      <div className={css.Apps}>
        {APP_OPTIONS.map((app) => {
          const s = APP_STYLE[app];
          return (
            <button
              key={app}
              type="button"
              onClick={() => onSelect(app)}
              className={css.AppCard}
              style={
                {
                  background: `${s.background}, ${GLASS_EDGE}`,
                  '--dt-ring': s.ring,
                } as React.CSSProperties
              }
            >
              <img src={s.logo} alt="" className={css.AppLogo} />
              <span className={css.AppTitle} style={{ color: s.title }}>
                {APP_LABEL[app]}
              </span>
              <span className={css.AppDescription}>{APP_DESCRIPTION[app]}</span>
              <span
                className={css.AppButton}
                style={{ background: s.button, boxShadow: s.buttonShadow }}
              >
                Elegir {APP_LABEL[app]}
                <ArrowRight />
              </span>
            </button>
          );
        })}
      </div>

      {telegramSupportUrl && (
        <a
          href={telegramSupportUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={css.Help}
          style={{ background: HELP_CARD_BG }}
        >
          <img
            src="/dt-auth/ayuda-escudo.png"
            alt=""
            style={{ width: 40, height: 40, flexShrink: 0 }}
          />
          <span className={css.HelpText}>
            <span
              style={{
                display: 'block',
                fontWeight: 600,
                letterSpacing: '-0.025em',
                color: '#24142B',
              }}
            >
              ¿Tenés dudas o problemas para registrarte?
            </span>
            <span style={{ color: '#C7387F' }}>Escribinos para ayudarte.</span>
          </span>
          <img
            src="/dt-auth/ayuda-enviar.png"
            alt=""
            style={{
              width: 48,
              height: 48,
              flexShrink: 0,
              filter: 'drop-shadow(0 6px 10px rgba(238,78,142,0.3))',
            }}
          />
        </a>
      )}

      <ul className={css.Features}>
        {FEATURES.map(({ icon, label: [first, second] }, i) => (
          <li key={first} className={`${css.Feature} ${i > 0 ? css.FeatureWithRule : ''}`}>
            <img src={icon} alt="" style={{ width: 36, height: 36 }} />
            <span className={css.FeatureLabel}>
              {first}
              <br />
              {second}
            </span>
          </li>
        ))}
      </ul>

      {faqApps.length > 0 && (
        <>
          <SectionDivider style={{ marginTop: 32 }}>Preguntas frecuentes</SectionDivider>
          <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 16 }}>
            {faqApps.map((app) => (
              <FaqAccordion
                key={app}
                title={APP_LABEL[app]}
                faqs={faqs?.[app] ?? []}
                style={{ background: FAQ_BLOCK_BG[app] }}
                icon={<img src={APP_STYLE[app].logo} alt="" style={{ width: 36, height: 36 }} />}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
