import React from 'react';
import classNames from 'classnames';
import {
  NavBar,
  NavBarStrip,
  NavBarTop,
  NavLayout,
  NavLayoutProvider,
} from '../../components/sidebar';
import { DirectTab, HomeTab, InboxTab, SettingsTab } from './sidebar';
import { ArchivedTab } from '../../features/dt-archive/ArchivedTab';

// DT: barra de navegación de vidrio con las mismas pestañas que la barra lateral
// (navegación, contadores, menús y foto del perfil), sin la lupa. Archivados solo aparece
// para las admins.
function GlassNavTabs({ layout }: { layout: NavLayout }) {
  return (
    <NavLayoutProvider value={layout}>
      <nav className={classNames(NavBar, layout === 'top' && NavBarTop)} aria-label="Navegación">
        <HomeTab />
        <DirectTab />
        <ArchivedTab />
        <InboxTab />
        <SettingsTab />
      </nav>
    </NavLayoutProvider>
  );
}

// Req 13: flota abajo, en el celular
export function BottomNav() {
  return <GlassNavTabs layout="bottom" />;
}

// Req 14: cápsula centrada en una franja arriba, en tablet y computadora
export function TopNav() {
  return (
    <div className={NavBarStrip}>
      <GlassNavTabs layout="top" />
    </div>
  );
}
