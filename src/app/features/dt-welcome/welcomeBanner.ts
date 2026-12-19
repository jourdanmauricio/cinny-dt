import { atom } from 'jotai';

// DT Dic-26: cartel "¡Bienvenida!" del Inicio de la recién aprobada. Vive solo en memoria:
// lo prende DtWelcomeFeature en su primer acceso y se va al recargar o volver a abrir la app.
export const dtWelcomeBannerAtom = atom(false);
