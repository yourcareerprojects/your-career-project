import { useEffect } from 'react';
import { queryClient } from '../queryClient';
import { baseUILanguage } from './useProfileQueries';
import { fetchExplorationSessionById } from '../utils/identityExplorationWatcher';
import { warmExplorationDiscoverRoles } from '../utils/explorationRoleEvaluation';

function explorationJobsKey(session) {
  const jobs = Array.isArray(session?.explorationJobs) ? session.explorationJobs : [];
  return jobs
    .map((job, index) => `${job?.careerPathId || ''}:${job?.escoId || ''}:${index}`)
    .join('|');
}

/**
 * Prime the Discover popup while the unlocked-roles card is on screen.
 * Seeds the session query and loads lean occupation cards plus the first role-fit explanation.
 */
export function useWarmExplorationDiscoverRoles(notification, latest, { enabled = true } = {}) {
  const lang = baseUILanguage();
  const sessionId = notification?.hasUnreadExploration && notification?.sessionId
    ? String(notification.sessionId)
    : '';
  const latestSession = latest?.session || null;
  const latestId = latestSession?._id || latestSession?.id
    ? String(latestSession._id || latestSession.id)
    : '';
  const sessionMatches = Boolean(sessionId) && latestId === sessionId;
  const warmKey = sessionMatches
    ? `${sessionId}|${lang}|${explorationJobsKey(latestSession)}|${latestSession?.rankingProgress?.updatedAt || ''}`
    : `${sessionId}|${lang}|pending`;

  useEffect(() => {
    if (!enabled || !sessionId) return undefined;
    let cancelled = false;
    const sessionFromLatest = sessionMatches ? latestSession : null;

    (async () => {
      const queryKey = ['career-identity', 'exploration', sessionId];
      let session = sessionFromLatest;
      if (!session?.explorationJobs?.length) {
        const cached = queryClient.getQueryData(queryKey);
        if (Array.isArray(cached?.explorationJobs) && cached.explorationJobs.length) {
          session = cached;
        } else {
          try {
            await queryClient.prefetchQuery(
              queryKey,
              () => fetchExplorationSessionById(sessionId),
              { staleTime: 60 * 1000 }
            );
          } catch {
            return;
          }
          if (cancelled) return;
          session = queryClient.getQueryData(queryKey);
        }
      } else if (!queryClient.getQueryData(queryKey)) {
        queryClient.setQueryData(queryKey, session);
      }

      if (cancelled || !Array.isArray(session?.explorationJobs) || !session.explorationJobs.length) {
        return;
      }

      try {
        await warmExplorationDiscoverRoles(session.explorationJobs, {
          sessionId,
          lang,
          rankingProgress: session.rankingProgress,
        });
      } catch {
        /* The dialog retries the occupation batch if this warm-up fails. */
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [enabled, sessionId, warmKey, lang, sessionMatches, latestSession]);
}
