import { createContext, useContext } from 'react';

// DT (Req 13 y 14): las mismas pestañas (Inicio, Mensajes, Archivados, Avisos, perfil) se
// dibujan en la barra lateral de siempre o en la barra de vidrio: abajo en el celular
// (Req 13) o en la cápsula de arriba en tablet y computadora (Req 14). Las pestañas no
// cambian su lógica: los componentes de Sidebar leen este contexto.
export type NavLayout = 'sidebar' | 'bottom' | 'top';

const NavLayoutContext = createContext<NavLayout>('sidebar');

export const NavLayoutProvider = NavLayoutContext.Provider;

export const useNavLayout = (): NavLayout => useContext(NavLayoutContext);

export const isGlassNav = (layout: NavLayout): boolean => layout !== 'sidebar';

// Hacia dónde se abren los menús de las pestañas (marcar como leído)
export const navMenuPlacement = (
  layout: NavLayout
): { position: 'Top' | 'Bottom' | 'Right'; align: 'Center' | 'Start' } => {
  if (layout === 'bottom') return { position: 'Top', align: 'Center' };
  if (layout === 'top') return { position: 'Bottom', align: 'Center' };
  return { position: 'Right', align: 'Start' };
};
