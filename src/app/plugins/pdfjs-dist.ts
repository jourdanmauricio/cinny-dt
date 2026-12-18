import { useCallback } from 'react';
import type * as PdfJsDist from 'pdfjs-dist';
import type { GetViewportParameters } from 'pdfjs-dist/types/src/display/api';
import { useAsyncCallback } from '../hooks/useAsyncCallback';
import { trimTrailingSlash } from '../utils/common';

export const usePdfJSLoader = () =>
  useAsyncCallback(
    useCallback(async () => {
      const pdf = await import('pdfjs-dist');
      pdf.GlobalWorkerOptions.workerSrc = `${trimTrailingSlash(
        import.meta.env.BASE_URL
      )}/pdf.worker.min.js`;
      return pdf;
    }, [])
  );

export const usePdfDocumentLoader = (pdfJS: typeof PdfJsDist | undefined, src: string) =>
  useAsyncCallback(
    useCallback(async () => {
      if (!pdfJS) {
        throw new Error('PdfJS is not loaded');
      }
      const doc = await pdfJS.getDocument(src).promise;
      return doc;
    }, [pdfJS, src])
  );

// DT (Dic-26): iOS no dibuja canvas de más de ~16,7 millones de píxeles
const MAX_CANVAS_PIXELS = 16_000_000;

export const createPage = async (
  doc: PdfJsDist.PDFDocumentProxy,
  pNo: number,
  opts: GetViewportParameters
): Promise<HTMLCanvasElement> => {
  const page = await doc.getPage(pNo);
  const pageViewport = page.getViewport(opts);
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');

  if (!context) throw new Error('failed to render page.');

  // DT (Dic-26): la página se dibuja a la resolución real de la pantalla (devicePixelRatio) y se
  // muestra al tamaño lógico. Antes se dibujaba al tamaño lógico y en el iPhone (3x) se estiraba:
  // se veía borroso.
  const area = pageViewport.width * pageViewport.height;
  const ratio = Math.min(window.devicePixelRatio || 1, Math.sqrt(MAX_CANVAS_PIXELS / area));
  const renderViewport = page.getViewport({ ...opts, scale: (opts.scale ?? 1) * ratio });

  canvas.width = Math.floor(renderViewport.width);
  canvas.height = Math.floor(renderViewport.height);
  canvas.style.width = `${Math.floor(pageViewport.width)}px`;
  canvas.style.height = `${Math.floor(pageViewport.height)}px`;

  page.render({
    canvasContext: context,
    viewport: renderViewport,
  });

  return canvas;
};
