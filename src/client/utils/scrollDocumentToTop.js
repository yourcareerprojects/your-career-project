import { useLayoutEffect } from 'react';

const MAIN_SCROLL_SELECTOR = 'main.app-main';

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  // Leave scroll to the app. Otherwise mobile browsers reapply the offset
  // from the page you just left after a client-side route change.
  window.history.scrollRestoration = 'manual';
}

const ROLE_VOTE_SCROLLPORT_SELECTOR = '[data-role-vote-scrollport]';

function resetElementScroll(element) {
  if (!element) return;
  element.scrollTop = 0;
  element.scrollLeft = 0;
}

/**
 * Role voting scrolls either the page or a dialog sheet. After Cool / Don't know / Uncool,
 * put that viewport back at the top so the next role starts at its title.
 * @param {Element | null | undefined} fromEl element inside the voting view (the role card)
 */
export function scrollRoleVoteViewToTop(fromEl) {
  const port = fromEl?.closest?.(ROLE_VOTE_SCROLLPORT_SELECTOR) || null;
  if (port) {
    resetElementScroll(port);
    const paper = port.closest?.('.MuiDialog-paper');
    if (paper && paper !== port) resetElementScroll(paper);
    return;
  }
  scrollDocumentToTop();
}

/**
 * Repeat the reset after paint. Replacing the voted role changes the page height, and
 * browsers then re-anchor the scroll position on the rating buttons.
 * @param {Element | null | undefined} fromEl
 */
export function scheduleScrollRoleVoteViewToTop(fromEl) {
  const port = fromEl?.closest?.(ROLE_VOTE_SCROLLPORT_SELECTOR) || null;
  const run = () => {
    if (port) {
      if (!port.isConnected) return;
      scrollRoleVoteViewToTop(port);
      return;
    }
    scrollDocumentToTop();
  };

  run();
  requestAnimationFrame(() => {
    run();
    requestAnimationFrame(run);
  });
  window.setTimeout(run, 0);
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
