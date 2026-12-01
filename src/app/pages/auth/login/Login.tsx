import React, { useState } from 'react';
import { PasswordLoginForm } from './PasswordLoginForm';
import { AppSelector } from '../dt/AppSelector';
import { BrandHeader } from '../dt/BrandHeader';
import type { AppOrigin } from '../dt/dtAuthData';
import * as css from '../dt/dtAuth.css';

export type { AppOrigin } from '../dt/dtAuthData';

// DT (01/12/2026): selector de app y login con el diseño de la web (Req 8). Primero se elige
// la app; después, el login con el encabezado chico y "Cambiar" para volver al selector.
export function Login() {
  const [appOrigin, setAppOrigin] = useState<AppOrigin | null>(null);

  if (!appOrigin) return <AppSelector onSelect={setAppOrigin} />;

  return (
    <div className={css.AuthColumn}>
      <BrandHeader size="md" appOrigin={appOrigin} onChangeApp={() => setAppOrigin(null)} />
      <div className={css.AuthBody}>
        <h2 className={css.AuthTitle}>Iniciar sesión</h2>
        <PasswordLoginForm appOrigin={appOrigin} />
      </div>
    </div>
  );
}
