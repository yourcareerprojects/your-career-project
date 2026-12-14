import { useAuth } from '../contexts/AuthContext';
import { useCareerIdentityQuery } from './useCareerIdentityQueries';
import { usePuzzleJobSavesQuery } from './useCareerPuzzleQueries';
import { useLastSimulationQuery } from './useProfileQueries';
import {
  isIdentityExplorationUnlockedBySimulation,
  puzzleJobSavesUnlockPostRankingAreas,
} from '../utils/identityExplorationSimulationUnlock';

/**
 * PuzzlePATH, PuzzleYOU coachings, and identity discovery open after the
 * simulation rankings are done, or after the person adds a role (or another
 * catalog item) to PuzzleJOB themselves.
 *
 * @param {{ enabled?: boolean }} [options]
 */
export function usePostRankingAreaUnlock({ enabled = true } = {}) {
  const { isAuthenticated } = useAuth();
  const active = enabled && isAuthenticated;
  const lastSimQuery = useLastSimulationQuery({ enabled: active });
  const savesQuery = usePuzzleJobSavesQuery({ enabled: active });
  const identityQuery = useCareerIdentityQuery({ enabled: active });

  const simulationUnlocked = isIdentityExplorationUnlockedBySimulation(lastSimQuery.data);
  const savesUnlocked = puzzleJobSavesUnlockPostRankingAreas(savesQuery.data);
  const stamped = Boolean(identityQuery.data?.explorationProgress?.accumulationUnlocked);
  const unlocked = simulationUnlocked || savesUnlocked || stamped;
  const known = !active || unlocked || (
    (lastSimQuery.isFetched || lastSimQuery.isError)
    && (savesQuery.isFetched || savesQuery.isError)
    && (identityQuery.isFetched || identityQuery.isError)
  );

  return {
    unlocked: Boolean(active && unlocked),
    known,
  };
}
