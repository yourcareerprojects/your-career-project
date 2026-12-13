import { useLayoutEffect } from 'react';

const MAIN_SCROLL_SELECTOR = 'main.app-main';

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  // Leave scroll to the app. Otherwise mobile browsers reapply the offset
  // from the page you just left after a client-side route change.
  window.history.scrollRestoration = 'manual';
}

/** Put the document back at the top, including browsers that scroll `body` or `main`. */
export function scrollDocumentToTop() {
  const scrollingElement = document.scrollingElement || document.documentElement;
  if (scrollingElement) {
    scrollingElement.scrollTop = 0;
    scrollingElement.scrollLeft = 0;
  }
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.scrollTo(0, 0);

  const main = document.querySelector(MAIN_SCROLL_SELECTOR);
  if (main) {
    main.scrollTop = 0;
    main.scrollLeft = 0;
  }
}

/**
 * Reset scroll when `token` changes. When `ready` is true the full page is in the
 * document, so the reset also runs after paint and beats a restored mobile offset.
 */
export function useScrollDocumentToTop(token, ready = true) {
  useLayoutEffect(() => {
    scrollDocumentToTop();
    if (!ready) return undefined;

    let followUpFrame = 0;
    const frame = requestAnimationFrame(() => {
      scrollDocumentToTop();
      // Mobile Safari reapplies the previous page offset on a later task.
      followUpFrame = requestAnimationFrame(() => {
        scrollDocumentToTop();
      });
    });
    const timeout = window.setTimeout(scrollDocumentToTop, 0);
    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(followUpFrame);
      window.clearTimeout(timeout);
    };
  }, [token, ready]);
}
