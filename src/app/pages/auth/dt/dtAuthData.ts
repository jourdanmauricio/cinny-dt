import { useQuery } from '@tanstack/react-query';

// Datos públicos de dt-api para el selector de app (los mismos que usa la web): link de
// Telegram y preguntas frecuentes. El contador sale de useCommunityStats.

export type AppOrigin = 'sugo' | 'contigo';

export const APP_OPTIONS: AppOrigin[] = ['sugo', 'contigo'];

export const APP_LABEL: Record<AppOrigin, string> = { sugo: 'Sugo', contigo: 'Contigo' };

export const APP_DESCRIPTION: Record<AppOrigin, string> = {
  sugo: 'App de mensajería para generar ingresos desde casa con usuarios latinos 🇲🇽',
  contigo: 'App de mensajería para generar ingresos desde casa con usuarios de Estados Unidos 🇺🇸',
};

export type PublicFaq = { id: string; question: string; answer: string };

const getJson = async <T>(path: string): Promise<T> => {
  const res = await fetch(`${import.meta.env.VITE_DT_API_URL}${path}`);
  if (!res.ok) throw new Error(`${path}: ${res.status}`);
  return res.json();
};

// Si dt-api no responde, cada bloque simplemente no se muestra (igual que en la web).
const QUERY_OPTS = { staleTime: 5 * 60 * 1000, refetchOnWindowFocus: false, retry: 1 } as const;

export const usePublicSettings = () =>
  useQuery({
    queryKey: ['dt', 'settings', 'public'],
    queryFn: () => getJson<{ telegramSupportUrl?: string | null }>('/settings/public'),
    ...QUERY_OPTS,
  }).data;

export const usePublicFaqs = () =>
  useQuery({
    queryKey: ['dt', 'faqs', 'public'],
    queryFn: () => getJson<Partial<Record<AppOrigin, PublicFaq[]>>>('/faqs/public'),
    ...QUERY_OPTS,
  }).data;
