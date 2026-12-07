import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Autocomplete,
  Box,
  Button,
  Chip,
  CircularProgress,
  InputAdornment,
  Stack,
  TextField,
  Typography,
  keyframes,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import { useTranslation } from 'react-i18next';
import {
  getAllowedNextCategories,
  getPreferredNextCategory,
} from '../../../constants/puzzleCategories';
import { getCategoryColors } from './puzzleVisuals';
import { IndustrySectorOptionLabel } from '../profile/IndustrySectorChip';
import PuzzleDomainFilter, { usePuzzlePhoneLayout } from './PuzzleDomainFilter';
import PuzzlePieceDetailDialog from './PuzzlePieceDetailDialog';
import PuzzleCoolButton, { PATH_ACTION_BTN_SX } from './PuzzleCoolButton';
import MissingLinkReport from './MissingLinkReport';
import { localizedPuzzleText } from '../../hooks/useCareerPuzzleQueries';
import { puzzleSaveKey, puzzleSaveTarget } from '../../utils/puzzleJobSaves';
import { degreeLevelLabel, titleWithDegree } from './studyProgramTitle';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import { useEvalActionNudge } from '../../hooks/useEvalActionNudge';

const MAX_STEPS_PER_CATEGORY = 3;

/** Clearance under the fixed app bar when the search menu is brought into view. */
const SEARCH_MENU_TOP_PX = 72;
const DESKTOP_SEARCH_MEDIA = '(min-width: 900px)';

function isDesktopSearchLayout() {
  return window.matchMedia(DESKTOP_SEARCH_MEDIA).matches;
}

function focusLeftSearchMenu(event) {
  const next = event.relatedTarget;
  if (next instanceof Node && event.currentTarget.contains(next)) return false;
  if (next instanceof Element && next.closest('[role="listbox"], .MuiAutocomplete-popper')) {
    return false;
  }
  return true;
}

/** Move the page just enough to keep the search menu inside the visible viewport. */
function stabilizeSearchAnchor(anchor) {
  const viewport = window.visualViewport;
  const viewTop = viewport?.offsetTop || 0;
  const viewHeight = viewport?.height || window.innerHeight;
  const top = anchor.getBoundingClientRect().top;
  const minTop = viewTop + SEARCH_MENU_TOP_PX;
  const maxTop = viewTop + viewHeight - 24;
  if (top < minTop) window.scrollBy(0, top - minTop);
  else if (top > maxTop) window.scrollBy(0, top - maxTop);
}

const cardEnter = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const ACTION_BTN_SX = PATH_ACTION_BTN_SX;

function pieceDisplayTitle(piece, lang, t) {
  const title = localizedPuzzleText(piece?.title, lang);
  if (piece?.entityType !== 'studyProgram') return title;
  return titleWithDegree(title, degreeLevelLabel(t, piece.degreeLevel));
}

function NextStepCardContent({ title, description, colors, categoryLabel }) {
  return (
    <>
      <Chip
        size="small"
        label={categoryLabel}
        sx={{
          mb: 1,
          bgcolor: colors.accent,
          color: '#fff',
          fontWeight: 600,
          height: 22,
        }}
      />
      <Typography variant="subtitle1" fontWeight={700}>
        {title}
      </Typography>
      {description ? (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mt: 0.5,
            display: '-webkit-box',
            WebkitLineClamp: 4,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            lineHeight: '1.4em',
          }}
        >
          {description}
        </Typography>
      ) : null}
    </>
  );
}

