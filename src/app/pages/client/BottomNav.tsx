import React from 'react';
import { NavBar, NavLayoutProvider } from '../../components/sidebar';
import { DirectTab, HomeTab, InboxTab, SettingsTab } from './sidebar';
import { ArchivedTab } from '../../features/dt-archive/ArchivedTab';

// DT (Req 13): barra de navegación de vidrio que flota abajo, en el celular. Las mismas
// pestañas que la barra lateral (navegación, contadores, menús y foto del perfil), sin la
// lupa. Archivados solo aparece para las admins.
export function BottomNav() {
  return (
    <NavLayoutProvider value="bar">
      <nav className={NavBar} aria-label="Navegación">
        <HomeTab />
        <DirectTab />
        <ArchivedTab />
        <InboxTab />
        <SettingsTab />
      </nav>
    </NavLayoutProvider>
  );
}
