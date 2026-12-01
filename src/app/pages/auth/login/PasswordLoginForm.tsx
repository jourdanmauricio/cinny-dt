import React, { FormEventHandler, useState } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import { CustomLoginResponse, useLoginComplete } from './loginUtil';
import { dtLogin } from './dtLogin';
import { clearPreviousSessionData } from '../../../state/sessions';
import * as css from '../dt/dtAuth.css';
import type { AppOrigin } from '../dt/dtAuthData';

// DT (01/12/2026): mismo diseño que el login de la web (LoginPage.tsx + AuthShell.tsx):
// campos con el nombre dentro de la caja, botón principal en píldora fucsia y Google en
// píldora de vidrio. La lógica no cambia.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type PasswordLoginFormProps = {
  defaultEmail?: string;
  appOrigin: AppOrigin;
};

function EyeIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {open ? (
        <>
          <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
          <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
          <line x1="1" y1="1" x2="23" y2="23" />
        </>
      ) : (
        <>
          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 48 48" aria-hidden>
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"
      />
      <path
        fill="#FBBC05"
        d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

function ChevronRight() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

export function PasswordLoginForm({ defaultEmail, appOrigin }: PasswordLoginFormProps) {
  const [loading, setLoading] = useState(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const [loginData, setLoginData] = useState<CustomLoginResponse | undefined>();
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>('');

  useLoginComplete(loginData);

  const webUrl = import.meta.env.VITE_DT_WEB_URL ?? 'http://localhost:3000';

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (evt) => {
    evt.preventDefault();
    const { emailInput, passwordInput } = evt.target as HTMLFormElement & {
      emailInput: HTMLInputElement;
      passwordInput: HTMLInputElement;
    };
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    let hasError = false;

    if (!email) {
      setEmailError('El email es requerido');
      hasError = true;
    } else if (!EMAIL_RE.test(email)) {
      setEmailError('Email inválido');
      hasError = true;
    } else {
      setEmailError(null);
    }

    if (!password) {
      setPasswordError('La contraseña es requerida');
      hasError = true;
    } else if (password.length < 6) {
      setPasswordError('La contraseña debe tener al menos 6 caracteres');
      hasError = true;
    } else {
      setPasswordError(null);
    }

    if (hasError) return;

    setLoading(true);
    setServerError(null);
    try {
      const dtRes = await dtLogin(email, password, turnstileToken, appOrigin);
      clearPreviousSessionData();
      localStorage.setItem('dt_access_token', dtRes.dtToken);
      localStorage.setItem('dt_is_admin', String(dtRes.isAdmin === true));
      const data: CustomLoginResponse = {
        baseUrl: dtRes.homeserver,
        response: {
          access_token: dtRes.token,
          device_id: dtRes.deviceId,
          user_id: dtRes.userId,
        } as any,
      };
      setLoginData(data);
    } catch (err: any) {
      if (err.status === 401) setServerError('Email o contraseña incorrectos.');
      else if (err.status === 403) window.location.href = `${webUrl}/user?appOrigin=${appOrigin}`;
      else setServerError('Error al iniciar sesión. Intentá de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={css.Form} noValidate>
      {serverError && (
        <p className={css.ServerError} role="alert">
          {serverError}
        </p>
      )}

      {/* Email */}
      <div>
        <label
          htmlFor="dt-email"
          className={`${css.FieldBox} ${emailError ? css.FieldBoxError : ''}`}
          style={{ display: 'block' }}
        >
          <span className={css.FieldLabel}>Email</span>
          <input
            defaultValue={defaultEmail}
            id="dt-email"
            name="emailInput"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="tucorreo@email.com"
            className={css.FieldInput}
          />
        </label>
        {emailError && (
          <div className={css.FieldFoot}>
            <span className={css.FieldError}>{emailError}</span>
          </div>
        )}
      </div>

      {/* Contraseña */}
      <div>
        <div
          className={`${css.FieldBox} ${css.PasswordRow} ${passwordError ? css.FieldBoxError : ''}`}
        >
          <label htmlFor="dt-password" style={{ minWidth: 0, flex: 1 }}>
            <span className={css.FieldLabel}>Contraseña</span>
            <input
              id="dt-password"
              name="passwordInput"
              type={passwordVisible ? 'text' : 'password'}
              autoComplete="current-password"
              placeholder="Tu contraseña"
              className={css.FieldInput}
            />
          </label>
          <button
            type="button"
            onClick={() => setPasswordVisible(!passwordVisible)}
            className={css.EyeButton}
            aria-label={passwordVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            <EyeIcon open={passwordVisible} />
          </button>
        </div>
        <div className={css.FieldFoot}>
          <span className={css.FieldError}>{passwordError}</span>
          <a
            href={`${webUrl}/forgot-password?appOrigin=${appOrigin}`}
            className={css.AuthLink}
            style={{ marginLeft: 'auto', flexShrink: 0 }}
          >
            ¿Olvidaste tu contraseña?
          </a>
        </div>
      </div>

      <Turnstile
        siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY ?? ''}
        options={{ size: 'flexible', theme: 'light' }}
        onSuccess={setTurnstileToken}
        onError={() => setTurnstileToken('')}
        onExpire={() => setTurnstileToken('')}
      />

      <button type="submit" disabled={!turnstileToken || loading} className={css.PrimaryButton}>
        {loading ? (
          <>
            <span className={css.Spinner} aria-hidden />
            Ingresando…
          </>
        ) : (
          <>
            Ingresar
            <ChevronRight />
          </>
        )}
      </button>

      <div className={css.Divider}>
        <span className={css.DividerLine} />
        <span className={css.AuthDividerText}>o continuá con</span>
        <span className={css.DividerLine} />
      </div>

      <button
        type="button"
        className={css.OutlineButton}
        onClick={() => {
          window.location.href = `${
            import.meta.env.VITE_DT_API_URL
          }/auth/google?state=chat:${appOrigin}`;
        }}
      >
        <GoogleIcon />
        Continuar con Google
      </button>

      <p className={css.SignupLine}>
        ¿No tenés cuenta?{' '}
        <a href={`${webUrl}/register?appOrigin=${appOrigin}`} className={css.AuthLink}>
          Registrate
        </a>
      </p>
    </form>
  );
}
