import { useMutation, useQuery } from 'react-query';
import { useEffect, useMemo, useRef, useState } from 'react';
import { queryClient } from '../queryClient';
import { baseUILanguage, patchLastSimulationQueryEvaluationFlow } from './useProfileQueries';
import { invalidateCareerIdentityQueries } from './useCareerIdentityQueries';
import { puzzleSaveKey, puzzleWorkspaceWithSaves } from '../utils/puzzleJobSaves';

export const careerPuzzleQueryKey = ['career-puzzle'];

export function getCareerPuzzleQueryKeyFull(lang) {
  const resolved =
    lang != null && String(lang).trim() !== ''
      ? String(lang).toLowerCase().split('-')[0]
      : baseUILanguage();
  return [...careerPuzzleQueryKey, resolved];
}

function authHeaders() {
  const token = localStorage.getItem('token');
  if (!token) throw new Error('Not authenticated');
  return { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
}

async function parseJson(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || data.error || 'Request failed');
    error.status = response.status;
    if (data.code) error.code = data.code;
    throw error;
  }
  return data;
}

export async function fetchCareerPuzzle() {
  const lang = baseUILanguage();
  const response = await fetch(`/api/career-puzzle?lang=${encodeURIComponent(lang)}`, {
    headers: authHeaders(),
  });
  const data = await parseJson(response);
  return data.puzzle;
}

export function nextStepPagesKey(pages = {}) {
  return Object.entries(pages)
    .filter(([, offset]) => Number(offset) > 0)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([category, offset]) => `${category}:${Math.floor(Number(offset))}`)
    .join(',');
}

export async function fetchPuzzleNextSteps(pathId, pages = {}) {
  const params = new URLSearchParams();
  if (pathId) params.set('pathId', pathId);
  const pagesKey = nextStepPagesKey(pages);
  if (pagesKey) params.set('pages', pagesKey);
  const qs = params.toString();
  const response = await fetch(`/api/career-puzzle/next-steps${qs ? `?${qs}` : ''}`, {
    headers: authHeaders(),
  });
  return parseJson(response);
}

export async function appendPuzzlePiece({ pieceId, pathId, credential, placement }) {
  const response = await fetch('/api/career-puzzle/pieces', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({
      pieceId,
      pathId,
      credential,
      ...(placement === 'gap' ? { placement: 'gap' } : {}),
    }),
  });
  const data = await parseJson(response);
  return data.puzzle;
}

