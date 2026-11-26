import React, { ReactNode } from 'react';
import { Box, toRem } from 'folds';
import { ScreenSize, useScreenSizeContext } from '../../hooks/useScreenSize';
import { NAV_BAR_BOTTOM, NAV_BAR_HEIGHT, NAV_BAR_SPACE_PROP } from '../../components/sidebar';

type ClientLayoutProps = {
  nav: ReactNode;
  // DT (Req 13): barra de abajo del celular (null dentro de una sala)
  bottomNav?: ReactNode;
  children: ReactNode;
};
export function ClientLayout({ nav, bottomNav, children }: ClientLayoutProps) {
  const screenSize = useScreenSizeContext();

  if (screenSize === ScreenSize.Mobile) {
    // El contenido ocupa todo el ancho y la barra flota abajo; las listas dejan al final el
    // alto de la barra (más un margen) para que el último elemento no quede tapado.
    return (
      <Box
        grow="Yes"
        style={{
          position: 'relative',
          [NAV_BAR_SPACE_PROP as string]: bottomNav
            ? toRem(NAV_BAR_HEIGHT + NAV_BAR_BOTTOM)
            : '0px',
        }}
      >
        <Box grow="Yes">{children}</Box>
        {bottomNav}
      </Box>
    );
  }

  // DT (Req 14): en tablet y computadora el contenido ocupa toda la pantalla y la cápsula
  // flota arriba y centrada, en la fila de los encabezados
  return (
    <Box grow="Yes" style={{ position: 'relative' }}>
      <Box grow="Yes">{children}</Box>
      {nav}
    </Box>
  );
}
