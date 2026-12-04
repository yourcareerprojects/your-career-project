import { useCallback, useRef } from 'react';
import {
  putPuzzleJobSave,
  writePuzzleJobSaves,
} from './useCareerPuzzleQueries';
import {
  collectEscoEvaluations,
  coolSaveChanges,
  puzzleSaveKey,
} from '../utils/puzzleJobSaves';

/**
 * When PuzzleJOB ranking marks a role Cool, or clears that Cool, store the
 * same choice on the user save list. The ranking write itself stays on the
 * existing evaluation flow.
 */
export function useCoolRankingSaveSync({ flow, scopeId, simulationId }) {
  const baselineRef = useRef(null);
  const scopeRef = useRef('');
  const capturedRef = useRef(false);

  if (scopeRef.current !== scopeId) {
    scopeRef.current = scopeId || '';
    baselineRef.current = collectEscoEvaluations(flow);
    capturedRef.current = Boolean(flow);
  } else if (!capturedRef.current && flow) {
    baselineRef.current = collectEscoEvaluations(flow);
    capturedRef.current = true;
  }

  const noteCommittedFlow = useCallback((nextFlow) => {
    const nextMap = collectEscoEvaluations(nextFlow);
    const changes = coolSaveChanges(baselineRef.current, nextMap);
    baselineRef.current = nextMap;
    capturedRef.current = true;
    const simId = simulationId || undefined;
    for (const change of changes) {
      void putPuzzleJobSave({ ...change, simulationId: simId })
        .then((result) => {
          let saves = result?.saves || [];
          if (!change.saved) {
            const key = puzzleSaveKey(change.entityType, change.entityId);
            saves = saves.filter((row) => puzzleSaveKey(row?.entityType, row?.entityId) !== key);
          }
          writePuzzleJobSaves(saves);
        })
        .catch(() => {});
    }
  }, [simulationId]);

  const replaceBaseline = useCallback((nextFlow) => {
    baselineRef.current = collectEscoEvaluations(nextFlow);
    capturedRef.current = Boolean(nextFlow);
  }, []);

  return { noteCommittedFlow, replaceBaseline };
}
