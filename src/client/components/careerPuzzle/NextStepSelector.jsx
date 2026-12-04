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
import { useDraggable, useDroppable } from '@dnd-kit/core';
import { useTranslation } from 'react-i18next';
import {
  getAllowedNextCategories,
  getPreferredNextCategory,
} from '../../../constants/puzzleCategories';
import { getCategoryColors } from './puzzleVisuals';
import { IndustrySectorOptionLabel } from '../profile/IndustrySectorChip';
import { nextStepDragId, PUZZLE_REMOVE_DROPPABLE_ID } from './puzzleDnD';
import PuzzlePieceDetailDialog from './PuzzlePieceDetailDialog';
import PuzzleCoolButton, { PATH_ACTION_BTN_SX } from './PuzzleCoolButton';
import MissingLinkReport from './MissingLinkReport';
import { localizedPuzzleText } from '../../hooks/useCareerPuzzleQueries';
import { puzzleSaveKey, puzzleSaveTarget } from '../../utils/puzzleJobSaves';
import { degreeLevelLabel, titleWithDegree } from './studyProgramTitle';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import { useEvalActionNudge } from '../../hooks/useEvalActionNudge';

const MAX_STEPS_PER_CATEGORY = 3;

const cardEnter = keyframes`
  from { opacity: 0; transform: translateY(16px); }
  to { opacity: 1; transform: translateY(0); }
`;

const ACTION_BTN_SX = PATH_ACTION_BTN_SX;

