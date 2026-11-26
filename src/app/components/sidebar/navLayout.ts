import { createContext, useContext } from 'react';

// DT (Req 13 y 14): las mismas pestañas (Inicio, Mensajes, Archivados, Avisos, perfil) se
// dibujan en la barra lateral de siempre o en la barra de vidrio (abajo en el celular).
// Las pestañas no cambian su lógica: los componentes de Sidebar leen este contexto.
export type NavLayout = 'sidebar' | 'bar';

const NavLayoutContext = createContext<NavLayout>('sidebar');

export const NavLayoutProvider = NavLayoutContext.Provider;

export const useNavLayout = (): NavLayout => useContext(NavLayoutContext);
