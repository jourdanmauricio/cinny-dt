import { createClient, MatrixClient, IndexedDBStore, Filter } from 'matrix-js-sdk';

// DT: exclude membership events from timeline pagination — broadcast rooms have
// hundreds of join/invite events that block reaching actual messages
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(Filter.LAZY_LOADING_MESSAGES_FILTER as any).not_types = ['m.room.member'];

// DT: E2E deshabilitado — salas son broadcast/admin, tokens sin device_id vinculado causan error 400 en key upload
// import { IndexedDBCryptoStore } from 'matrix-js-sdk';
// import { cryptoCallbacks } from './secretStorageKeys';
import { clearNavToActivePathStore } from '../app/state/navToActivePath';
import { pushSessionToSW } from '../sw-session';
import { disablePush } from '../app/features/dt-push/pushNotifications';
import { isDtAdminSession } from '../app/features/dt-archive/archivedDms';

type Session = {
  baseUrl: string;
  accessToken: string;
  userId: string;
  deviceId: string;
};

export const initClient = async (session: Session): Promise<MatrixClient> => {
  const indexedDBStore = new IndexedDBStore({
    indexedDB: global.indexedDB,
    localStorage: global.localStorage,
    dbName: 'web-sync-store',
  });

  // DT: E2E deshabilitado — no se crea cryptoStore ni se inicializa Rust crypto
  // const legacyCryptoStore = new IndexedDBCryptoStore(global.indexedDB, 'crypto-store');

  const mx = createClient({
    baseUrl: session.baseUrl,
    accessToken: session.accessToken,
    userId: session.userId,
    store: indexedDBStore,
    // DT: cryptoStore, cryptoCallbacks y verificationMethods eliminados para deshabilitar E2E
    // cryptoStore: legacyCryptoStore,
    deviceId: session.deviceId,
    timelineSupport: true,
    // cryptoCallbacks: cryptoCallbacks as any,
    // verificationMethods: ['m.sas.v1'],
  });

  await indexedDBStore.startup();
  // DT: initRustCrypto omitido — dispara el upload de claves que falla con 400 sin device_id vinculado
  // await mx.initRustCrypto();

  mx.setMaxListeners(50);

  return mx;
};

export const startClient = async (mx: MatrixClient) => {
  await mx.startClient({
    lazyLoadMembers: true,
  });
};

export const clearCacheAndReload = async (mx: MatrixClient) => {
  mx.stopClient();
  clearNavToActivePathStore(mx.getSafeUserId());
  await mx.store.deleteAllData();
  window.location.reload();
};

// DT: al salir, la usuaria pasa por la web para cerrar también su sesión de ahí (cookie de
// otro subdominio, Cinny no la puede borrar) y la web la devuelve a este selector. Si no, la
// web la seguía mandando al chat con su cuenta. Las admins no: su panel sigue abierto en la
// otra pestaña y lo cierran desde ahí. Se lee antes de limpiar el localStorage.
const leaveAfterLogout = (wasAdmin: boolean) => {
  const webUrl = import.meta.env.VITE_DT_WEB_URL;
  if (!wasAdmin && webUrl) window.location.replace(`${webUrl}/salir`);
  else window.location.reload();
};

export const logoutClient = async (mx: MatrixClient) => {
  const wasAdmin = isDtAdminSession();
  pushSessionToSW();
  // DT: baja de notificaciones de este dispositivo, antes de invalidar el token
  await disablePush(mx);
  mx.stopClient();
  try {
    await mx.logout();
  } catch {
    // ignore if failed to logout
  }
  await mx.clearStores();
  window.localStorage.clear();
  leaveAfterLogout(wasAdmin);
};

export const clearLoginData = async () => {
  const wasAdmin = isDtAdminSession();
  const dbs = await window.indexedDB.databases();

  dbs.forEach((idbInfo) => {
    const { name } = idbInfo;
    if (name) {
      window.indexedDB.deleteDatabase(name);
    }
  });

  window.localStorage.clear();
  leaveAfterLogout(wasAdmin);
};