function NextStepCard({
  step,
  onSelect,
  onMore,
  onToggleCool,
  coolSelected = false,
  coolPending = false,
  index,
  nudgeSx,
  nudgeInteractionHandlers,
  statusText = '',
  actionLabel = '',
  hideAdd = false,
  linkFrom = null,
  pathId = '',
  searchQuery = '',
  reportMissingLink = false,
}) {
  const { t } = useTranslation('dashboard');
  const lang = baseUILanguage();
  const piece = step.piece;
  const colors = getCategoryColors(piece.category);
  const title = pieceDisplayTitle(piece, lang, t);
  const description = localizedPuzzleText(piece.shortDescription, lang);
  const categoryLabel = t(`careerPuzzle.categories.${piece.category}`, {
    defaultValue: String(piece.category || '').replace(/_/g, ' '),
  });
  const enterDelaySec = Math.min(index, 8) * 0.04;
  const [enterComplete, setEnterComplete] = useState(false);

  useEffect(() => {
    const timer = setTimeout(
      () => setEnterComplete(true),
      (enterDelaySec + 0.4) * 1000 + 50
    );
    return () => clearTimeout(timer);
  }, [enterDelaySec]);

  const { animation: nudgeAnimation, ...nudgeRest } = nudgeSx || {};

  const handleAdd = () => {
    onSelect(piece);
  };

  return (
    <Box
      sx={{
        boxSizing: 'border-box',
        display: 'block',
        width: '100%',
        borderRadius: 3,
        border: '2px solid',
        borderColor: colors.border,
        bgcolor: colors.bg,
        p: 2,
        transition: 'box-shadow 0.15s ease',
        ...nudgeRest,
        animation: nudgeAnimation
          || (enterComplete
            ? 'none'
            : `${cardEnter} 0.4s ease-out ${enterDelaySec}s both`),
        '&:hover': {
          transform: nudgeAnimation ? undefined : 'translateY(-3px) scale(1.01)',
          boxShadow: 3,
        },
      }}
    >
      <NextStepCardContent
        title={title}
        description={description}
        colors={colors}
        categoryLabel={categoryLabel}
      />
      {statusText ? (
        <Typography variant="body2" sx={{ mt: 1, fontWeight: 600 }}>
          {statusText}
        </Typography>
      ) : null}
      <Stack
        direction="row"
        spacing={0.75}
        sx={{ mt: 1.5, flexWrap: 'nowrap', alignItems: 'stretch', width: '100%' }}
        {...nudgeInteractionHandlers}
      >
        {onToggleCool ? (
          <PuzzleCoolButton
            selected={coolSelected}
            disabled={coolPending}
            onClick={() => onToggleCool(piece)}
          />
        ) : null}
        <Button
          variant="outlined"
          size="small"
          color="primary"
          startIcon={<ArrowForwardIcon sx={{ fontSize: '1rem' }} />}
          onClick={() => onMore(piece)}
          sx={ACTION_BTN_SX}
        >
          {t('careerPuzzle.more')}
        </Button>
        {hideAdd ? null : (
          <Button
            variant="contained"
            size="small"
            color="primary"
            startIcon={<AddIcon sx={{ fontSize: '1rem' }} />}
            onClick={handleAdd}
            sx={ACTION_BTN_SX}
          >
            {actionLabel || t('careerPuzzle.addToPath')}
          </Button>
        )}
      </Stack>
      {reportMissingLink && linkFrom?.title ? (
        <Box sx={{ mt: 0.5 }}>
          <MissingLinkReport
            placement="blocked"
            fromStep={linkFrom}
            toStep={{
              title,
              category: piece.category || '',
              pieceId: piece.id || '',
              entityType: piece.entityType || '',
              entityId: piece.entityId || '',
            }}
            pathId={pathId}
            searchQuery={searchQuery}
            reason="no_route"
          />
        </Box>
      ) : null}
    </Box>
  );
}

/**
 * Visual choice grid for next puzzle pieces — category first, then matching steps.
 */
