import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import { useTranslation } from 'react-i18next';
import { useDebounce } from '../../hooks/useDebounce';
import { useExploreSearch } from '../../hooks/useExploreSearch';
import {
  usePuzzleJobSavesQuery,
  useSetPuzzleJobSaveMutation,
} from '../../hooks/useCareerPuzzleQueries';
import { degreeLevelLabel, titleWithDegree } from '../careerPuzzle/studyProgramTitle';
import { getCategoryColors, rankingPuzzleCategory } from '../careerPuzzle/puzzleVisuals';
import {
  applyManualRoleGroups,
  puzzleJobBoardMembership,
  puzzleSaveKey,
  roleEscoFromRankedRow,
} from '../../utils/puzzleJobSaves';
import { buildCombinedRankedRows } from '../../utils/simulationRoleRanking';
import { PUZZLE_JOB_OVERVIEW_LIMIT } from '../../../constants/puzzleJobOverview';
import MissingRoleReport from '../pages/MissingRoleReport';

const EXPLORE_TYPES = ['role', 'schoolform', 'apprenticeship', 'studyProgram'];
const TYPE_OPTIONS = ['all', ...EXPLORE_TYPES];
const RESULT_PAGE_SIZE = 10;

function catalogCategory(entityType) {
  if (entityType === 'studyProgram') return 'university';
  if (entityType === 'apprenticeship') return 'apprenticeship';
  if (entityType === 'schoolform') return 'school';
  return 'occupation';
}

function resultTitle(result, t) {
  const name = result?.title || '';
  if (result?.entityType !== 'studyProgram') return name;
  return titleWithDegree(name, degreeLevelLabel(t, result.degreeLevel));
}

/**
 * Search the catalog and add a role, school form, apprenticeship, or study program to Cool.
 * @param {{
 *   evaluationFlow?: object|null,
 *   overviewVisible?: boolean,
 *   onMoveRankedToCool?: (rows: object[]) => void,
 *   onRestoreRemovedRole?: (escoId: string) => void,
 * }} props
 */
