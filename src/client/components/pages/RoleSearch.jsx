import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Paper,
  List,
  ListItemButton,
  ListItemText,
  CircularProgress,
  Alert,
  Chip,
  InputAdornment,
  IconButton,
  Autocomplete,
  MenuItem,
} from '@mui/material';
import {
  Search as SearchIcon,
  ArrowForward as ArrowForwardIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { useDebounce } from '../../hooks/useDebounce';
import { useExploreSearch } from '../../hooks/useExploreSearch';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import { listIndustryOptions, resolveIndustryDisplayLabel } from '../../../constants/industries';
import IndustrySectorChip, { IndustrySectorOptionLabel } from '../profile/IndustrySectorChip';
import PageHeader from '../common/PageHeader';
import MissingRoleReport from './MissingRoleReport';
import { getCategoryColors, rankingPuzzleCategory } from '../careerPuzzle/puzzleVisuals';

const EXPLORE_TYPES = ['role', 'schoolform', 'apprenticeship', 'studyProgram'];
const TYPE_OPTIONS = ['all', ...EXPLORE_TYPES];

function resultPath(result) {
  const id = encodeURIComponent(result.entityId);
  if (result.entityType === 'role') return `/role/${id}`;
  if (result.entityType === 'schoolform') return `/explore/schoolform/${id}`;
  if (result.entityType === 'apprenticeship') return `/explore/apprenticeship/${id}`;
  if (result.entityType === 'studyProgram') return `/explore/study-program/${id}`;
  return null;
}

const RoleSearch = () => {
  const { t } = useTranslation('dashboard');
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const lang = baseUILanguage();
  const [query, setQuery] = useState(() => searchParams.get('q') || '');
  const [missingRoleFormOpen, setMissingRoleFormOpen] = useState(false);
  const debouncedQuery = useDebounce(query, 300);
  // Apply text clears immediately so results reset without waiting for debounce.
  const searchText = query.trim() === '' ? '' : debouncedQuery;
  const domainOptions = useMemo(() => listIndustryOptions(lang), [lang]);
  const domainFilter = searchParams.get('domain') || null;
  const rawType = searchParams.get('type');
  const typeFilter = EXPLORE_TYPES.includes(rawType) ? rawType : null;
  const domainOption = useMemo(
    () =>
      domainFilter
        ? domainOptions.find((option) => option.value === domainFilter) || null
        : null,
    [domainFilter, domainOptions]
  );
  const searchQuery = useExploreSearch(searchText, { domain: domainFilter, type: typeFilter });

  // Keep the last search in the URL so back from a detail page can restore it.
  useEffect(() => {
    const currentQ = searchParams.get('q') || '';
    const typeIsInvalid = Boolean(rawType) && !EXPLORE_TYPES.includes(rawType);
    if (query === currentQ && !typeIsInvalid) return;
    const next = new URLSearchParams(searchParams);
    if (query) next.set('q', query);
    else next.delete('q');
    if (typeIsInvalid) next.delete('type');
    setSearchParams(next, { replace: true });
  }, [query, rawType, searchParams, setSearchParams]);

  const trimmed = searchText.trim();
  const hasActiveSearch = trimmed.length >= 2 || Boolean(domainFilter);
  const showMinLengthHint =
    !domainFilter && query.trim().length > 0 && trimmed.length < 2;
  const showEmpty =
    hasActiveSearch &&
    !searchQuery.isLoading &&
    !searchQuery.isFetching &&
    !searchQuery.isError &&
    (searchQuery.data?.length ?? 0) === 0;
  // Roles keeps the report under a non-empty list. Every empty search offers it,
  // including All, because that is the default filter and a miss has no catalog row.
  const showMissingRole = typeFilter === 'role';

  useEffect(() => {
    if (!showEmpty) setMissingRoleFormOpen(false);
  }, [showEmpty]);
  // Never show stale rows once both filters are cleared.
  const results = hasActiveSearch ? (searchQuery.data ?? []) : [];

  const handleDomainChange = (_event, next) => {
    const params = new URLSearchParams(searchParams);
    if (next?.value) params.set('domain', next.value);
    else params.delete('domain');
    setSearchParams(params, { replace: true });
  };

  const handleTypeChange = (event) => {
    const nextType = event.target.value;
    const params = new URLSearchParams(searchParams);
    if (nextType && nextType !== 'all') params.set('type', nextType);
    else params.delete('type');
    setSearchParams(params, { replace: true });
  };

  const handleClearQuery = () => {
    setQuery('');
  };

  const handleSelect = (result) => {
    const path = resultPath(result);
    if (!path) return;
    const returnTo = `${location.pathname}${location.search}`;
    navigate(path, { state: { returnTo } });
  };

  const emptyCopy = typeFilter === 'role'
    ? { title: t('roleSearch.emptyTitle'), subtitle: t('roleSearch.emptySubtitle') }
    : typeFilter === 'schoolform'
      ? { title: t('roleSearch.emptySchoolTitle'), subtitle: t('roleSearch.emptySchoolSubtitle') }
      : typeFilter === 'apprenticeship'
        ? { title: t('roleSearch.emptyApprenticeshipTitle'), subtitle: t('roleSearch.emptyApprenticeshipSubtitle') }
        : typeFilter === 'studyProgram'
          ? { title: t('roleSearch.emptyStudyTitle'), subtitle: t('roleSearch.emptyStudySubtitle') }
          : { title: t('roleSearch.emptyAllTitle'), subtitle: t('roleSearch.emptyAllSubtitle') };

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto' }}>
      <PageHeader title={t('roleSearch.pageTitle')} description={t('roleSearch.subtitle')} />

      <Paper sx={{ p: 2, mb: 3 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
            alignItems: { sm: 'flex-start' },
          }}
        >
          <TextField
            value={query}
            sx={{ width: { xs: '100%', sm: 'auto' }, flex: { sm: 1 }, minWidth: { sm: 180 } }}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('roleSearch.searchPlaceholder')}
            autoFocus
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon color="action" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  {searchQuery.isFetching && (
                    <CircularProgress size={20} sx={{ mr: query ? 0.5 : 0 }} />
                  )}
                  {query ? (
                    <IconButton
                      size="small"
                      aria-label={t('roleSearch.actions.clearSearch')}
                      onClick={handleClearQuery}
                      edge="end"
                    >
                      <CloseIcon fontSize="small" />
                    </IconButton>
                  ) : null}
                </InputAdornment>
              ),
            }}
            inputProps={{
              'aria-label': t('roleSearch.searchPlaceholder'),
            }}
          />
          <TextField
            select
            label={t('roleSearch.typeFilterLabel')}
            value={typeFilter || 'all'}
            onChange={handleTypeChange}
            sx={{ width: { xs: '100%', sm: 200 }, flexShrink: 0 }}
          >
            {TYPE_OPTIONS.map((option) => (
              <MenuItem key={option} value={option}>
                {t(`roleSearch.types.${option}`)}
              </MenuItem>
            ))}
          </TextField>
          <Autocomplete
            sx={{ width: { xs: '100%', sm: 260 }, flexShrink: 0 }}
            options={domainOptions}
            value={domainOption}
            onChange={handleDomainChange}
            getOptionLabel={(option) => option?.label || ''}
            isOptionEqualToValue={(option, value) => option?.value === value?.value}
            clearOnEscape
            renderOption={(props, option) => (
              <li {...props} key={option.id}>
                <IndustrySectorOptionLabel industryId={option.id} label={option.label} />
              </li>
            )}
            renderInput={(params) => (
              <TextField
                {...params}
                label={t('roleSearch.domainFilterLabel')}
                placeholder={t('roleSearch.domainFilterPlaceholder')}
              />
            )}
          />
        </Box>
      </Paper>

      {showMinLengthHint && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {t('roleSearch.minLengthHint')}
        </Typography>
      )}

      {searchQuery.isError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {typeFilter === 'role'
            ? t('roleSearch.errors.searchFailed')
            : t('roleSearch.errors.exploreFailed')}
        </Alert>
      )}

      {showEmpty && (
        <Paper sx={{ p: 3, textAlign: missingRoleFormOpen ? 'left' : 'center' }}>
          {!missingRoleFormOpen && (
            <>
              <Typography variant="h6" gutterBottom>
                {emptyCopy.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {emptyCopy.subtitle}
              </Typography>
            </>
          )}
          <MissingRoleReport
            placement="empty"
            suggestedTitle={query}
            suggestedDomain={domainFilter}
            searchQuery={trimmed}
            domainFilter={domainFilter}
            resultCount={0}
            onFormOpenChange={setMissingRoleFormOpen}
          />
        </Paper>
      )}

      {results.length > 0 && (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
            {typeFilter === 'role'
              ? t('roleSearch.resultsFound', { count: results.length })
              : t('roleSearch.resultsFoundAll', { count: results.length })}
          </Typography>
          <Paper>
            <List disablePadding>
              {results.map((result) => {
                const synonyms = Array.isArray(result.synonymsPreview)
                  ? result.synonymsPreview.filter(Boolean)
                  : [];
                const matchedHint =
                  result.matchedBy && result.matchedBy !== 'title' && result.matchedValue
                    ? t('roleSearch.matchedVia', {
                        field: t(`roleSearch.matchedFields.${result.matchedBy}`, {
                          defaultValue: result.matchedBy,
                        }),
                        value: result.matchedValue,
                      })
                    : null;
                const domainLabel = result.domain
                  ? resolveIndustryDisplayLabel(result.domain, lang) || result.domain
                  : null;
                const degreeLabel = result.degreeLevel
                  ? t(`careerPuzzle.editDialog.degreeLevels.${result.degreeLevel}`, {
                      defaultValue: result.degreeLevel,
                    })
                  : null;
                const schoolCategoryLabel = result.schoolCategory
                  ? t(`careerPuzzle.catalogDetail.schoolCategories.${result.schoolCategory}`, {
                      defaultValue: result.schoolCategory,
                    })
                  : null;
                const showTypeChip = !typeFilter && result.entityType;
                const typeColors = getCategoryColors(rankingPuzzleCategory(result));

                return (
                  <ListItemButton
                    key={`${result.entityType}:${result.entityId}`}
                    onClick={() => handleSelect(result)}
                    divider
                    sx={{ py: 1.5 }}
                  >
                    <ListItemText
                      primary={
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
                          <Typography component="span" variant="body1">
                            {result.title}
                          </Typography>
                          {showTypeChip && (
                            <Chip
                              label={t(`roleSearch.typeSingular.${result.entityType}`, {
                                defaultValue: result.entityType,
                              })}
                              size="small"
                              variant="outlined"
                              sx={{
                                border: `2px solid ${typeColors.accent}`,
                                fontWeight: 600,
                                height: 22,
                                bgcolor: 'transparent',
                                '& .MuiChip-label': { px: 1 },
                              }}
                            />
                          )}
                          {degreeLabel && (
                            <Chip label={degreeLabel} size="small" variant="outlined" />
                          )}
                          {schoolCategoryLabel && (
                            <Chip label={schoolCategoryLabel} size="small" variant="outlined" />
                          )}
                          {domainLabel && result.domain && result.domain !== 'UNASSIGNED' && (
                            <IndustrySectorChip
                              value={result.domain}
                              lang={lang}
                              size="small"
                              sx={{
                                minHeight: 24,
                                height: 24,
                                px: 0.25,
                                py: 0,
                                '& .MuiChip-label': {
                                  px: 0.75,
                                  py: 0,
                                  fontSize: '0.75rem',
                                  lineHeight: 1.2,
                                  fontWeight: 500,
                                },
                                '& .MuiChip-icon': {
                                  fontSize: 16,
                                  ml: 0.5,
                                  mr: -0.25,
                                },
                              }}
                            />
                          )}
                        </Box>
                      }
                      secondary={
                        matchedHint || synonyms.length > 0 ? (
                          <Box component="span" sx={{ display: 'block', mt: 1.25 }}>
                            {matchedHint && (
                              <Typography component="span" variant="caption" color="text.secondary" display="block">
                                {matchedHint}
                              </Typography>
                            )}
                            {synonyms.length > 0 && (
                              <Box
                                component="span"
                                sx={{
                                  display: 'flex',
                                  flexWrap: 'wrap',
                                  gap: 0.75,
                                  mt: matchedHint ? 1 : 0,
                                }}
                              >
                                {synonyms.map((syn) => (
                                  <Chip key={syn} label={syn} size="small" variant="outlined" />
                                ))}
                              </Box>
                            )}
                          </Box>
                        ) : null
                      }
                    />
                    <ArrowForwardIcon color="action" />
                  </ListItemButton>
                );
              })}
            </List>
          </Paper>
          {showMissingRole && !searchQuery.isError && (
            <MissingRoleReport
              placement="results"
              suggestedTitle={query}
              suggestedDomain={domainFilter}
              searchQuery={trimmed}
              domainFilter={domainFilter}
              resultCount={results.length}
            />
          )}
        </>
      )}
    </Box>
  );
};

export default RoleSearch;