export async function undoPuzzleTip({ pathId } = {}) {
  const params = new URLSearchParams();
  if (pathId) params.set('pathId', pathId);
  const qs = params.toString();
  const response = await fetch(`/api/career-puzzle/pieces/tip${qs ? `?${qs}` : ''}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  const data = await parseJson(response);
  return data.puzzle;
}

export async function updatePuzzlePath({ pathId, title, isFavorite, setActive }) {
  const response = await fetch(`/api/career-puzzle/paths/${encodeURIComponent(pathId)}`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ title, isFavorite, setActive }),
  });
  const data = await parseJson(response);
  return data.puzzle;
}

export async function updatePuzzlePathNode({
  pathId,
  instanceId,
  category,
  title,
  shortDescription,
  endDate,
  endpoint,
  credential,
  removeFollowing,
}) {
  const response = await fetch(
    `/api/career-puzzle/paths/${encodeURIComponent(pathId)}/nodes/${encodeURIComponent(instanceId)}`,
    {
      method: 'PATCH',
      headers: authHeaders(),
      body: JSON.stringify({
        category,
        title,
        shortDescription,
        endDate,
        endpoint,
        credential,
        removeFollowing,
      }),
    }
  );
  const data = await parseJson(response);
  return data.puzzle;
}

export async function appendLockedPuzzleNode({
  pathId,
  category,
  title,
  shortDescription,
  endDate,
  endpoint,
  credential,
}) {
  const response = await fetch(
    `/api/career-puzzle/paths/${encodeURIComponent(pathId)}/nodes/locked`,
    {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ category, title, shortDescription, endDate, endpoint, credential }),
    }
  );
  const data = await parseJson(response);
  return data.puzzle;
}

export async function deleteLockedPuzzleNode({ pathId, instanceId }) {
  const response = await fetch(
    `/api/career-puzzle/paths/${encodeURIComponent(pathId)}/nodes/${encodeURIComponent(instanceId)}`,
    {
      method: 'DELETE',
      headers: authHeaders(),
    }
  );
  const data = await parseJson(response);
  return data.puzzle;
}

export async function savePuzzlePathAndReset({ pathId, title }) {
  const response = await fetch('/api/career-puzzle/paths/save', {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify({ pathId, title }),
  });
  const data = await parseJson(response);
  return data.puzzle;
}

export async function beginPuzzleEditSession(pathId) {
  const response = await fetch(
    `/api/career-puzzle/paths/${encodeURIComponent(pathId)}/edit-session`,
    {
      method: 'POST',
      headers: authHeaders(),
    }
  );
  const data = await parseJson(response);
  return data.puzzle;
}

export async function commitPuzzleEditSession({ pathId, mode, title }) {
  const response = await fetch(
    `/api/career-puzzle/paths/${encodeURIComponent(pathId)}/edit-session/commit`,
    {
      method: 'POST',
      headers: authHeaders(),
      body: JSON.stringify({ mode, title }),
    }
  );
  return parseJson(response);
}

export async function discardPuzzleEditSession(pathId) {
  const response = await fetch(
    `/api/career-puzzle/paths/${encodeURIComponent(pathId)}/edit-session`,
    {
      method: 'DELETE',
      headers: authHeaders(),
    }
  );
  const data = await parseJson(response);
  return data.puzzle;
}

export async function ensurePuzzleDraftPath() {
  const response = await fetch('/api/career-puzzle/paths/ensure-draft', {
    method: 'POST',
    headers: authHeaders(),
  });
  const data = await parseJson(response);
  return data.puzzle;
}

export async function fetchPuzzlePieceSearch({ pathId, q, category, domain, offset }) {
  const params = new URLSearchParams();
  params.set('q', q || '');
  params.set('category', category);
  params.set('lang', baseUILanguage());
  if (pathId) params.set('pathId', pathId);
  if (domain) params.set('domain', domain);
  if (offset) params.set('offset', String(offset));
  const response = await fetch(`/api/career-puzzle/piece-search?${params.toString()}`, {
    headers: authHeaders(),
  });
  return parseJson(response);
}

export function usePuzzlePieceSearchQuery(pathId, options = {}) {
  const {
    q = '',
    category = '',
    domain = '',
    offset = 0,
    pathShape = '',
    enabled = true,
  } = options;
  const query = String(q || '').trim();
  const industry = String(domain || '').trim();
  const page = Math.max(0, Number(offset) || 0);
  return useQuery(
    ['career-puzzle', 'piece-search', pathId || 'active', query, category, industry, page, pathShape],
    () => fetchPuzzlePieceSearch({
      pathId,
      q: query,
      category,
      domain: industry,
      offset: page,
    }),
    {
      enabled: Boolean(
        enabled && pathId && category && (query.length >= 2 || industry)
      ),
      staleTime: 15 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    }
  );
}

export async function fetchPuzzlePieceDetail(pieceId) {
  const response = await fetch(`/api/career-puzzle/pieces/${encodeURIComponent(pieceId)}`, {
    headers: authHeaders(),
  });
  return parseJson(response);
}

export function useCareerPuzzleQuery(options = {}) {
  const { enabled = true } = options;
  const lang = baseUILanguage();
  const query = useQuery(getCareerPuzzleQueryKeyFull(lang), fetchCareerPuzzle, {
    enabled,
    staleTime: 60 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });
  // A Cool save can mark this query successful before any workspace exists.
  // That result stays fresh for staleTime, so PuzzlePATH shows "path not found"
  // until a full reload. Refetch once and keep the screen in a loading state.
  const gaveUpRef = useRef(false);
  const [gaveUp, setGaveUp] = useState(false);
  const workspaceUnset = Boolean(query.isSuccess && query.data == null);
  useEffect(() => {
    if (!enabled || gaveUpRef.current || !workspaceUnset || query.isFetching) return undefined;
    gaveUpRef.current = true;
    query.refetch().then((result) => {
      if (result?.data == null) setGaveUp(true);
    }).catch(() => {
      setGaveUp(true);
    });
    return undefined;
  }, [enabled, workspaceUnset, query.isFetching, query.refetch]);

  if (!enabled || !workspaceUnset || gaveUp) return query;
  return {
    ...query,
    isLoading: true,
    isSuccess: false,
    isIdle: false,
  };
}

export function usePuzzleNextStepsQuery(pathId, options = {}) {
  const { enabled = true, pages = {}, pathShape = '' } = options;
  const pagesKey = nextStepPagesKey(pages);
  return useQuery(
    ['career-puzzle', 'next-steps', pathId || 'active', pagesKey, pathShape],
    () => fetchPuzzleNextSteps(pathId, pages),
    {
      enabled,
      staleTime: 30 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
      keepPreviousData: true,
    }
  );
}

function setPuzzleCache(puzzle) {
  const storedSaves = queryClient.getQueryData(puzzleJobSavesQueryKey);
  queryClient.setQueryData(getCareerPuzzleQueryKeyFull(), (current) => (
    puzzleWorkspaceWithSaves(puzzle, current?.saves, storedSaves)
  ));
  // Drop stale next-step options so category chips/options refetch against the new path tip.
  queryClient.removeQueries(['career-puzzle', 'next-steps']);
  queryClient.removeQueries(['career-puzzle', 'piece-search']);
}

export function useAppendPuzzlePieceMutation() {
  return useMutation(appendPuzzlePiece, {
    onSuccess: (puzzle) => setPuzzleCache(puzzle),
  });
}

export function useUndoPuzzleTipMutation() {
  return useMutation(undoPuzzleTip, {
    onSuccess: (puzzle) => setPuzzleCache(puzzle),
  });
}

export function useUpdatePuzzlePathMutation() {
  return useMutation(updatePuzzlePath, {
    onSuccess: (puzzle) => setPuzzleCache(puzzle),
  });
}

export function useUpdatePuzzlePathNodeMutation() {
  return useMutation(updatePuzzlePathNode, {
    onSuccess: (puzzle) => setPuzzleCache(puzzle),
  });
}

export function useAppendLockedPuzzleNodeMutation() {
  return useMutation(appendLockedPuzzleNode, {
    onSuccess: (puzzle) => setPuzzleCache(puzzle),
  });
}

export function useDeleteLockedPuzzleNodeMutation() {
  return useMutation(deleteLockedPuzzleNode, {
    onSuccess: (puzzle) => setPuzzleCache(puzzle),
  });
}

export function useSavePuzzlePathAndResetMutation() {
  return useMutation(savePuzzlePathAndReset, {
    onSuccess: (puzzle) => setPuzzleCache(puzzle),
  });
}

export function useBeginPuzzleEditSessionMutation() {
  return useMutation(beginPuzzleEditSession, {
    onSuccess: (puzzle) => setPuzzleCache(puzzle),
  });
}

export function useCommitPuzzleEditSessionMutation() {
  return useMutation(commitPuzzleEditSession, {
    onSuccess: (result) => setPuzzleCache(result.puzzle),
  });
}

export function useDiscardPuzzleEditSessionMutation() {
  return useMutation(discardPuzzleEditSession, {
    onSuccess: (puzzle) => setPuzzleCache(puzzle),
  });
}

export function useEnsurePuzzleDraftMutation() {
  return useMutation(ensurePuzzleDraftPath, {
    onSuccess: (puzzle) => setPuzzleCache(puzzle),
  });
}

/** Favorite paths from the career puzzle workspace, newest first. */
export function useSavedCareerPathsQuery(options = {}) {
  const puzzleQuery = useCareerPuzzleQuery(options);
  const savedPaths = useMemo(() => {
    const paths = Array.isArray(puzzleQuery.data?.paths) ? puzzleQuery.data.paths : [];
    return paths
      .filter((path) => Boolean(path?.isFavorite))
      .slice()
      .sort((a, b) => {
        const aTime = new Date(a.updatedAt || a.createdAt || 0).getTime();
        const bTime = new Date(b.updatedAt || b.createdAt || 0).getTime();
        return bTime - aTime;
      });
  }, [puzzleQuery.data?.paths]);

  return {
    ...puzzleQuery,
    data: savedPaths,
  };
}

/** Build a short default title from the tip (last) node of a path. */
export function deriveCareerPathTitle(path, lang, fallback = '') {
  const nodes = Array.isArray(path?.nodes) ? path.nodes : [];
  const tip = nodes.length ? nodes[nodes.length - 1] : null;
  const fromSnapshot = localizedPuzzleText(tip?.snapshot?.title, lang);
  const fromPiece = localizedPuzzleText(tip?.piece?.title, lang);
  return fromSnapshot || fromPiece || fallback || '';
}

export function usePuzzlePieceDetailQuery(pieceId, options = {}) {
  const { enabled = true } = options;
  return useQuery(
    ['career-puzzle', 'piece', pieceId],
    () => fetchPuzzlePieceDetail(pieceId),
    {
      enabled: Boolean(pieceId) && enabled,
      staleTime: 5 * 60 * 1000,
      retry: 1,
      refetchOnWindowFocus: false,
    }
  );
}

export function localizedPuzzleText(localized, lang) {
  if (!localized || typeof localized !== 'object') return '';
  const code = String(lang || 'en').toLowerCase().split('-')[0];
  return localized[code] || localized.en || localized.de || '';
}

export const puzzleJobSavesQueryKey = ['puzzle-job-saves'];

function titleSnapshot(title) {
  if (typeof title === 'string') return { en: title, de: null };
  if (title && typeof title === 'object') {
    return {
      en: typeof title.en === 'string' ? title.en : '',
      de: typeof title.de === 'string' ? title.de : null,
    };
  }
  return { en: '', de: null };
}

export function writePuzzleJobSaves(saves) {
  const next = Array.isArray(saves) ? saves : [];
  queryClient.setQueryData(puzzleJobSavesQueryKey, next);
  const puzzleKey = getCareerPuzzleQueryKeyFull();
  const current = queryClient.getQueryData(puzzleKey);
  // Leave an unfetched workspace alone. Writing `undefined` marks the query
  // successful, and PuzzlePATH then treats the missing path as "not found".
  if (!current || typeof current !== 'object') return;
  queryClient.setQueryData(puzzleKey, { ...current, saves: next });
}

/** Show overview cards before the save requests return. */
export function stagePuzzleJobSaves(inputs) {
  const list = Array.isArray(inputs) ? inputs : [];
  if (!list.length) return;
  const current = queryClient.getQueryData(puzzleJobSavesQueryKey);
  const puzzle = queryClient.getQueryData(getCareerPuzzleQueryKeyFull());
  let next = Array.isArray(current) ? current : (Array.isArray(puzzle?.saves) ? puzzle.saves : []);
  for (const input of list) {
    next = optimisticSaves(next, input);
  }
  writePuzzleJobSaves(next);
}

function optimisticSaves(current, input) {
  const list = Array.isArray(current) ? current : [];
  const key = puzzleSaveKey(input.entityType, input.entityId);
  const previous = list.find((row) => puzzleSaveKey(row?.entityType, row?.entityId) === key);
  const without = list.filter((row) => puzzleSaveKey(row?.entityType, row?.entityId) !== key);
  if (!input.saved) return without;
  const origin = input.origin === 'manual' || previous?.origin === 'manual' ? 'manual' : undefined;
  return [
    ...without,
    {
      entityType: input.entityType,
      entityId: input.entityId,
      careerPathId: input.careerPathId || previous?.careerPathId || null,
      title: titleSnapshot(input.title || previous?.title),
      category: input.category || previous?.category || (input.entityType === 'role' ? 'occupation' : ''),
      degreeLevel: input.degreeLevel || previous?.degreeLevel || null,
      userEvaluation: input.userEvaluation || previous?.userEvaluation || 'keep',
      savedAt: new Date().toISOString(),
      ...(origin ? { origin } : {}),
    },
  ];
}

export async function fetchPuzzleJobSaves() {
  const response = await fetch('/api/career-puzzle/saves', {
    headers: authHeaders(),
  });
  const data = await parseJson(response);
  return data.saves || [];
}

export async function putPuzzleJobSave(input) {
  const response = await fetch('/api/career-puzzle/saves', {
    method: 'PUT',
    headers: authHeaders(),
    body: JSON.stringify(input),
  });
  return parseJson(response);
}

export function usePuzzleJobSavesQuery(options = {}) {
  const { enabled = true } = options;
  return useQuery(puzzleJobSavesQueryKey, fetchPuzzleJobSaves, {
    enabled,
    staleTime: 30 * 1000,
    retry: 1,
    refetchOnWindowFocus: false,
  });
}

export function useSetPuzzleJobSaveMutation() {
  return useMutation(putPuzzleJobSave, {
    onMutate: async (input) => {
      await queryClient.cancelQueries(puzzleJobSavesQueryKey);
      const puzzleKey = getCareerPuzzleQueryKeyFull();
      const previousSaves = queryClient.getQueryData(puzzleJobSavesQueryKey);
      const previousPuzzle = queryClient.getQueryData(puzzleKey);
      const base = Array.isArray(previousSaves) ? previousSaves : (previousPuzzle?.saves || []);
      writePuzzleJobSaves(optimisticSaves(base, input));
      return { previousSaves, previousPuzzle, puzzleKey };
    },
    onError: (_error, _input, context) => {
      if (!context) return;
      if (Array.isArray(context.previousSaves)) {
        queryClient.setQueryData(puzzleJobSavesQueryKey, context.previousSaves);
      } else {
        queryClient.removeQueries(puzzleJobSavesQueryKey);
      }
      if (context.puzzleKey && context.previousPuzzle) {
        queryClient.setQueryData(context.puzzleKey, context.previousPuzzle);
      }
    },
    onSuccess: (result, input) => {
      let saves = result?.saves || [];
      if (input?.saved === false) {
        const key = puzzleSaveKey(input.entityType, input.entityId);
        saves = saves.filter((row) => puzzleSaveKey(row?.entityType, row?.entityId) !== key);
      }
      writePuzzleJobSaves(saves);
      if (result?.rankingSync?.patchedLast && result.rankingSync.evaluationFlow) {
        patchLastSimulationQueryEvaluationFlow(result.rankingSync.evaluationFlow);
      }
      // Ranking Cool marks stay on the overview. They do not start new proposals.
      invalidateCareerIdentityQueries({
        watchExploration: input?.fromRanking !== true,
      });
    },
  });
}
