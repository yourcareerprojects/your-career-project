import { useLayoutEffect } from 'react';

/** Put the document back at the top, including browsers that scroll `body` instead of the window. */
export function scrollDocumentToTop() {
  const scrollingElement = document.scrollingElement || document.documentElement;
  if (scrollingElement) scrollingElement.scrollTop = 0;
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.scrollTo(0, 0);
}

/**
 * Reset scroll when `token` changes. When `ready` is true the full page is in the
 * document, so the reset also runs after paint and beats a restored mobile offset.
 */
export function useScrollDocumentToTop(token, ready = true) {
  useLayoutEffect(() => {
    scrollDocumentToTop();
    if (!ready) return undefined;
    const frame = requestAnimationFrame(() => {
      scrollDocumentToTop();
    });
    return () => cancelAnimationFrame(frame);
  }, [token, ready]);
}
