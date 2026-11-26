import React from 'react';
import classNames from 'classnames';
import {
  NAV_CAPSULE_ATTR,
  NavBar,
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
      <nav
        className={classNames(NavBar, layout === 'top' && NavBarTop)}
        aria-label="Navegación"
        // La cápsula de arriba se marca para que los encabezados terminen antes de ella
        {...(layout === 'top' ? { [NAV_CAPSULE_ATTR]: true } : {})}
      >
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

// Req 14: cápsula que flota arriba y centrada, en tablet y computadora
export function TopNav() {
  return <GlassNavTabs layout="top" />;
}