export default function AddToPuzzleJob({
  evaluationFlow = null,
  overviewVisible = false,
  onMoveRankedToCool,
  onRestoreRemovedRole,
}) {
  const { t } = useTranslation('dashboard');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [notice, setNotice] = useState('');
  const [saveError, setSaveError] = useState('');
  const [serverLimit, setServerLimit] = useState(false);
  const [missingRoleFormOpen, setMissingRoleFormOpen] = useState(false);
  const [visibleState, setVisibleState] = useState({ key: '', count: RESULT_PAGE_SIZE });
  const debouncedQuery = useDebounce(query, 300);
  const searchText = query.trim() === '' ? '' : debouncedQuery;
  const trimmed = String(searchText || '').trim();
  const selectedType = EXPLORE_TYPES.includes(typeFilter) ? typeFilter : null;
  const searchQuery = useExploreSearch(searchText, { type: selectedType, enabled: open });
  const savesQuery = usePuzzleJobSavesQuery();
  const saveMutation = useSetPuzzleJobSaveMutation();

  const rankedRows = useMemo(() => (
    overviewVisible
      ? applyManualRoleGroups(buildCombinedRankedRows(evaluationFlow), savesQuery.data)
      : []
  ), [overviewVisible, evaluationFlow, savesQuery.data]);
  const membership = useMemo(() => puzzleJobBoardMembership({
    saves: savesQuery.data,
    rankedRows,
    includeRanked: overviewVisible,
  }), [savesQuery.data, rankedRows, overviewVisible]);
  const overviewFull = serverLimit || membership.size >= PUZZLE_JOB_OVERVIEW_LIMIT;

  const hasActiveSearch = trimmed.length >= 2;
  const showMinLengthHint = query.trim().length > 0 && trimmed.length < 2;
  const results = hasActiveSearch ? (searchQuery.data ?? []) : [];
  const searchKey = `${trimmed}|${typeFilter}`;
  const visibleCount = visibleState.key === searchKey ? visibleState.count : RESULT_PAGE_SIZE;
  const visibleResults = results.slice(0, visibleCount);
  const hasMoreResults = !searchQuery.isPreviousData && results.length > visibleResults.length;
  const showEmpty = hasActiveSearch
    && !searchQuery.isLoading
    && !searchQuery.isFetching
    && !searchQuery.isError
    && results.length === 0;
  const pendingKey = saveMutation.isLoading
    ? puzzleSaveKey(saveMutation.variables?.entityType, saveMutation.variables?.entityId)
    : '';

  const emptyCopy = selectedType === 'role'
    ? { title: t('roleSearch.emptyTitle'), subtitle: t('roleSearch.emptySubtitle') }
    : selectedType === 'schoolform'
      ? { title: t('roleSearch.emptySchoolTitle'), subtitle: t('roleSearch.emptySchoolSubtitle') }
      : selectedType === 'apprenticeship'
        ? { title: t('roleSearch.emptyApprenticeshipTitle'), subtitle: t('roleSearch.emptyApprenticeshipSubtitle') }
        : selectedType === 'studyProgram'
          ? { title: t('roleSearch.emptyStudyTitle'), subtitle: t('roleSearch.emptyStudySubtitle') }
          : { title: t('roleSearch.emptyAllTitle'), subtitle: t('roleSearch.emptyAllSubtitle') };

  useEffect(() => {
    if (!open || !showEmpty) setMissingRoleFormOpen(false);
  }, [open, showEmpty]);

  const saveResult = (result, { markManual = false } = {}) => {
    setNotice('');
    setSaveError('');
    if (markManual && membership.size >= PUZZLE_JOB_OVERVIEW_LIMIT) return;
    saveMutation.mutate({
      entityType: result.entityType,
      entityId: result.entityId,
      saved: true,
      userEvaluation: 'keep',
      syncRanking: false,
      title: result.title,
      degreeLevel: result.degreeLevel || null,
      category: catalogCategory(result.entityType),
      ...(markManual ? { origin: 'manual' } : {}),
    }, {
      onSuccess: () => {
        setServerLimit(false);
        if (markManual && result.entityType === 'role') {
          onRestoreRemovedRole?.(result.entityId);
        }
        if (!overviewVisible && markManual) {
          setNotice(t('simulation.addToPuzzleJob.addedPending'));
        }
      },
      onError: (error) => {
        if (error?.code === 'OVERVIEW_LIMIT') {
          setServerLimit(true);
          return;
        }
        setSaveError(error?.message || t('simulation.addToPuzzleJob.searchFailed'));
      },
    });
  };

  const moveRankedToCool = (result) => {
    const esco = String(result.entityId || '').toLowerCase();
    const next = rankedRows.map((row) => {
      if (roleEscoFromRankedRow(row) !== esco) return row;
      return {
        ...row,
        userEvaluation: 'keep',
        step: { ...(row.step || {}), userEvaluation: 'keep' },
      };
    });
    onMoveRankedToCool?.(next);
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Button
        variant={open ? 'outlined' : 'contained'}
        color="primary"
        startIcon={open ? <CloseIcon /> : <AddIcon />}
        onClick={() => {
          setOpen((current) => !current);
          setNotice('');
          setSaveError('');
        }}
        sx={{ fontWeight: 600 }}
      >
        {open
          ? t('simulation.addToPuzzleJob.close')
          : t('simulation.addToPuzzleJob.open')}
      </Button>

      {open ? (
        <Paper sx={{ p: 2, mt: 2 }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              gap: 2,
              mb: 2,
            }}
          >
            <TextField
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setNotice('');
              }}
              placeholder={t('roleSearch.searchPlaceholder')}
              autoFocus
              fullWidth
              InputProps={{
                startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
                endAdornment: searchQuery.isFetching ? <CircularProgress size={18} /> : null,
              }}
              inputProps={{ 'aria-label': t('roleSearch.searchPlaceholder') }}
            />
            <TextField
              select
              label={t('roleSearch.typeFilterLabel')}
              value={typeFilter}
              onChange={(event) => setTypeFilter(event.target.value)}
              sx={{ width: { xs: '100%', sm: 220 }, flexShrink: 0 }}
            >
              {TYPE_OPTIONS.map((option) => (
                <MenuItem key={option} value={option}>
                  {t(`roleSearch.types.${option}`)}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          {showMinLengthHint ? (
            <Typography variant="body2" color="text.secondary">
              {t('roleSearch.minLengthHint')}
            </Typography>
          ) : null}

          {overviewFull ? (
            <Alert severity="warning" sx={{ mb: 2 }}>
              {t('simulation.addToPuzzleJob.limitReached', { limit: PUZZLE_JOB_OVERVIEW_LIMIT })}
            </Alert>
          ) : null}

          {saveError ? (
            <Alert severity="error" sx={{ mb: 2 }} onClose={() => setSaveError('')}>
              {saveError}
            </Alert>
          ) : null}

          {searchQuery.isError ? (
            <Alert severity="error">
              {searchQuery.error?.message || t('simulation.addToPuzzleJob.searchFailed')}
            </Alert>
          ) : null}

          {notice ? (
            <Alert severity="success" sx={{ mb: 2 }} onClose={() => setNotice('')}>
              {notice}
            </Alert>
          ) : null}

          {showEmpty && !missingRoleFormOpen ? (
            <Box sx={{ py: 1 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                {emptyCopy.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {emptyCopy.subtitle}
              </Typography>
            </Box>
          ) : null}

          {showEmpty ? (
            <MissingRoleReport
              placement="empty"
              suggestedTitle={query}
              searchQuery={trimmed}
              resultCount={0}
              onFormOpenChange={setMissingRoleFormOpen}
            />
          ) : null}

          {visibleResults.length > 0 ? (
            <List disablePadding>
              {visibleResults.map((result) => {
                const key = puzzleSaveKey(result.entityType, result.entityId);
                const hit = membership.get(key);
                const groupLabel = hit
                  ? t(`simulation.evaluationFlow.actions.${hit.group}`)
                  : '';
                const typeColors = getCategoryColors(rankingPuzzleCategory({
                  entityType: result.entityType,
                  category: catalogCategory(result.entityType),
                }));
                const busy = pendingKey === key;
                return (
                  <ListItem
                    key={key}
                    divider
                    sx={{
                      px: 0,
                      py: 1.25,
                      alignItems: { xs: 'stretch', sm: 'center' },
                      flexDirection: { xs: 'column', sm: 'row' },
                      gap: 1,
                    }}
                  >
                    <ListItemText
                      primary={resultTitle(result, t)}
                      secondary={selectedType ? null : (
                        <Chip
                          label={t(`roleSearch.typeSingular.${result.entityType}`)}
                          size="small"
                          variant="outlined"
                          sx={{
                            mt: 0.75,
                            border: `2px solid ${typeColors.accent}`,
                            fontWeight: 600,
                            height: 22,
                          }}
                        />
                      )}
                      primaryTypographyProps={{ fontWeight: 600 }}
                      secondaryTypographyProps={{ component: 'div' }}
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
                      {hit ? (
                        <>
                          <Typography variant="caption" color="text.secondary">
                            {t('simulation.addToPuzzleJob.inGroup', { group: groupLabel })}
                          </Typography>
                          {hit.group !== 'keep' ? (
                            <Button
                              size="small"
                              variant="outlined"
                              disabled={busy}
                              onClick={() => (
                                hit.source === 'ranked'
                                  ? moveRankedToCool(result)
                                  : saveResult(result)
                              )}
                            >
                              {t('simulation.addToPuzzleJob.moveToCool')}
                            </Button>
                          ) : null}
                        </>
                      ) : (
                        <Button
                          size="small"
                          variant="contained"
                          disabled={busy || overviewFull}
                          onClick={() => saveResult(result, { markManual: true })}
                        >
                          {busy
                            ? t('simulation.addToPuzzleJob.adding')
                            : t('simulation.addToPuzzleJob.add')}
                        </Button>
                      )}
                    </Box>
                  </ListItem>
                );
              })}
            </List>
          ) : null}
          {hasMoreResults ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', pt: 1.5 }}>
              <Button
                variant="outlined"
                color="primary"
                onClick={() => setVisibleState({
                  key: searchKey,
                  count: visibleCount + RESULT_PAGE_SIZE,
                })}
              >
                {t('simulation.addToPuzzleJob.loadMore')}
              </Button>
            </Box>
          ) : null}
        </Paper>
      ) : null}
    </Box>
  );
}