function stopDragPropagation(event) {
  event.stopPropagation();
}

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
  dragDisabled = false,
  statusText = '',
  actionLabel = '',
  hideAdd = false,
  placement = 'direct',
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
  const suppressClickRef = useRef(false);
  const dragId = nextStepDragId(`${placement}:${piece.id}`);

  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: dragId,
    data: { type: 'next-step', piece, placement },
    disabled: dragDisabled || hideAdd,
  });

  useEffect(() => {
    if (isDragging) suppressClickRef.current = true;
  }, [isDragging]);

  useEffect(() => {
    const timer = setTimeout(
      () => setEnterComplete(true),
      (enterDelaySec + 0.4) * 1000 + 50
    );
    return () => clearTimeout(timer);
  }, [enterDelaySec]);

  const { animation: nudgeAnimation, ...nudgeRest } = nudgeSx || {};

  const handleAdd = () => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    onSelect(piece);
  };

  return (
    <Box
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      sx={{
        boxSizing: 'border-box',
        display: 'block',
        width: '100%',
        cursor: dragDisabled || hideAdd ? 'default' : isDragging ? 'grabbing' : 'grab',
        borderRadius: 3,
        border: '2px solid',
        borderColor: colors.border,
        bgcolor: colors.bg,
        p: 2,
        transition: 'box-shadow 0.15s ease',
        opacity: isDragging ? 0.35 : 1,
        touchAction: 'none',
        ...nudgeRest,
        animation: isDragging
          ? 'none'
          : nudgeAnimation
            || (enterComplete
              ? 'none'
              : `${cardEnter} 0.4s ease-out ${enterDelaySec}s both`),
        '&:hover': {
          transform: isDragging || nudgeAnimation ? undefined : 'translateY(-3px) scale(1.01)',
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
        onPointerDown={stopDragPropagation}
        onMouseDown={stopDragPropagation}
        onTouchStart={stopDragPropagation}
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
        <Box
          sx={{ mt: 0.5 }}
          onPointerDown={stopDragPropagation}
          onMouseDown={stopDragPropagation}
          onTouchStart={stopDragPropagation}
        >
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

/** Lightweight preview used in the drag overlay. */
export function NextStepDragPreview({ piece }) {
  const { t } = useTranslation('dashboard');
  const lang = baseUILanguage();
  if (!piece) return null;
  const colors = getCategoryColors(piece.category);
  const title = pieceDisplayTitle(piece, lang, t);
  const description = localizedPuzzleText(piece.shortDescription, lang);
  const categoryLabel = t(`careerPuzzle.categories.${piece.category}`, {
    defaultValue: String(piece.category || '').replace(/_/g, ' '),
  });

  return (
    <Box
      sx={{
        width: '100%',
        maxWidth: 420,
        borderRadius: 3,
        border: '2px solid',
        borderColor: colors.border,
        bgcolor: colors.bg,
        p: 2,
        boxShadow: 6,
        cursor: 'grabbing',
      }}
    >
      <NextStepCardContent
        title={title}
        description={description}
        colors={colors}
        categoryLabel={categoryLabel}
      />
    </Box>
  );
}

/**
 * Visual choice grid for next puzzle pieces — category first, then matching steps.
 * Also acts as the drop zone for removing the last path tip.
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
  removeDropEnabled = false,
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
}) {
  const { t } = useTranslation('dashboard');
  const [detailPiece, setDetailPiece] = useState(null);
  const [detailPlacement, setDetailPlacement] = useState('direct');
  const [selectedCategory, setSelectedCategory] = useState(null);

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
  const { setNodeRef, isOver } = useDroppable({
    id: PUZZLE_REMOVE_DROPPABLE_ID,
    disabled: !removeDropEnabled,
  });
  const { interactionHandlers, getButtonNudgeSx } = useEvalActionNudge({
    enabled:
      !loading &&
      !selecting &&
      !removeDropEnabled &&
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
  const searching = queryText.length > 0 || domainActive;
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
    && !removeDropEnabled
    && !isOver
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

  const searchField = onSearchQueryChange ? (
    <Box sx={{ mb: 1.5 }}>
      <TextField
        fullWidth
        size="small"
        value={searchQuery}
        onChange={(event) => onSearchQueryChange(event.target.value)}
        placeholder={t('careerPuzzle.findStepPlaceholder')}
        inputProps={{ 'aria-label': t('careerPuzzle.findStep') }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon fontSize="small" />
            </InputAdornment>
          ),
        }}
        disabled={removeDropEnabled}
      />
      {onSearchDomainChange ? (
        <Autocomplete
          sx={{ mt: 1 }}
          size="small"
          options={domainOptions}
          value={domainOption}
          onChange={(_event, next) => onSearchDomainChange(next?.value || '')}
          getOptionLabel={(option) => option?.label || ''}
          isOptionEqualToValue={(option, value) => option?.value === value?.value}
          clearOnEscape
          disabled={removeDropEnabled}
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
  ) : null;

  if (loading && !searching) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', py: 2 }}>
        {gap ? (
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
    <Box
      ref={setNodeRef}
      sx={{
        borderRadius: 3,
        border: '2px dashed',
        borderColor: isOver ? 'error.main' : 'transparent',
        bgcolor: (theme) =>
          isOver ? `${theme.palette.error.main}14` : 'transparent',
        p: isOver || removeDropEnabled ? 1.5 : 0,
        transition: 'border-color 0.15s ease, background-color 0.15s ease, padding 0.15s ease',
        minHeight: removeDropEnabled ? 120 : undefined,
      }}
    >
      <Typography variant="h6" fontWeight={700} sx={{ mb: 1.5 }}>
        {isOver
          ? t('careerPuzzle.dropToRemove')
          : gap
            ? t('careerPuzzle.gapTitle', { from: gap.fromTitle, to: gap.toTitle })
            : atStepLimit
              ? t('careerPuzzle.pathCompleteTitle')
              : t('careerPuzzle.chooseNext')}
      </Typography>

      {searchField}

      {gap && !isOver ? (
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
          sx={{
            mb: 1.5,
            opacity: isOver ? 0.55 : 1,
            pointerEvents: removeDropEnabled ? 'none' : 'auto',
          }}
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
        <Stack spacing={1.5} sx={{ opacity: selecting || isOver ? 0.55 : 1 }}>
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
                  dragDisabled={selecting || removeDropEnabled || blocked}
                  hideAdd={blocked}
                  placement={result.placement === 'gap' ? 'gap' : 'direct'}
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
            {removeDropEnabled
              ? t('careerPuzzle.dropToRemoveHint')
              : atStepLimit
                ? t('careerPuzzle.pathCompleteHint', { count: maxUserSteps })
                : t('careerPuzzle.noNextSteps')}
          </Typography>
          {inlineLinkReport ? linkReport('empty', 'not_offered') : null}
        </>
        )
      ) : !selectedCategory ? (
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 3 }}>
          {isOver
            ? t('careerPuzzle.dropToRemoveHint')
            : t('careerPuzzle.selectCategoryHint')}
        </Typography>
      ) : (
        <Stack
          spacing={1.5}
          sx={{
            opacity: selecting || isOver ? 0.55 : 1,
            pointerEvents: selecting || removeDropEnabled ? 'none' : 'auto',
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
                dragDisabled={selecting || removeDropEnabled}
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
