import React, { useCallback, useEffect } from 'react';
import { Box, Scroll, Spinner, Text } from 'folds';
import {
  Outlet,
  generatePath,
  matchPath,
  useLocation,
  useNavigate,
  useParams,
} from 'react-router-dom';

import * as dtCss from './dt/dtAuth.css';
import { BrandHeader } from './dt/BrandHeader';
import {
  clientAllowedServer,
  clientDefaultServer,
  useClientConfig,
} from '../../hooks/useClientConfig';
import { AsyncStatus, useAsyncCallback } from '../../hooks/useAsyncCallback';
import { LOGIN_PATH, REGISTER_PATH, RESET_PASSWORD_PATH } from '../paths';
import { ServerPicker } from './ServerPicker';
import { AutoDiscoveryAction, autoDiscovery } from '../../cs-api';
import { SpecVersionsLoader } from '../../components/SpecVersionsLoader';
import { SpecVersionsProvider } from '../../hooks/useSpecVersions';
import { AutoDiscoveryInfoProvider } from '../../hooks/useAutoDiscoveryInfo';
import { AuthFlowsLoader } from '../../components/AuthFlowsLoader';
import { AuthFlowsProvider } from '../../hooks/useAuthFlows';
import { AuthServerProvider } from '../../hooks/useAuthServer';
import { tryDecodeURIComponent } from '../../utils/dom';

const currentAuthPath = (pathname: string): string => {
  if (matchPath(LOGIN_PATH, pathname)) {
    return LOGIN_PATH;
  }
  if (matchPath(RESET_PASSWORD_PATH, pathname)) {
    return RESET_PASSWORD_PATH;
  }
  if (matchPath(REGISTER_PATH, pathname)) {
    return REGISTER_PATH;
  }
  return LOGIN_PATH;
};

// DT (01/12/2026): mientras conecta con el servidor del chat (un instante), el encabezado de
// la marca y el estado, sobre el fondo rosa de las pantallas de entrada.
function AuthLayoutLoading({ message }: { message: string }) {
  return (
    <div className={dtCss.AuthColumn}>
      <BrandHeader size="md" />
      <Box justifyContent="Center" alignItems="Center" gap="200" className={dtCss.Status}>
        <Spinner size="100" variant="Secondary" />
        <span>{message}</span>
      </Box>
    </div>
  );
}

function AuthLayoutError({ message }: { message: string }) {
  return (
    <div className={dtCss.AuthColumn}>
      <BrandHeader size="md" />
      <p className={`${dtCss.Status} ${dtCss.StatusError}`}>{message}</p>
    </div>
  );
}

export function AuthLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const { server: urlEncodedServer } = useParams();

  const clientConfig = useClientConfig();

  const defaultServer = clientDefaultServer(clientConfig);
  let server: string = urlEncodedServer ? tryDecodeURIComponent(urlEncodedServer) : defaultServer;

  if (!clientAllowedServer(clientConfig, server)) {
    server = defaultServer;
  }

  const [discoveryState, discoverServer] = useAsyncCallback(
    useCallback(async (serverName: string) => {
      const response = await autoDiscovery(fetch, serverName);
      return {
        serverName,
        response,
      };
    }, [])
  );

  useEffect(() => {
    if (server) discoverServer(server);
  }, [discoverServer, server]);

  // if server is mismatches with path server, update path
  useEffect(() => {
    if (!urlEncodedServer || tryDecodeURIComponent(urlEncodedServer) !== server) {
      navigate(
        generatePath(currentAuthPath(location.pathname), {
          server: encodeURIComponent(server),
        }),
        { replace: true }
      );
    }
  }, [urlEncodedServer, navigate, location, server]);

  const selectServer = useCallback(
    (newServer: string) => {
      if (newServer === server) {
        if (discoveryState.status === AsyncStatus.Loading) return;
        discoverServer(server);
        return;
      }
      navigate(
        generatePath(currentAuthPath(location.pathname), { server: encodeURIComponent(newServer) })
      );
    },
    [navigate, location, discoveryState, server, discoverServer]
  );

  const [autoDiscoveryError, autoDiscoveryInfo] =
    discoveryState.status === AsyncStatus.Success ? discoveryState.data.response : [];

  return (
    // DT (01/12/2026): sin la tarjeta blanca: el selector y el login van directo sobre el
    // fondo rosa, como en la web. Cada pantalla arma su propio encabezado.
    <Scroll variant="Background" visibility="Hover" size="300" hideTrack>
      <div className={dtCss.Page}>
        {(clientConfig.allowCustomHomeservers ||
          (clientConfig.homeserverList ?? []).length > 1) && (
          <Box direction="Column" gap="100">
            <Text as="label" size="L400" priority="300">
              Homeserver
            </Text>
            <ServerPicker
              server={server}
              serverList={clientConfig.homeserverList ?? []}
              allowCustomServer={clientConfig.allowCustomHomeservers}
              onServerChange={selectServer}
            />
          </Box>
        )}

        {discoveryState.status === AsyncStatus.Loading && (
          <AuthLayoutLoading message="Conectando…" />
        )}
        {discoveryState.status === AsyncStatus.Error && (
          <AuthLayoutError message="No se pudo conectar con el servidor del chat. Intentá de nuevo en unos minutos." />
        )}
        {autoDiscoveryError?.action === AutoDiscoveryAction.FAIL_PROMPT && (
          <AuthLayoutError message="No se pudo conectar con el servidor del chat. Intentá de nuevo en unos minutos." />
        )}
        {autoDiscoveryError?.action === AutoDiscoveryAction.FAIL_ERROR && (
          <AuthLayoutError message="No se pudo conectar con el servidor del chat. Intentá de nuevo en unos minutos." />
        )}
        {discoveryState.status === AsyncStatus.Success && autoDiscoveryInfo && (
          <AuthServerProvider value={discoveryState.data.serverName}>
            <AutoDiscoveryInfoProvider value={autoDiscoveryInfo}>
              <SpecVersionsLoader
                baseUrl={autoDiscoveryInfo['m.homeserver'].base_url}
                fallback={() => <AuthLayoutLoading message="Conectando…" />}
                error={() => (
                  <AuthLayoutError message="El servidor del chat no responde en este momento. Intentá de nuevo en unos minutos." />
                )}
              >
                {(specVersions) => (
                  <SpecVersionsProvider value={specVersions}>
                    <AuthFlowsLoader
                      fallback={() => <AuthLayoutLoading message="Conectando…" />}
                      error={() => (
                        <AuthLayoutError message="El servidor del chat no responde en este momento. Intentá de nuevo en unos minutos." />
                      )}
                    >
                      {(authFlows) => (
                        <AuthFlowsProvider value={authFlows}>
                          <Outlet />
                        </AuthFlowsProvider>
                      )}
                    </AuthFlowsLoader>
                  </SpecVersionsProvider>
                )}
              </SpecVersionsLoader>
            </AutoDiscoveryInfoProvider>
          </AuthServerProvider>
        )}
      </div>
    </Scroll>
  );
}
