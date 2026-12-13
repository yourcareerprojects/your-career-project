import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  List,
  ListItem,
  MenuItem,
  Paper,
  Portal,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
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

/**
 * Phone toolbar height. MUI uses 56px below the sm breakpoint, while Layout
 * offsets the page by 64px.
 */
export const MOBILE_APP_BAR_HEIGHT_PX = 56;

/** Compact row under the yellow app bar. Same height as the path and profile bars. */
export const MOBILE_IDEA_BAR_HEIGHT_PX = 48;

/**
 * Extra top padding so PuzzleJOB content starts below the mobile idea bar.
 * Layout main already pads 16px and begins at 64px; the bar occupies 56–104px.
 */
export const MOBILE_IDEA_BAR_CLEARANCE_PX = 32;

const COMPACT_BUTTON_SX = {
  fontWeight: 600,
  px: 1.25,
  py: 0.625,
  fontSize: '0.8125rem',
  lineHeight: 1.25,
  flex: '0 0 calc(50% - 4px)',
  maxWidth: 'calc(50% - 4px)',
  minWidth: 0,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  '& .MuiButton-startIcon': {
    mr: 0.5,
    '& > *:nth-of-type(1)': { fontSize: 18 },
  },
};

/** Same metrics as ProfilePageActionBar's desktop "Neues Coaching" button on PuzzleYOU. */
const DESKTOP_BUTTON_SX = {
  fontWeight: 600,
  px: 3,
  py: 1.5,
  fontSize: '1rem',
  width: 'auto',
};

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
  const theme = useTheme();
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

  const closeSearch = () => {
    setOpen(false);
    setNotice('');
    setSaveError('');
  };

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
      fromRanking: false,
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

  const ideaLabel = open
    ? t('simulation.addToPuzzleJob.close')
    : t('simulation.addToPuzzleJob.open');

  const toggleSearch = () => {
    if (open) closeSearch();
    else {
      setOpen(true);
      setNotice('');
      setSaveError('');
    }
  };

  return (
    <Box sx={{ mb: { xs: open ? 3 : 0, sm: 4 } }}>
      <Box
        sx={{
          display: { xs: 'none', sm: 'flex' },
          justifyContent: 'center',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <Button
          size="medium"
          variant={open ? 'outlined' : 'contained'}
          color="primary"
          startIcon={open ? <CloseIcon /> : <AddOutlinedIcon />}
          onClick={toggleSearch}
          sx={DESKTOP_BUTTON_SX}
        >
          {ideaLabel}
        </Button>
      </Box>
      <Portal>
        <Box
          role="region"
          aria-label={ideaLabel}
          sx={{
            position: 'fixed',
            top: MOBILE_APP_BAR_HEIGHT_PX,
            left: 0,
            right: 0,
            zIndex: theme.zIndex.appBar - 2,
            display: { xs: 'flex', sm: 'none' },
            gap: 1,
            px: 1.5,
            py: 0.75,
            bgcolor: 'background.paper',
            borderBottom: 1,
            borderColor: 'divider',
            boxShadow: theme.shadows[2],
          }}
        >
          <Button
            variant={open ? 'outlined' : 'contained'}
            color="primary"
            size="small"
            startIcon={open ? <CloseIcon /> : <AddIcon />}
            onClick={toggleSearch}
            aria-label={ideaLabel}
            sx={COMPACT_BUTTON_SX}
          >
            {ideaLabel}
          </Button>
        </Box>
      </Portal>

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
            <Box
              component="form"
              action="#"
              onSubmit={(event) => {
                // Blur before cancelling submit so the phone keyboard closes with the Enter key.
                const input = event.currentTarget.querySelector('input');
                input?.blur();
                event.preventDefault();
              }}
              sx={{ flex: 1, width: '100%', minWidth: 0 }}
            >
              <TextField
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setNotice('');
                }}
                onKeyUp={(event) => {
                  if (event.key !== 'Enter') return;
                  event.currentTarget.blur();
                }}
                placeholder={t('roleSearch.searchPlaceholder')}
                autoFocus
                fullWidth
                InputProps={{
                  startAdornment: <SearchIcon color="action" sx={{ mr: 1 }} />,
                  endAdornment: searchQuery.isFetching ? <CircularProgress size={18} /> : null,
                }}
                inputProps={{
                  'aria-label': t('roleSearch.searchPlaceholder'),
                  enterKeyHint: 'done',
                }}
              />
            </Box>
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
                const showTypeChip = !selectedType;
                return (
                  <ListItem
                    key={key}
                    divider
                    disableGutters
                    sx={{
                      px: 0,
                      py: 1,
                      display: 'grid',
                      alignItems: 'center',
                      columnGap: 1,
                      rowGap: 0.75,
                      gridTemplateColumns: 'minmax(0, 1fr) auto',
                      gridTemplateAreas: {
                        xs: showTypeChip
                          ? '"title title" "chip actions"'
                          : '"title actions"',
                        sm: showTypeChip
                          ? '"title actions" "chip actions"'
                          : '"title actions"',
                      },
                    }}
                  >
                    <Typography sx={{ gridArea: 'title', fontWeight: 600, minWidth: 0 }}>
                      {resultTitle(result, t)}
                    </Typography>
                    {showTypeChip ? (
                      <Chip
                        label={t(`roleSearch.typeSingular.${result.entityType}`)}
                        size="small"
                        variant="outlined"
                        sx={{
                          gridArea: 'chip',
                          justifySelf: 'start',
                          border: `2px solid ${typeColors.accent}`,
                          fontWeight: 600,
                          height: 22,
                          maxWidth: '100%',
                        }}
                      />
                    ) : null}
                    <Box
                      sx={{
                        gridArea: 'actions',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'flex-end',
                        flexWrap: 'wrap',
                        gap: 1,
                        flexShrink: 0,
                      }}
                    >
                      {hit ? (
                        <>
                          <Typography variant="caption" color="text.secondary">
                            {hit.group === 'keep'
                              ? t('simulation.addToPuzzleJob.added')
                              : t('simulation.addToPuzzleJob.inGroup', { group: groupLabel })}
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