export default function NextStepSelector({
  steps = [],
  optionCounts = {},
  pages = {},
  onPageChange,
  pageLoading = false,
  tipCategory = '',
  loading = false,
  onSelect,
  selecting = false,
  atStepLimit = false,
  maxUserSteps = 3,
  gap = null,
  isCool,
  onToggleCool,
  coolPendingKey = '',
  searchQuery = '',
  onSearchQueryChange,
  searchCategory = '',
  onSearchCategoryChange,
  searchDomain = '',
  onSearchDomainChange,
  domainOptions = [],
  searchResults = [],
  searchTotal = 0,
  searchOffset = 0,
  onSearchPageChange,
  searchMatchCategories = [],
  searchLoading = false,
  searchError = '',
  linkFrom = null,
  pathId = '',
  inSheet = false,
}) {
  const { t } = useTranslation('dashboard');
  const phoneLayout = usePuzzlePhoneLayout();
  const [detailPiece, setDetailPiece] = useState(null);
  const [detailPlacement, setDetailPlacement] = useState('direct');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchPinned, setSearchPinned] = useState(false);
  const searchAnchorRef = useRef(null);
  const scrollSnapshotRef = useRef(null);

  const availableCategories = useMemo(() => {
    const present = new Set(
      steps
        .map((step) => String(step.piece?.category || '').trim())
        .filter(Boolean)
    );
    for (const [category, count] of Object.entries(optionCounts)) {
      if (Number(count) > 0 && category) present.add(category);
    }
    const stageOrder = getAllowedNextCategories(tipCategory);
    const ordered = stageOrder.filter((category) => present.has(category));
    for (const category of present) {
      if (!ordered.includes(category)) ordered.push(category);
    }
    return ordered;
  }, [steps, optionCounts, tipCategory]);

  const categoryKey = availableCategories.join('|');

  // Preselect a category when the tip or the set of categories changes.
  // Paging the same categories keeps the chip the user already chose.
  useEffect(() => {
    setSelectedCategory(getPreferredNextCategory(tipCategory, availableCategories));
    // categoryKey is the stable identity of availableCategories.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tipCategory, categoryKey]);

  const visibleSteps = useMemo(() => {
    if (!selectedCategory) return [];
    return steps.filter((step) => step.piece?.category === selectedCategory);
  }, [steps, selectedCategory]);

  const pageOffset = Math.max(0, Number(pages[selectedCategory]) || 0);
  const optionTotal = Number(optionCounts[selectedCategory]) || 0;
  const hasMoreOptions = pageOffset + MAX_STEPS_PER_CATEGORY < optionTotal;
  const hasPreviousOptions = pageOffset > 0;

  const buttonKeys = useMemo(
    () => visibleSteps.map((step) => String(step.piece?.id ?? '')).filter(Boolean),
    [visibleSteps]
  );
  const { interactionHandlers, getButtonNudgeSx } = useEvalActionNudge({
    enabled:
      !loading &&
      !selecting &&
      !atStepLimit &&
      buttonKeys.length > 0,
    buttonKeys: buttonKeys.length > 0 ? buttonKeys : ['__none__'],
  });

  const handleCloseDetail = () => {
    if (selecting) return;
    setDetailPiece(null);
  };

  const handleAddFromDetail = async (piece) => {
    if (!piece || selecting || detailPlacement === 'blocked') return;
    try {
      await onSelect?.(piece, detailPlacement === 'gap' ? 'gap' : 'direct');
      setDetailPiece(null);
    } catch {
      // Keep dialog open; parent surfaces the mutation error.
    }
  };

  const openPieceDetail = (piece, placement = 'direct') => {
    setDetailPlacement(placement);
    setDetailPiece(piece);
  };

  const detailTarget = puzzleSaveTarget(detailPiece);
  const detailSaveKey = detailTarget
    ? puzzleSaveKey(detailTarget.entityType, detailTarget.entityId)
    : '';

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const showMoreOptions = () => {
    if (!selectedCategory || pageLoading) return;
    onPageChange?.(selectedCategory, pageOffset + MAX_STEPS_PER_CATEGORY);
  };

  const showPreviousOptions = () => {
    if (!selectedCategory || pageLoading) return;
    onPageChange?.(
      selectedCategory,
      Math.max(0, pageOffset - MAX_STEPS_PER_CATEGORY)
    );
  };

  const queryText = searchQuery.trim();
  const domainActive = Boolean(searchDomain);
  const searching = !atStepLimit && (queryText.length > 0 || domainActive);
  const searchReady = queryText.length >= 2 || (domainActive && queryText.length !== 1);
  const domainOption = domainOptions.find((option) => option.value === searchDomain) || null;
  const searchPageSize = MAX_STEPS_PER_CATEGORY;
  const hasMoreSearchResults = searchOffset + searchPageSize < searchTotal;
  const hasPreviousSearchResults = searchOffset > 0;
  const chipCategories = searching
    ? (searchReady ? searchMatchCategories : [])
    : availableCategories;
  const activeSearchCategory = chipCategories.includes(searchCategory)
    ? searchCategory
    : (chipCategories[0] || '');

  const searchStatusText = (result) => {
    if (result.placement === 'blocked' && result.reason === 'no_route') {
      return t('careerPuzzle.searchReasons.no_route');
    }
    return '';
  };

  const showGeneralLinkReport = Boolean(linkFrom?.title)
    && !atStepLimit
    && !(loading && !searching);
  const searchSettledEmpty = searching
    && searchReady
    && !searchLoading
    && !searchError
    && searchResults.length === 0;
  const browseWithoutSteps = !searching && !steps.length;
  const inlineLinkReport = showGeneralLinkReport && (searchSettledEmpty || browseWithoutSteps);
  const footerLinkReport = showGeneralLinkReport && !inlineLinkReport && !searchLoading;
  const linkReport = (placement, reportReason) => (
    <MissingLinkReport
      placement={placement}
      fromStep={linkFrom}
      suggestedTitle={queryText}
      searchQuery={queryText}
      pathId={pathId}
      reason={reportReason}
    />
  );

  const holdSearchMenu = !inSheet && (searchPinned || searching);
  const menuFrameSx = {
    overflowAnchor: 'none',
    scrollMarginTop: { xs: `${SEARCH_MENU_TOP_PX}px`, md: 0 },
    // While searching on a phone, keep enough page below the field that the
    // browser can park this menu under the app bar instead of clamping scroll.
    minHeight: holdSearchMenu
      ? {
          xs: `calc(100svh - ${SEARCH_MENU_TOP_PX}px)`,
          md: 'calc(100dvh - 180px)',
        }
      : undefined,
  };

  const rememberPageScroll = () => {
    const scroller = searchAnchorRef.current?.closest('[data-puzzle-next-step-scroller]');
    scrollSnapshotRef.current = {
      x: window.scrollX,
      y: window.scrollY,
      panel: scroller?.scrollTop || 0,
    };
  };

  const restoreDesktopSearchScroll = () => {
    if (!isDesktopSearchLayout()) return;
    const snap = scrollSnapshotRef.current;
    if (!snap) return;
    if (window.scrollX !== snap.x || window.scrollY !== snap.y) {
      window.scrollTo(snap.x, snap.y);
    }
    const scroller = searchAnchorRef.current?.closest('[data-puzzle-next-step-scroller]');
    if (scroller && Math.abs(scroller.scrollTop - snap.panel) > 1) {
      scroller.scrollTop = snap.panel;
    }
  };

  const handleSearchFocus = () => {
    if (inSheet) return;
    const anchor = searchAnchorRef.current;
    const topBefore = anchor?.getBoundingClientRect().top;
    setSearchPinned(true);
    if (isDesktopSearchLayout()) {
      restoreDesktopSearchScroll();
      requestAnimationFrame(restoreDesktopSearchScroll);
      return;
    }
    const restoreMobileSearchScroll = () => {
      const node = searchAnchorRef.current;
      if (!node || topBefore == null) return;
      const delta = node.getBoundingClientRect().top - topBefore;
      // Put the menu back where it was before the browser scrolled the focused field.
      if (Math.abs(delta) > 1) window.scrollBy(0, delta);
      stabilizeSearchAnchor(node);
    };
    requestAnimationFrame(() => {
      restoreMobileSearchScroll();
      requestAnimationFrame(restoreMobileSearchScroll);
    });
  };

  const handleSearchBlur = (event) => {
    if (!focusLeftSearchMenu(event)) return;
    setSearchPinned(false);
  };

  useEffect(() => {
    if (inSheet || !searchPinned) return undefined;
    const started = Date.now();
    const place = () => {
      if (Date.now() - started > 700 || isDesktopSearchLayout()) return;
      const anchor = searchAnchorRef.current;
      const active = document.activeElement;
      if (!anchor || !active || !anchor.contains(active)) return;
      stabilizeSearchAnchor(anchor);
    };
    window.visualViewport?.addEventListener('resize', place);
    const timer = window.setTimeout(place, 300);
    return () => {
      window.visualViewport?.removeEventListener('resize', place);
      window.clearTimeout(timer);
    };
  }, [inSheet, searchPinned]);

  const searchField = onSearchQueryChange && !atStepLimit ? (
    <Box
      sx={{
        mb: 1.5,
        scrollMarginTop: { xs: `${SEARCH_MENU_TOP_PX}px`, md: 0 },
      }}
    >
    <Box
      onPointerDown={rememberPageScroll}
      onFocus={handleSearchFocus}
      onBlur={handleSearchBlur}
    >
      <TextField
        fullWidth
        size="small"
        value={searchQuery}
        onChange={(event) => onSearchQueryChange(event.target.value)}
        placeholder={t('careerPuzzle.findStepPlaceholder')}
        autoComplete="off"
        name="puzzle-path-step-search"
        inputProps={{
          'aria-label': t('careerPuzzle.findStep'),
          autoComplete: 'off',
          onMouseDown: (event) => {
            if (!isDesktopSearchLayout() || event.button !== 0) return;
            const input = event.currentTarget;
            if (document.activeElement === input) return;
            event.preventDefault();
            input.focus({ preventScroll: true });
          },
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
      />
      {onSearchDomainChange && !phoneLayout ? (
        <Autocomplete
          sx={{ mt: 1 }}
          size="small"
          options={domainOptions}
          value={domainOption}
          onChange={(_event, next) => onSearchDomainChange(next?.value || '')}
          getOptionLabel={(option) => option?.label || ''}
          isOptionEqualToValue={(option, value) => option?.value === value?.value}
          clearOnEscape
          componentsProps={{
            popper: {
              placement: 'bottom-start',
              popperOptions: { strategy: 'fixed' },
              modifiers: [
                {
                  name: 'preventOverflow',
                  options: { altAxis: true, tether: true, padding: 8 },
                },
              ],
            },
          }}
          ListboxProps={{ style: { maxHeight: 280 } }}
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
      ) : null}
    </Box>
      {onSearchDomainChange && phoneLayout ? (
        <PuzzleDomainFilter
          sx={{ mt: 1 }}
          options={domainOptions}
          value={searchDomain}
          onChange={onSearchDomainChange}
        />
      ) : null}
    </Box>
  ) : null;

  if (loading && !searching) {
    return (
      <Box
        ref={searchAnchorRef}
        sx={{
          ...menuFrameSx,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'stretch',
          py: 2,
        }}
      >
        {inSheet ? null : gap ? (
          <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5, textAlign: 'center' }}>
            {t('careerPuzzle.gapTitle', { from: gap.fromTitle, to: gap.toTitle })}
          </Typography>
        ) : (
          <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
            {t('careerPuzzle.chooseNext')}
          </Typography>
        )}
        {searchField}
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
          <CircularProgress size={28} />
        </Box>
      </Box>
    );
  }

  const showCategoryPicker = chipCategories.length > 0 && (
    searching || (!atStepLimit && steps.length > 0)
  );

  return (
    <Box ref={searchAnchorRef} sx={menuFrameSx}>
      {inSheet ? null : (
        <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
          {gap
            ? t('careerPuzzle.gapTitle', { from: gap.fromTitle, to: gap.toTitle })
            : atStepLimit
              ? t('careerPuzzle.pathCompleteTitle')
              : t('careerPuzzle.chooseNext')}
        </Typography>
      )}

      {searchField}

      {gap ? (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {steps.length
            ? t('careerPuzzle.gapHint', { from: gap.fromTitle, to: gap.toTitle })
            : t('careerPuzzle.gapEmpty', { from: gap.fromTitle, to: gap.toTitle })}
        </Typography>
      ) : null}

      {showCategoryPicker ? (
        <Stack
          direction="row"
          useFlexGap
          flexWrap="wrap"
          spacing={1}
          sx={{ mb: 1.5 }}
        >
          {chipCategories.map((category) => {
            const colors = getCategoryColors(category);
            const selected = searching
              ? category === activeSearchCategory
              : selectedCategory === category;
            return (
              <Chip
                key={category}
                clickable
                color={selected ? 'primary' : 'default'}
                variant={selected ? 'filled' : 'outlined'}
                label={t(`careerPuzzle.categories.${category}`, {
                  defaultValue: category.replace(/_/g, ' '),
                })}
                onClick={() => {
                  if (searching) onSearchCategoryChange?.(category);
                  else handleCategoryClick(category);
                }}
                sx={{
                  fontWeight: 600,
                  borderColor: colors.border,
                  ...(selected
                    ? {
                        bgcolor: colors.accent,
                        color: '#fff',
                        borderColor: colors.accent,
                        '&:hover': { bgcolor: colors.accent },
                      }
                    : {
                        color: colors.accent,
                        '&:hover': {
                          bgcolor: `${colors.accent}14`,
                          borderColor: colors.border,
                        },
                      }),
                }}
              />
            );
          })}
        </Stack>
      ) : null}

      {searching ? (
        <Stack spacing={1.5} sx={{ opacity: selecting ? 0.55 : 1 }}>
          {!searchReady ? (
            <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 3 }}>
              {t('careerPuzzle.searchMinLength')}
            </Typography>
          ) : searchLoading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 3 }}>
              <CircularProgress size={28} />
            </Box>
          ) : searchError ? (
            <Typography variant="body2" color="error" sx={{ textAlign: 'center', py: 3 }}>
              {t('careerPuzzle.searchFailed')}
            </Typography>
          ) : !searchResults.length ? (
            <Box>
              <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 3 }}>
                {t('careerPuzzle.searchEmpty')}
              </Typography>
              {inlineLinkReport ? linkReport('empty', 'not_found') : null}
            </Box>
          ) : (
            searchResults.map((result, index) => {
              const piece = result.piece;
              const pieceKey = String(piece?.id || index);
              const target = puzzleSaveTarget(piece);
              const saveKey = target ? puzzleSaveKey(target.entityType, target.entityId) : '';
              const blocked = result.placement === 'blocked';
              return (
                <NextStepCard
                  key={pieceKey}
                  step={{ piece }}
                  index={index}
                  onSelect={(selected) => onSelect?.(selected, result.placement)}
                  onMore={(selected) => openPieceDetail(selected, result.placement)}
                  onToggleCool={target ? onToggleCool : undefined}
                  coolSelected={Boolean(isCool?.(piece))}
                  coolPending={Boolean(saveKey) && coolPendingKey === saveKey}
                  hideAdd={blocked}
                  statusText={searchStatusText(result)}
                  linkFrom={linkFrom}
                  pathId={pathId}
                  searchQuery={queryText}
                  reportMissingLink={result.reason === 'no_route'}
                />
              );
            })
          )}
          {searchReady && !searchLoading && !searchError && (hasMoreSearchResults || hasPreviousSearchResults) ? (
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              alignItems="center"
              sx={{ pt: 0.5 }}
            >
              {hasPreviousSearchResults ? (
                <Button
                  variant="text"
                  size="small"
                  onClick={() => onSearchPageChange?.(Math.max(0, searchOffset - searchPageSize))}
                >
                  {t('careerPuzzle.firstOptions')}
                </Button>
              ) : null}
              {hasMoreSearchResults ? (
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => onSearchPageChange?.(searchOffset + searchPageSize)}
                >
                  {t('careerPuzzle.moreOptions')}
                </Button>
              ) : null}
            </Stack>
          ) : null}
        </Stack>
      ) : !steps.length ? (
        gap ? (
          inlineLinkReport ? linkReport('empty', 'not_offered') : null
        ) : (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 3 }}>
            {atStepLimit
              ? t('careerPuzzle.pathCompleteHint', { count: maxUserSteps })
              : t('careerPuzzle.noNextSteps')}
          </Typography>
          {inlineLinkReport ? linkReport('empty', 'not_offered') : null}
        </>
        )
      ) : !selectedCategory ? (
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 3 }}>
          {t('careerPuzzle.selectCategoryHint')}
        </Typography>
      ) : (
        <Stack
          spacing={1.5}
          sx={{
            opacity: selecting ? 0.55 : 1,
            pointerEvents: selecting ? 'none' : 'auto',
          }}
        >
          {visibleSteps.map((step, index) => {
            const pieceKey = String(step.piece.id);
            const target = puzzleSaveTarget(step.piece);
            const saveKey = target ? puzzleSaveKey(target.entityType, target.entityId) : '';
            return (
              <NextStepCard
                key={pieceKey}
                step={step}
                index={index}
                onSelect={onSelect}
                onMore={(selected) => openPieceDetail(selected, 'direct')}
                onToggleCool={target ? onToggleCool : undefined}
                coolSelected={Boolean(isCool?.(step.piece))}
                coolPending={Boolean(saveKey) && coolPendingKey === saveKey}
                nudgeSx={getButtonNudgeSx(pieceKey)}
                nudgeInteractionHandlers={interactionHandlers}
              />
            );
          })}
          {hasMoreOptions || hasPreviousOptions ? (
            <Stack
              direction="row"
              spacing={1}
              justifyContent="center"
              alignItems="center"
              sx={{ pt: 0.5 }}
            >
              {pageLoading ? <CircularProgress size={16} /> : null}
              {hasPreviousOptions ? (
                <Button
                  variant="text"
                  size="small"
                  onClick={showPreviousOptions}
                  disabled={pageLoading}
                >
                  {t('careerPuzzle.firstOptions')}
                </Button>
              ) : null}
              {hasMoreOptions ? (
                <Button
                  variant="outlined"
                  size="small"
                  onClick={showMoreOptions}
                  disabled={pageLoading}
                >
                  {t('careerPuzzle.moreOptions')}
                </Button>
              ) : null}
            </Stack>
          ) : null}
        </Stack>
      )}

      {footerLinkReport ? linkReport('prompt', 'not_offered') : null}

      <PuzzlePieceDetailDialog
        pieceId={detailPiece?.id || null}
        pieceFallback={detailPiece}
        open={Boolean(detailPiece)}
        onClose={handleCloseDetail}
        onAdd={handleAddFromDetail}
        adding={selecting}
        showAdd={detailPlacement !== 'blocked'}
        coolSelected={Boolean(detailPiece && isCool?.(detailPiece))}
        coolPending={Boolean(detailSaveKey) && coolPendingKey === detailSaveKey}
        onToggleCool={onToggleCool && detailTarget ? () => onToggleCool(detailPiece) : undefined}
      />
    </Box>
  );
}
