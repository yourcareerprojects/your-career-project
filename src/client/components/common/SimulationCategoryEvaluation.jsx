import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Typography,
  Grid,
  LinearProgress,
  Tooltip,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import RouteIcon from '@mui/icons-material/Route';
import ThumbUpAltOutlinedIcon from '@mui/icons-material/ThumbUpAltOutlined';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  pointerWithin,
  rectIntersection,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  getEvaluationVisibleSlotCount,
  countEvaluatedRoles,
  isEvaluationComplete,
} from '../../utils/simulationRoleRanking';
import {
  buildCombinedRankingSeenRolesKey,
  getCombinedRankingRowId,
  getCombinedRankingVisitBaseline,
  resolveCombinedRankingAccentCategoryKey,
  trackCombinedRankingRolesForVisit,
} from '../../utils/combinedRankingRoleAccent';
import { getCategoryColors, rankingPuzzleCategory } from '../careerPuzzle/puzzleVisuals';
import { PATH_ACTION_BTN_SX } from '../careerPuzzle/PuzzleCoolButton';
import { getCareerStepMatchScorePercent } from '../../utils/careerStepMatchScore';
import { getRoleTitleForLocale, getRoleTitleEnglishForMatch } from '../../utils/roleTitleDisplay';
import { storeSimulationResultDetails } from '../../utils/simulationResultSessionStore';
import { localizedPuzzleText } from '../../hooks/useCareerPuzzleQueries';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import { degreeLevelLabel, titleWithDegree } from '../careerPuzzle/studyProgramTitle';
import { catalogRankingEvaluation, puzzleSaveKey } from '../../utils/puzzleJobSaves';
import RoleEvaluationActionButtons from './RoleEvaluationActionButtons';
import localizedContentService from '../../utils/localizedContentService';
import { CareerStepRoleInlineBody, formatSeniorityChipLabel, RoleFitPreparingPlaceholder } from './CareerStepRoleSections';
import { WRAP_CHIP_LABEL_SX } from '../../constants/iconChipStyles';
import PuzzlePieceDetailDialog from '../careerPuzzle/PuzzlePieceDetailDialog';
import { useEvalActionNudge } from '../../hooks/useEvalActionNudge';
import { useRoleFitExplanation } from '../../hooks/useRoleFitExplanation';
import { useCtaNudgeAnimation } from '../../hooks/useCtaNudgeAnimation';
import { useSwipePanelExpansion } from '../../hooks/useSwipePanelExpansion';
import {
  SWIPE_EXIT_MS,
  useRoleEvaluationSwipe,
} from '../../hooks/useRoleEvaluationSwipe';
import { scheduleScrollRoleVoteViewToTop } from '../../utils/scrollDocumentToTop';

/** Matches `Layout` main `mt` so the card sticky header sits below the fixed app bar. */
const LAYOUT_APP_BAR_HEIGHT_PX = 64;

/** Top accent border on role evaluation cards (category color). */
const CARD_ACCENT_TOP_BORDER_PX = 3;

/** Swipe direction labels overlap the card just below the sticky header. */
const SWIPE_CUE_OVERLAP_BELOW_HEADER_PX = 10;
const SWIPE_CUE_FALLBACK_TOP_PX = 118;
/** Show direction labels earlier than the gesture commit threshold. */
const SWIPE_CUE_ACTIVATION_PX = 6;
/** Distance over which cue opacity/scale reach full strength. */
const SWIPE_CUE_RAMP_PX = 36;

const SWIPE_CUE_TYPOGRAPHY_SX = {
  fontWeight: 900,
  fontSize: { xs: '1.85rem', sm: '2.35rem', md: '2.85rem' },
  lineHeight: 1.15,
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  whiteSpace: 'nowrap',
  display: 'inline-block',
};

const swipeCueLabelBackdropSx = (theme, accentColor) => ({
  px: { xs: 1, sm: 1.25 },
  py: { xs: 0.35, sm: 0.5 },
  borderRadius: 1.25,
  bgcolor:
    theme.palette.mode === 'dark'
      ? 'rgba(18, 18, 18, 0.72)'
      : 'rgba(255, 255, 255, 0.92)',
  boxShadow:
    theme.palette.mode === 'dark'
      ? `0 2px 14px rgba(0, 0, 0, 0.45), inset 0 0 0 1px rgba(255, 255, 255, 0.08)`
      : `0 2px 14px rgba(0, 0, 0, 0.12), inset 0 0 0 1px ${accentColor}22`,
});

const swipeCueTextShadowSx = (theme) =>
  theme.palette.mode === 'dark'
    ? '0 1px 2px rgba(0, 0, 0, 0.85)'
    : '0 1px 2px rgba(255, 255, 255, 0.95)';

/**
 * Single-row layout once the card is wide enough to keep the title readable.
 * A 768px window still shows the nav drawer, so the card itself is the measure.
 */
const RANK_CARD_DESKTOP = '@media (min-width: 768px)';

/** Same shape as the path-page actions. Content-sized so the filled button stays the one emphasis. */
const rankCardActionBtnSx = {
  ...PATH_ACTION_BTN_SX,
  flex: '0 0 auto',
};

const rankCardShadowSx = (theme) => (
  theme.palette.mode === 'dark'
    ? '0 1px 2px rgba(0, 0, 0, 0.35)'
    : '0 1px 2px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.05)'
);

/** Outside-the-box: More / Save use headline red (`tokens.css` --color-ootb-*). */
const OOTB_ACTION_BUTTON_SX = {
  bgcolor: 'var(--color-ootb-action)',
  color: 'var(--color-ootb-action-contrast)',
  '&:hover': { bgcolor: 'var(--color-ootb-action-hover)' },
};

const CARD_ENTER_MS = 360;
/** Softer ease — decelerate into place so the card feels like it settles from behind. */
const CARD_ENTER_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
/** Start slightly smaller/dimmer so the next role reads as coming from behind the deck. */
const CARD_ENTER_FROM_TRANSFORM = 'translate3d(0, 0, 0) scale(0.9)';
const CARD_ENTER_TO_TRANSFORM = 'translate3d(0, 0, 0) scale(1)';
const CARD_ENTER_FROM_OPACITY = 0;

/** Animates a swiped-away card off-screen while the next card appears underneath. */
function RoleEvaluationExitShell({
  direction,
  startOffsetX,
  children,
  swipeStageRef = null,
  expandSwipeToPanel = false,
  cardHeight,
}) {
  const theme = useTheme();
  const shellRef = useRef(null);
  const measureRef = useRef(null);
  const [offsetX, setOffsetX] = useState(startOffsetX);

  const panelFrame = useSwipePanelExpansion({
    active: expandSwipeToPanel,
    stageRef: swipeStageRef,
    measureRef,
  });

  const setShellRef = useCallback((node) => {
    shellRef.current = node;
    measureRef.current = node;
  }, []);

  useLayoutEffect(() => {
    const width = panelFrame?.width || shellRef.current?.getBoundingClientRect?.().width || 320;
    const exitDistance = Math.max(width * 1.15, 280);
    const finalOffset = direction === 'right' ? exitDistance : -exitDistance;
    const frame = requestAnimationFrame(() => setOffsetX(finalOffset));
    return () => cancelAnimationFrame(frame);
  }, [direction, startOffsetX, panelFrame?.width]);

  const shellSx = {
    pointerEvents: 'none',
    transform: `translateX(${offsetX}px)`,
    transition: `transform ${SWIPE_EXIT_MS}ms ease-in`,
    overflow: 'visible',
    display: 'flex',
    flexDirection: 'column',
  };

  if (panelFrame) {
    return (
      <>
        {(panelFrame.height || cardHeight) ? (
          <Box
            aria-hidden
            sx={{ height: panelFrame.height || cardHeight, pointerEvents: 'none' }}
          />
        ) : null}
        <Box
          ref={setShellRef}
          sx={{
            ...shellSx,
            position: 'fixed',
            top: `${panelFrame.top}px`,
            left: `${panelFrame.left}px`,
            width: `${panelFrame.width}px`,
            minHeight: panelFrame.height || cardHeight,
            zIndex: theme.zIndex.modal - 1,
          }}
        >
          {children}
        </Box>
      </>
    );
  }

  return (
    <Box
      ref={setShellRef}
      sx={{
        ...shellSx,
        position: 'absolute',
        inset: 0,
        zIndex: 3,
        height: '100%',
      }}
    >
      {children}
    </Box>
  );
}

export function RoleEvaluationCard({
  role,
  categoryKey,
  isViewingSavedSimulation,
  savedSimulationId,
  onEvaluate,
  guardedNavigate,
  onOpenStepDetails,
  showEvalNudge = false,
  getButtonNudgeSx,
  nudgeInteractionHandlers,
  inlineDetails = false,
  showRoleWhileFitLoads = false,
  stickyTop = LAYOUT_APP_BAR_HEIGHT_PX,
  /**
   * Extra opaque band above the stuck title. Use when copy sits above the card:
   * without it, a strip of that copy stays visible in the seam while scrolling.
   */
  stickyTopCoverPx = 0,
  simulationIdForCards = null,
  onSwipeExitStart,
  swipeHandoffToParent = false,
  skipEnterAnimation = false,
  swipeStageRef = null,
  expandSwipeToPanel = false,
}) {
  const navigate = useNavigate();
  const theme = useTheme();
  const { t, i18n } = useTranslation('dashboard');
  const uiLang = i18n.resolvedLanguage || i18n.language || 'en';
  const roleTitle = getRoleTitleForLocale(role.title, uiLang);
  const roleDescription = localizedContentService.getLocalizedWithFallback(role.description, uiLang, '');
  const pct = getCareerStepMatchScorePercent(role);
  const simulationScopeId = simulationIdForCards || role?.simulationId || 'local';
  const { isSettled: roleFitSettled } = useRoleFitExplanation(role, simulationScopeId, {
    enabled: inlineDetails,
  });

  const nudgeSx = (buttonKey) => (
    showEvalNudge && typeof getButtonNudgeSx === 'function' ? getButtonNudgeSx(buttonKey) : {}
  );
  const nudgeHandlers = showEvalNudge ? nudgeInteractionHandlers : {};
  const accentColor =
    categoryKey === 'nextSteps' ? 'var(--color-primary)' : 'var(--color-ootb-action)';

  const handleMore = () => {
    if (typeof onOpenStepDetails === 'function') {
      onOpenStepDetails(role);
      return;
    }
    const stepId = role.stepId || role.id || getRoleTitleEnglishForMatch(role.title);
    try {
      sessionStorage.setItem('currentStepDetails', JSON.stringify(role));
      storeSimulationResultDetails(role, [stepId]);
    } catch {
      /* ignore */
    }
    const path =
      isViewingSavedSimulation && savedSimulationId
        ? `/saved-simulation/${savedSimulationId}/career-step/${encodeURIComponent(stepId)}`
        : `/simulation/result/${encodeURIComponent(stepId)}`;
    const navigateFunction = guardedNavigate || navigate;
    navigateFunction(path);
  };

  const useStickyCardLayout = inlineDetails;
  const enableSwipe = typeof onEvaluate === 'function';
  /** 'from' → mount pose (no transition); 'to' → animate forward; 'done' → idle. */
  const [enterPhase, setEnterPhase] = useState(
    skipEnterAnimation || !enableSwipe ? 'done' : 'from'
  );
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const cardRef = useRef(null);
  const commitEvaluation = useCallback((roleId, evaluationKey) => {
    if (typeof onEvaluate !== 'function') return;
    scheduleScrollRoleVoteViewToTop(cardRef.current);
    onEvaluate(roleId, evaluationKey);
  }, [onEvaluate]);
  const swipeCueAnchorRef = useRef(null);
  const measureRef = useRef(null);
  const [swipeCueTopPx, setSwipeCueTopPx] = useState(SWIPE_CUE_FALLBACK_TOP_PX);

  const evaluationButtonProps = {
    role,
    onEvaluate: typeof onEvaluate === 'function' ? commitEvaluation : onEvaluate,
    showEvalNudge,
    getButtonNudgeSx,
    nudgeInteractionHandlers: nudgeHandlers,
  };

  const swipe = useRoleEvaluationSwipe({
    enabled: enableSwipe,
    handoffExitToParent: swipeHandoffToParent,
    onExitStart: (payload) => {
      onSwipeExitStart?.({
        ...payload,
        cardHeight: measureRef.current?.offsetHeight,
      });
    },
    onSwipeLeft: () => commitEvaluation(role.id, 'dislike'),
    onSwipeRight: () => commitEvaluation(role.id, 'keep'),
    onInteractionStart: nudgeHandlers.onMouseEnter,
    onInteractionEnd: nudgeHandlers.onMouseLeave,
  });

  useLayoutEffect(() => {
    if (skipEnterAnimation || !enableSwipe || prefersReducedMotion) {
      setEnterPhase('done');
      return undefined;
    }
    setEnterPhase('from');
    let raf1 = 0;
    let raf2 = 0;
    let settleTimer = 0;
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setEnterPhase('to');
        settleTimer = window.setTimeout(() => setEnterPhase('done'), CARD_ENTER_MS);
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      window.clearTimeout(settleTimer);
    };
  }, [role.id, enableSwipe, skipEnterAnimation, prefersReducedMotion]);

  useLayoutEffect(() => {
    if (!enableSwipe) return undefined;

    const updateSwipeCueTop = () => {
      const cardEl = cardRef.current;
      const anchorEl = swipeCueAnchorRef.current;
      if (!cardEl || !anchorEl) return;

      const cardTop = cardEl.getBoundingClientRect().top;
      const anchorBottom = anchorEl.getBoundingClientRect().bottom;
      setSwipeCueTopPx(anchorBottom - cardTop - SWIPE_CUE_OVERLAP_BELOW_HEADER_PX);
    };

    updateSwipeCueTop();

    const observer = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(updateSwipeCueTop)
      : null;

    if (observer) {
      if (cardRef.current) observer.observe(cardRef.current);
      if (swipeCueAnchorRef.current) observer.observe(swipeCueAnchorRef.current);
    }

    window.addEventListener('resize', updateSwipeCueTop);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', updateSwipeCueTop);
    };
  }, [enableSwipe, role.id, useStickyCardLayout, roleTitle]);

  const isEntering = enableSwipe && enterPhase !== 'done';
  const isSwipeDragOrExit = enableSwipe && (swipe.dragging || Boolean(swipe.exiting));
  const isSwipeMotionActive = isEntering || isSwipeDragOrExit;

  const isSwipeExpanded = expandSwipeToPanel && enableSwipe && (
    swipe.dragging
    || swipe.exiting
    || Math.abs(swipe.offsetX) > SWIPE_CUE_ACTIVATION_PX
  );

  const panelFrame = useSwipePanelExpansion({
    active: isSwipeExpanded,
    stageRef: swipeStageRef,
    measureRef,
  });

  const setSwipeContainerRef = useCallback((node) => {
    swipe.containerRef.current = node;
    measureRef.current = node;
  }, [swipe.containerRef]);

  const cardTransform = (() => {
    if (!enableSwipe) return 'none';
    if (enterPhase === 'from') return CARD_ENTER_FROM_TRANSFORM;
    if (enterPhase === 'to') return CARD_ENTER_TO_TRANSFORM;
    if (isSwipeDragOrExit) return `translateX(${swipe.offsetX}px)`;
    return 'none';
  })();

  const cardOpacity = (() => {
    if (!enableSwipe) return 1;
    if (enterPhase === 'from') return CARD_ENTER_FROM_OPACITY;
    return 1;
  })();

  const cardTransition = (() => {
    if (!enableSwipe) return 'none';
    if (enterPhase === 'from') return 'none';
    if (enterPhase === 'to') {
      return `transform ${CARD_ENTER_MS}ms ${CARD_ENTER_EASING}, opacity ${CARD_ENTER_MS}ms ${CARD_ENTER_EASING}`;
    }
    if (swipe.dragging) return 'none';
    if (swipe.exiting) return `transform ${SWIPE_EXIT_MS}ms ease-in`;
    return 'none';
  })();

  const getSwipeCueProgress = (direction) => {
    if (swipe.exiting === direction) return 1;

    const offset = swipe.offsetX;
    const signedDistance = direction === 'right' ? offset : -offset;
    if (signedDistance <= SWIPE_CUE_ACTIVATION_PX) return 0;

    return Math.min(1, (signedDistance - SWIPE_CUE_ACTIVATION_PX) / SWIPE_CUE_RAMP_PX);
  };

  const swipeHintOpacity = (direction) => {
    const progress = getSwipeCueProgress(direction);
    if (!progress) return 0;
    return 0.88 + progress * 0.12;
  };

  const swipeCueScale = (direction) => {
    const progress = getSwipeCueProgress(direction);
    if (!progress) return 0.96;
    return 0.96 + progress * 0.04;
  };

  const activeSwipeLabelDirection = swipe.exiting
    || (swipe.offsetX > SWIPE_CUE_ACTIVATION_PX
      ? 'right'
      : swipe.offsetX < -SWIPE_CUE_ACTIVATION_PX
        ? 'left'
        : null);

  if (inlineDetails && !showRoleWhileFitLoads && !roleFitSettled) {
    return <RoleFitPreparingPlaceholder />;
  }

  const occupationColor = getCategoryColors('occupation').accent;
  const seniorityLabel = formatSeniorityChipLabel(role?.seniority);

  const inlineDetailsBlock = inlineDetails ? (
    <CareerStepRoleInlineBody
      stepDetails={role}
      simulationScopeId={simulationScopeId}
      plain
    />
  ) : null;

  const evaluationActionBlock = (
    <RoleEvaluationActionButtons layout="full" {...evaluationButtonProps} />
  );

  const fullEvaluationSection = (
    <Box sx={{ mb: inlineDetails ? 0 : 1.5 }}>
      {evaluationActionBlock}
    </Box>
  );

  const titleRow = (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: 0.5,
        mb: useStickyCardLayout ? 0 : 1,
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontWeight: 600,
          flex: 1,
          minWidth: 0,
          minHeight: inlineDetails && !useStickyCardLayout ? undefined : useStickyCardLayout ? undefined : '2.5em',
        }}
      >
        {roleTitle}
      </Typography>
    </Box>
  );

  const matchScoreBlock = (
    <Box sx={{ mb: 1 }}>
      <Typography variant="caption" color="text.secondary">
        {t('details.labels.matchScore')}
      </Typography>
      <LinearProgress variant="determinate" value={pct} sx={{ mt: 0.5, height: 8, borderRadius: 1 }} />
      <Typography variant="caption" color="text.secondary">
        {pct}%
      </Typography>
    </Box>
  );

  const moreDetailsBlock = !inlineDetails ? (
    <Box sx={{ mt: 1.5 }}>
      <Tooltip title={t('simulation.evaluationFlow.tooltips.moreDetails')} arrow>
        <span>
          <Button
            variant="contained"
            color={categoryKey === 'outsideTheBox' ? 'inherit' : 'primary'}
            size="small"
            startIcon={<ArrowForwardIcon sx={{ fontSize: '1rem' }} />}
            onClick={handleMore}
            {...nudgeHandlers}
            sx={{
              width: '100%',
              ...(categoryKey === 'outsideTheBox' ? OOTB_ACTION_BUTTON_SX : {}),
              ...nudgeSx('more'),
            }}
            aria-label={t('simulation.evaluationFlow.tooltips.moreDetails')}
          >
            {t('simulation.evaluationFlow.actions.more')}
          </Button>
        </span>
      </Tooltip>
    </Box>
  ) : null;

  const scrollableEvaluationContent = useStickyCardLayout ? (
    <>
      {inlineDetailsBlock}
      {moreDetailsBlock}
    </>
  ) : (
    <>
      {fullEvaluationSection}
      {inlineDetailsBlock}
      {moreDetailsBlock}
    </>
  );

  const cardBodyContent = (
    <>
      {!inlineDetails ? (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            mb: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 4,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            minHeight: '5.6em',
          }}
        >
          {roleDescription || 'No description available.'}
        </Typography>
      ) : null}
      {matchScoreBlock}
    </>
  );

  const swipeCueVisibility = (direction) => (
    getSwipeCueProgress(direction) > 0 || swipe.exiting === direction ? 'visible' : 'hidden'
  );

  const swipeSurfaceProps = enableSwipe ? swipe.bind : {};

  const swipeCueLayer = enableSwipe ? (
    <>
      <Box
        aria-hidden={activeSwipeLabelDirection !== 'left'}
        aria-live="polite"
        aria-atomic="true"
        sx={{
          position: 'absolute',
          top: swipeCueTopPx,
          left: { xs: 8, sm: 16 },
          zIndex: 6,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          opacity: swipeHintOpacity('left'),
          visibility: swipeCueVisibility('left'),
          transform: `translateY(-68%) scale(${swipeCueScale('left')})`,
          transformOrigin: 'left center',
          transition: swipe.dragging || swipe.exiting
            ? 'none'
            : `opacity ${SWIPE_EXIT_MS}ms ease, transform ${SWIPE_EXIT_MS}ms ease`,
        }}
      >
        <Typography
          variant="h4"
          component="span"
          sx={(theme) => ({
            ...SWIPE_CUE_TYPOGRAPHY_SX,
            ...swipeCueLabelBackdropSx(theme, theme.palette.error.main),
            color: 'error.main',
            textShadow: swipeCueTextShadowSx(theme),
          })}
        >
          {t('simulation.evaluationFlow.actions.dislike')}
        </Typography>
      </Box>
      <Box
        aria-hidden={activeSwipeLabelDirection !== 'right'}
        aria-live="polite"
        aria-atomic="true"
        sx={{
          position: 'absolute',
          top: swipeCueTopPx,
          right: { xs: 8, sm: 16 },
          zIndex: 6,
          pointerEvents: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          opacity: swipeHintOpacity('right'),
          visibility: swipeCueVisibility('right'),
          transform: `translateY(-68%) scale(${swipeCueScale('right')})`,
          transformOrigin: 'right center',
          transition: swipe.dragging || swipe.exiting
            ? 'none'
            : `opacity ${SWIPE_EXIT_MS}ms ease, transform ${SWIPE_EXIT_MS}ms ease`,
        }}
      >
        <Typography
          variant="h4"
          component="span"
          sx={(theme) => ({
            ...SWIPE_CUE_TYPOGRAPHY_SX,
            ...swipeCueLabelBackdropSx(theme, theme.palette.success.main),
            color: 'success.main',
            textShadow: swipeCueTextShadowSx(theme),
          })}
        >
          {t('simulation.evaluationFlow.actions.keep')}
        </Typography>
      </Box>
    </>
  ) : null;

  return (
    <>
      {panelFrame?.height ? (
        <Box
          aria-hidden
          sx={{ height: panelFrame.height, pointerEvents: 'none' }}
        />
      ) : null}
      <Box
        ref={setSwipeContainerRef}
        {...swipeSurfaceProps}
        sx={{
          ...(panelFrame
            ? {
                position: 'fixed',
                top: `${panelFrame.top}px`,
                left: `${panelFrame.left}px`,
                width: `${panelFrame.width}px`,
                minHeight: panelFrame.height,
                zIndex: theme.zIndex.modal - 1,
                overflow: 'visible',
              }
            : {
                position: 'relative',
                height: '100%',
                overflow: 'visible',
              }),
          touchAction: enableSwipe ? (swipe.dragging ? 'none' : 'manipulation') : 'auto',
          userSelect: enableSwipe && swipe.dragging ? 'none' : 'auto',
          WebkitUserSelect: enableSwipe && swipe.dragging ? 'none' : 'auto',
        }}
      >
        <Box
          sx={{
            height: '100%',
            overflowX: useStickyCardLayout || isSwipeExpanded ? 'visible' : 'hidden',
            overflowY: 'visible',
            transformOrigin: 'center center',
            transform: cardTransform,
            opacity: cardOpacity,
            transition: cardTransition,
            willChange: isSwipeMotionActive ? 'transform, opacity' : 'auto',
            // Keep the card in document flow while scaled so siblings do not jump.
            backfaceVisibility: 'hidden',
          }}
        >
      <Card
        ref={cardRef}
        variant={useStickyCardLayout ? 'elevation' : 'outlined'}
        elevation={0}
        sx={(theme) => ({
          position: 'relative',
          ...(useStickyCardLayout
            ? {
                border: 'none',
                borderRadius: 0,
                boxShadow: 'none',
                bgcolor: 'transparent',
              }
            : {
                borderStyle: 'solid',
                borderWidth: `${CARD_ACCENT_TOP_BORDER_PX}px 1px 1px 6px`,
                borderColor: `${accentColor} ${theme.palette.divider} ${theme.palette.divider} ${accentColor}`,
                borderRadius: 2,
                boxShadow: theme.shadows[1],
                bgcolor: 'background.paper',
              }),
          minHeight: inlineDetails ? undefined : 300,
          display: 'flex',
          flexDirection: 'column',
          height: inlineDetails ? 'auto' : '100%',
          overflow: 'visible',
          cursor: enableSwipe
            ? (swipe.dragging ? 'grabbing' : (useStickyCardLayout ? 'auto' : 'grab'))
            : 'auto',
        })}
      >
        <CardContent
          sx={{
            display: 'flex',
            flexDirection: 'column',
            flexGrow: 1,
            justifyContent: inlineDetails ? 'flex-start' : 'space-between',
            gap: 0,
            overflow: 'visible',
            p: useStickyCardLayout ? 0 : 2,
            '&:last-child': { pb: useStickyCardLayout ? 0 : 2 },
          }}
        >
          {useStickyCardLayout ? (
            <>
              <Box
                ref={swipeCueAnchorRef}
                sx={{
                  position: 'sticky',
                  // Negative top pulls this band into the seam above the title.
                  // The padding keeps the title itself on the stick line.
                  top: `${stickyTop - stickyTopCoverPx}px`,
                  pt: stickyTopCoverPx ? `${stickyTopCoverPx}px` : 0,
                  zIndex: 2,
                  bgcolor: 'background.paper',
                  pb: 1.5,
                }}
              >
                <Typography
                  variant="h5"
                  component="h2"
                  sx={{ fontWeight: 700, wordBreak: 'break-word', lineHeight: 1.25 }}
                >
                  {roleTitle}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
                  <Chip
                    label={t('careerPuzzle.categories.occupation')}
                    sx={{
                      fontWeight: 600,
                      bgcolor: occupationColor,
                      color: '#fff',
                      '&:hover': { bgcolor: occupationColor },
                      ...WRAP_CHIP_LABEL_SX,
                    }}
                  />
                  {seniorityLabel ? (
                    <Chip label={seniorityLabel} variant="outlined" sx={WRAP_CHIP_LABEL_SX} />
                  ) : null}
                </Box>
              </Box>
              <Box sx={{ mt: 1.5 }}>
                {inlineDetailsBlock}
              </Box>
              <Box
                sx={{
                  position: 'sticky',
                  bottom: 0,
                  zIndex: 2,
                  mt: 3,
                  pt: 2,
                  // Room under the outlines. Flush with the scroll edge, the
                  // bottom stroke is clipped on mobile.
                  pb: 1.5,
                  bgcolor: 'background.paper',
                  borderTop: '1px solid',
                  borderColor: 'divider',
                  boxShadow: (theme) => `0 -24px 0 ${theme.palette.background.paper}`,
                }}
              >
                {evaluationActionBlock}
              </Box>
            </>
          ) : (
            <Box>
              <Box ref={swipeCueAnchorRef}>
                {titleRow}
                {cardBodyContent}
              </Box>
              {scrollableEvaluationContent}
            </Box>
          )}
        </CardContent>
      </Card>
      </Box>
      {swipeCueLayer ? (
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 5,
            pointerEvents: 'none',
            overflow: 'visible',
          }}
        >
          {swipeCueLayer}
        </Box>
      ) : null}
      </Box>
    </>
  );
}

const GROUP_KEYS = ['keep', 'skip', 'dislike'];

/** Column headings in ranked view: align with Chip colors (keep=success green, skip=grey, dislike=error red). */
function rankGroupHeadingSx(groupKey) {
  switch (groupKey) {
    case 'keep':
      return { color: 'success.main', fontWeight: 700 };
    case 'skip':
      return { color: 'text.secondary', fontWeight: 700 };
    case 'dislike':
      return { color: 'error.main', fontWeight: 700 };
    default:
      return { color: 'text.secondary', fontWeight: 700 };
  }
}

const getRankRowId = (row, fallbackIndex) => {
  const byId = row?.id ?? row?.step?.id ?? row?.stepId;
  if (byId != null && byId !== '') return String(byId);
  const title = row?.step?.title ?? row?.title;
  if (title != null && title !== '') return getRoleTitleEnglishForMatch(title);
  return `row-${fallbackIndex}`;
};

const getContainerId = (groupKey) => `container:${groupKey}`;
// The id stays the same when a card changes column. The drop animation measures
// this node, so a group prefix would send the overlay back to the old column.
const getItemId = (rowId) => `item:${rowId}`;

const parseContainerId = (id) => {
  if (typeof id !== 'string') return null;
  if (!id.startsWith('container:')) return null;
  return id.replace('container:', '');
};

const parseItemId = (id) => {
  if (typeof id !== 'string') return null;
  if (!id.startsWith('item:')) return null;
  const rowId = id.slice('item:'.length);
  return rowId ? { rowId } : null;
};

/** Columns are the only drop targets, so cards in the same group do not shift apart. */
function categoryContainerCollision(args) {
  const pointerCollisions = pointerWithin(args);
  if (pointerCollisions.length > 0) return pointerCollisions;
  return rectIntersection(args);
}

function RankingNewChip() {
  const { t } = useTranslation('dashboard');
  return (
    <Chip
      size="small"
      label={t('simulation.evaluationFlow.newItem')}
      sx={{
        height: 22,
        mr: 1,
        fontWeight: 700,
        color: '#fff',
        bgcolor: 'var(--color-ootb-action)',
        verticalAlign: 'middle',
        '& .MuiChip-label': { px: 0.75 },
      }}
    />
  );
}

const RANK_KIND_LABEL_KEY = {
  occupation: 'simulation.evaluationFlow.kindLabel.occupation',
  university: 'simulation.evaluationFlow.kindLabel.university',
  apprenticeship: 'simulation.evaluationFlow.kindLabel.apprenticeship',
  school: 'simulation.evaluationFlow.kindLabel.school',
  further_education: 'simulation.evaluationFlow.kindLabel.further_education',
};

function rankingKindLabel(t, item) {
  const category = rankingPuzzleCategory(item);
  const key = RANK_KIND_LABEL_KEY[category];
  if (!key) return null;
  return { text: t(key), color: getCategoryColors(category).border };
}

function titleLangFrom(language) {
  const base = String(language || 'de').toLowerCase().split('-')[0];
  return base === 'de' ? 'de' : base;
}

/**
 * Saved ranking card. Listeners stay on the handle so the card body can scroll.
 * Mobile is a 2-column grid; from 768px the handle, title, and actions share one row.
 */
function RankingListCard({
  id,
  dragData,
  title,
  titleLang,
  isNew = false,
  borderColor = '',
  kindLabel = '',
  kindColor = '',
  onMore,
  onPlanPath,
  onRemove,
  primaryAccent = 'default',
}) {
  const { t } = useTranslation('dashboard');
  const {
    attributes,
    listeners,
    setNodeRef,
    isDragging,
  } = useDraggable({ id, data: dragData });
  const resolvedBorder = borderColor
    || (primaryAccent === 'ootb' ? 'var(--color-ootb-action)' : 'var(--color-primary)');

  return (
    <Box
      sx={{
        width: '100%',
        minWidth: 0,
        maxWidth: '100%',
      }}
    >
    <Card
      ref={setNodeRef}
      variant="outlined"
      sx={(theme) => ({
        width: '100%',
        maxWidth: '100%',
        minWidth: 0,
        boxSizing: 'border-box',
        borderLeftWidth: 4,
        borderLeftStyle: 'solid',
        borderLeftColor: resolvedBorder,
        backgroundColor: 'background.paper',
        boxShadow: rankCardShadowSx(theme),
        opacity: isDragging ? 0.4 : 1,
      })}
    >
      <CardContent
        sx={{
          p: '16px',
          '&:last-child': { pb: '16px' },
          [RANK_CARD_DESKTOP]: {
            py: '12px',
            px: '16px',
            '&:last-child': { pb: '12px' },
          },
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) auto',
            gridTemplateAreas: '"title handle" "actions actions"',
            columnGap: 1,
            rowGap: '12px',
            alignItems: 'center',
            minWidth: 0,
            [RANK_CARD_DESKTOP]: {
              gridTemplateColumns: 'auto minmax(0, 1fr) max-content',
              gridTemplateAreas: '"handle title actions"',
              columnGap: 1.5,
              rowGap: 0,
            },
          }}
        >
          <Box sx={{ gridArea: 'title', minWidth: 0 }}>
            {kindLabel ? (
              <Typography
                component="p"
                sx={{
                  m: 0,
                  mb: 0.25,
                  color: kindColor || resolvedBorder,
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  lineHeight: 1.3,
                  letterSpacing: '0.01em',
                }}
              >
                {kindLabel}
              </Typography>
            ) : null}
            <Typography
              variant="body1"
              component="div"
              lang={titleLang}
              sx={{
                fontWeight: 600,
                minWidth: 0,
                overflowWrap: 'anywhere',
                hyphens: 'auto',
                WebkitHyphens: 'auto',
              }}
            >
              {isNew ? <RankingNewChip /> : null}
              {title}
            </Typography>
          </Box>
          <Tooltip
            title={t('simulation.evaluationFlow.tooltips.dragToReorder')}
            arrow
            disableTouchListener
          >
            <Box
              {...attributes}
              {...listeners}
              aria-label={t('simulation.evaluationFlow.reorderHandle')}
              sx={{
                gridArea: 'handle',
                width: 44,
                height: 44,
                minWidth: 44,
                minHeight: 44,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                justifySelf: 'end',
                flexShrink: 0,
                p: 0,
                borderRadius: 1,
                color: 'text.secondary',
                cursor: 'grab',
                touchAction: 'none',
                userSelect: 'none',
                WebkitUserSelect: 'none',
                '&:active': { cursor: 'grabbing' },
                '&:focus-visible': {
                  outline: '2px solid',
                  outlineColor: 'primary.main',
                  outlineOffset: 2,
                },
                [RANK_CARD_DESKTOP]: { justifySelf: 'start' },
              }}
            >
              <DragIndicatorIcon fontSize="small" />
            </Box>
          </Tooltip>
          <Box
            sx={{
              gridArea: 'actions',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '6px',
              minWidth: 0,
              [RANK_CARD_DESKTOP]: {
                flexWrap: 'nowrap',
                justifyContent: 'flex-end',
                gap: '8px',
              },
            }}
          >
            <Tooltip title={t('simulation.evaluationFlow.tooltips.moreDetails')} arrow>
              <Button
                variant="outlined"
                color="primary"
                size="small"
                startIcon={<ArrowForwardIcon />}
                onClick={onMore}
                sx={rankCardActionBtnSx}
              >
                {t('simulation.evaluationFlow.actions.more')}
              </Button>
            </Tooltip>
            {typeof onPlanPath === 'function' ? (
              <Tooltip title={t('simulation.evaluationFlow.tooltips.planPath')} arrow>
                <Button
                  variant="contained"
                  color={primaryAccent === 'ootb' ? 'inherit' : 'primary'}
                  size="small"
                  startIcon={<RouteIcon />}
                  onClick={onPlanPath}
                  sx={{
                    ...rankCardActionBtnSx,
                    ...(primaryAccent === 'ootb' ? OOTB_ACTION_BUTTON_SX : {}),
                  }}
                >
                  {t('simulation.evaluationFlow.actions.planPath')}
                </Button>
              </Tooltip>
            ) : null}
            {typeof onRemove === 'function' ? (
              <Tooltip title={t('simulation.addToPuzzleJob.removeTooltip')} arrow>
                <Button
                  variant="outlined"
                  color="inherit"
                  size="small"
                  startIcon={<RemoveCircleOutlineIcon sx={{ fontSize: '1rem' }} />}
                  onClick={onRemove}
                  sx={rankCardActionBtnSx}
                >
                  {t('simulation.addToPuzzleJob.remove')}
                </Button>
              </Tooltip>
            ) : null}
          </Box>
        </Box>
      </CardContent>
    </Card>
    </Box>
  );
}

const RankedRoleCard = React.memo(function RankedRoleCard({
  id,
  row,
  groupKey,
  onOpenStepDetails,
  onPlanPath,
  onRemove,
  categoryKey,
  borderColor = '',
  isNew = false,
  showKindLabel = false,
}) {
  const { t, i18n } = useTranslation('dashboard');
  const kind = showKindLabel ? rankingKindLabel(t, row) : null;
  const role = row.step;
  return (
    <RankingListCard
      id={id}
      dragData={{ type: 'item', groupKey, rowId: getRankRowId(row, 0) }}
      title={getRoleTitleForLocale(row.title, i18n.language)}
      titleLang={titleLangFrom(i18n.language)}
      isNew={isNew}
      borderColor={borderColor}
      kindLabel={kind?.text || ''}
      kindColor={kind?.color || ''}
      onMore={() => onOpenStepDetails(role, row)}
      onPlanPath={typeof onPlanPath === 'function' ? () => onPlanPath(role) : undefined}
      onRemove={typeof onRemove === 'function' ? () => onRemove(row) : undefined}
      primaryAccent={categoryKey === 'outsideTheBox' ? 'ootb' : 'default'}
    />
  );
});

function catalogCoolCardTitle(row, lang, t) {
  const raw = typeof row?.title === 'string'
    ? row.title
    : localizedPuzzleText(row?.title, lang);
  const title = raw || row?.entityId || '';
  if (row?.entityType !== 'studyProgram') return title;
  return titleWithDegree(title, degreeLevelLabel(t, row.degreeLevel));
}

/** Catalog item in the ranking. Drag it between Cool, don't know, and Uncool. */
function CatalogCoolRankCard({
  id,
  row,
  groupKey,
  onMore,
  onPlanPath,
  onRemove,
  isNew = false,
}) {
  const { t } = useTranslation('dashboard');
  const lang = baseUILanguage();
  const kind = rankingKindLabel(t, row);
  return (
    <RankingListCard
      id={id}
      dragData={{
        type: 'item',
        groupKey,
        rowId: puzzleSaveKey(row.entityType, row.entityId),
      }}
      title={catalogCoolCardTitle(row, lang, t)}
      titleLang={titleLangFrom(lang)}
      isNew={isNew}
      borderColor={getCategoryColors(rankingPuzzleCategory(row)).border}
      kindLabel={kind?.text || ''}
      kindColor={kind?.color || ''}
      onMore={() => onMore?.(row)}
      onPlanPath={
        row?.entityType === 'role' && typeof onPlanPath === 'function'
          ? () => onPlanPath(row)
          : undefined
      }
      onRemove={typeof onRemove === 'function' ? () => onRemove(row) : undefined}
    />
  );
}

function RankColumn({
  groupKey,
  title,
  rows,
  overGroupKey,
  children,
  collapsible = false,
  defaultCollapsed = false,
  showWhenEmpty = false,
  expandToken = 0,
  expandTokenReady = true,
  suppressAutoOpen = false,
  forceExpand = false,
}) {
  const { t } = useTranslation('dashboard');
  const [collapsed, setCollapsed] = useState(defaultCollapsed && !forceExpand);
  const expandTokenRef = useRef(expandToken);
  const expandBaselineSetRef = useRef(expandTokenReady);
  useEffect(() => {
    if (forceExpand) setCollapsed(false);
  }, [forceExpand]);
  useEffect(() => {
    // The first count after data is ready is the page-entry baseline. Growing past
    // that still opens the group. Catalog rows already in that count are roles the
    // person added, so the group opens instead of hiding them.
    // A drop sets suppressAutoOpen so that growth only updates the count.
    if (!expandTokenReady) {
      expandTokenRef.current = expandToken;
      return;
    }
    if (!expandBaselineSetRef.current) {
      expandBaselineSetRef.current = true;
      expandTokenRef.current = expandToken;
      if (expandToken > 0) setCollapsed(false);
      return;
    }
    // A drop into a closed group updates the count without opening it.
    if (expandToken > expandTokenRef.current && !suppressAutoOpen) setCollapsed(false);
    expandTokenRef.current = expandToken;
  }, [expandToken, expandTokenReady, suppressAutoOpen]);
  const containerId = getContainerId(groupKey);
  const { setNodeRef } = useDroppable({
    id: containerId,
    data: { type: 'container', groupKey },
  });
  const isOverContainer = overGroupKey === groupKey;
  const showRoleList = !collapsible || !collapsed;
  const hasContent = rows.length > 0 || showWhenEmpty;

  return (
    <Box
      ref={setNodeRef}
      sx={{
        mb: 2,
        borderRadius: 1.5,
        border: '1px dashed',
        borderColor: isOverContainer ? 'primary.main' : 'transparent',
        backgroundColor: isOverContainer ? 'action.hover' : 'transparent',
        transition: 'border-color 140ms ease, background-color 140ms ease',
        p: { xs: 0, md: 1 },
        minHeight: showRoleList ? 78 : 'auto',
        minWidth: 0,
        maxWidth: '100%',
      }}
    >
      <Box
        component={collapsible ? 'button' : 'div'}
        type={collapsible ? 'button' : undefined}
        onClick={collapsible ? () => setCollapsed((prev) => !prev) : undefined}
        aria-expanded={collapsible ? !collapsed : undefined}
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
          mb: showRoleList ? 1 : 0,
          width: '100%',
          border: 'none',
          background: 'none',
          padding: 0,
          cursor: collapsible ? 'pointer' : 'default',
          textAlign: 'left',
          color: 'inherit',
        }}
      >
        {collapsible ? (
          collapsed ? (
            <ExpandMoreIcon fontSize="small" color="action" aria-hidden />
          ) : (
            <ExpandLessIcon fontSize="small" color="action" aria-hidden />
          )
        ) : null}
        <Typography variant="subtitle1" component="span" sx={{ ...rankGroupHeadingSx(groupKey) }}>
          {title}
          {collapsible && rows.length > 0 ? ` (${rows.length})` : ''}
        </Typography>
      </Box>
      {showRoleList ? (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            minWidth: 0,
            '@media (min-width: 768px)': { gap: 1 },
          }}
        >
          {hasContent ? (
            children
          ) : (
            <Box
              sx={{
                minHeight: 56,
                borderRadius: 1,
                border: '1px dashed',
                borderColor: isOverContainer ? 'primary.main' : 'divider',
                backgroundColor: isOverContainer ? 'primary.50' : 'action.hover',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 140ms ease',
              }}
            >
              <Typography variant="caption" color="text.secondary">
                {t('simulation.evaluationFlow.dropHere')}
              </Typography>
            </Box>
          )}
        </Box>
      ) : null}
    </Box>
  );
}

export function RankedGroupsView({
  rankedRows,
  rankCategoryLabel,
  categoryKey,
  rankingDescription,
  showRankingDescription = true,
  resolveRowCategoryKey,
  guardedNavigate,
  isViewingSavedSimulation,
  savedSimulationId,
  simulationIdForCards,
  onReorderRankedRoles,
  onPlanPath,
  onOpenStepDetails = null,
  catalogCoolRows = [],
  onOpenCatalogCool,
  onPlanCatalogCool,
  onMoveCatalogItem,
  onRemoveCatalogItem,
  onRemoveRankedRole,
  puzzleCategoryColors = false,
  catalogSeenReady = true,
  expandRankGroups = false,
}) {
  const { t, i18n } = useTranslation('dashboard');
  const [activeId, setActiveId] = useState(null);
  const [roleDetail, setRoleDetail] = useState(null);
  const [roleDetailRow, setRoleDetailRow] = useState(null);
  const [overGroupKey, setOverGroupKey] = useState(null);
  // Column chosen on drop, applied before saved data catches up so the overlay
  // animates into the new column instead of back to the old one.
  const [placedGroup, setPlacedGroup] = useState({});
  const getRowCategoryKey = resolveRowCategoryKey || (() => categoryKey);
  const seenRolesStorageKey = useMemo(
    () =>
      buildCombinedRankingSeenRolesKey({
        isViewingSavedSimulation,
        savedSimulationId,
        simulationIdForCards,
      }),
    [isViewingSavedSimulation, savedSimulationId, simulationIdForCards]
  );

  // Track items shown this visit so later inserts keep the New label until a full reload.
  // Wait for catalog saves before the first baseline, so a slow load is not marked new.
  // Do not write localStorage here — that would clear the New label on SPA navigate-away/back.
  useEffect(() => {
    if (puzzleCategoryColors && !catalogSeenReady) return;
    const ids = [
      ...(rankedRows || []).map(getCombinedRankingRowId),
      ...(catalogCoolRows || []).map((row) => puzzleSaveKey(row.entityType, row.entityId)),
    ].filter(Boolean);
    if (!ids.length) return;
    trackCombinedRankingRolesForVisit(seenRolesStorageKey, ids);
  }, [rankedRows, catalogCoolRows, catalogSeenReady, puzzleCategoryColors, seenRolesStorageKey]);

  const closeRoleDetail = () => {
    setRoleDetail(null);
    setRoleDetailRow(null);
  };

  const openStepDetails = useCallback((role, row = null) => {
    if (typeof onOpenStepDetails === 'function') {
      onOpenStepDetails(role);
      return;
    }
    setRoleDetail(role || null);
    setRoleDetailRow(row);
  }, [onOpenStepDetails]);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 6 },
    }),
    useSensor(KeyboardSensor)
  );

  const actualGroupFor = useCallback((rowId) => {
    const ranked = (rankedRows || []).find((row, index) => getRankRowId(row, index) === rowId);
    if (ranked) return GROUP_KEYS.includes(ranked.userEvaluation) ? ranked.userEvaluation : null;
    const catalog = (catalogCoolRows || []).find((row) => (
      puzzleSaveKey(row.entityType, row.entityId) === rowId
    ));
    return catalog ? catalogRankingEvaluation(catalog) : null;
  }, [rankedRows, catalogCoolRows]);

  useEffect(() => {
    setPlacedGroup((current) => {
      const ids = Object.keys(current);
      if (!ids.length) return current;
      let changed = false;
      const next = {};
      ids.forEach((rowId) => {
        const actual = actualGroupFor(rowId);
        if (actual == null || actual === current[rowId]) {
          changed = true;
          return;
        }
        next[rowId] = current[rowId];
      });
      return changed ? next : current;
    });
  }, [actualGroupFor]);

  // Columns = rankedRows grouped by userEvaluation (roles[] SoT via getRankedBoard). No localStorage overlay.
  const groups = useMemo(() => {
    const grouped = { keep: [], skip: [], dislike: [] };
    (rankedRows || []).forEach((row, index) => {
      const dndId = getRankRowId(row, index);
      const groupKey = placedGroup[dndId] || row.userEvaluation;
      if (grouped[groupKey]) {
        grouped[groupKey].push({ ...row, _dndId: dndId, userEvaluation: groupKey });
      }
    });
    return grouped;
  }, [rankedRows, placedGroup]);

  const catalogByGroup = useMemo(() => {
    const grouped = { keep: [], skip: [], dislike: [] };
    (catalogCoolRows || []).forEach((row) => {
      const dndId = puzzleSaveKey(row.entityType, row.entityId);
      const groupKey = placedGroup[dndId] || catalogRankingEvaluation(row);
      grouped[groupKey].push({
        ...row,
        _dndId: dndId,
        userEvaluation: groupKey,
      });
    });
    return grouped;
  }, [catalogCoolRows, placedGroup]);

  const idToLocation = useMemo(() => {
    const map = new Map();
    GROUP_KEYS.forEach((groupKey) => {
      groups[groupKey].forEach((row, index) => {
        map.set(row._dndId, { groupKey, index });
      });
    });
    return map;
  }, [groups]);

  const catalogLocations = useMemo(() => {
    const map = new Map();
    GROUP_KEYS.forEach((groupKey) => {
      catalogByGroup[groupKey].forEach((row, index) => {
        map.set(row._dndId, { groupKey, index, row });
      });
    });
    return map;
  }, [catalogByGroup]);

  const applyMoveAndPersist = (nextGroups) => {
    if (typeof onReorderRankedRoles !== 'function') return;
    const flattened = GROUP_KEYS.flatMap((key) => nextGroups[key]).map((row, idx) => ({
      ...row,
      finalRank: idx + 1,
      userEvaluation: row.userEvaluation,
      step: { ...row.step, userEvaluation: row.userEvaluation },
    }));
    onReorderRankedRoles(flattened);
  };

  const moveRoleById = (rowId, sourceGroup, targetGroup) => {
    if (!targetGroup || sourceGroup === targetGroup) return;
    const nextGroups = {
      keep: [...groups.keep],
      skip: [...groups.skip],
      dislike: [...groups.dislike],
    };
    const sourceIdx = nextGroups[sourceGroup].findIndex((row) => row._dndId === rowId);
    if (sourceIdx < 0) return;

    const [picked] = nextGroups[sourceGroup].splice(sourceIdx, 1);
    if (!picked) return;
    nextGroups[targetGroup].push({
      ...picked,
      userEvaluation: targetGroup,
      step: { ...picked.step, userEvaluation: targetGroup },
    });
    applyMoveAndPersist(nextGroups);
  };

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragOver = (event) => {
    const sourceGroup = event.active?.data?.current?.groupKey;
    const targetGroup = parseContainerId(event.over?.id);
    if (!sourceGroup || !targetGroup || targetGroup === sourceGroup) {
      setOverGroupKey(null);
      return;
    }
    setOverGroupKey(targetGroup);
  };

  const handleDragCancel = () => {
    setActiveId(null);
    setOverGroupKey(null);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    setActiveId(null);
    setOverGroupKey(null);
    if (!over) return;

    const activeMeta = parseItemId(active.id);
    const sourceGroup = active.data?.current?.groupKey;
    const targetGroup = parseContainerId(over.id);
    if (!activeMeta || !sourceGroup || !targetGroup || targetGroup === sourceGroup) return;

    setPlacedGroup((current) => (
      current[activeMeta.rowId] === targetGroup
        ? current
        : { ...current, [activeMeta.rowId]: targetGroup }
    ));

    const catalogHit = catalogLocations.get(activeMeta.rowId);
    if (catalogHit) {
      onMoveCatalogItem?.(catalogHit.row, targetGroup);
      return;
    }
    moveRoleById(activeMeta.rowId, sourceGroup, targetGroup);
  };

  const activeCard = useMemo(() => {
    const parsed = parseItemId(activeId);
    if (!parsed) return null;
    const location = idToLocation.get(parsed.rowId);
    if (location) {
      const row = groups[location.groupKey][location.index];
      if (!row) return null;
      return { row, groupKey: location.groupKey, catalog: false };
    }
    const catalogHit = catalogLocations.get(parsed.rowId);
    if (!catalogHit) return null;
    return { row: catalogHit.row, groupKey: catalogHit.groupKey, catalog: true };
  }, [activeId, idToLocation, groups, catalogLocations]);

  const renderGroupItems = (groupKey) => [
    ...groups[groupKey].map((row) => {
      const id = getItemId(row._dndId);
      return (
        <RankedRoleCard
          key={id}
          id={id}
          row={row}
          groupKey={groupKey}
          onOpenStepDetails={openStepDetails}
          onPlanPath={onPlanPath}
          onRemove={onRemoveRankedRole}
          categoryKey={getRowCategoryKey(row)}
          borderColor={
            puzzleCategoryColors
              ? getCategoryColors(rankingPuzzleCategory(row)).border
              : ''
          }
          isNew={puzzleCategoryColors && getRowCategoryKey(row) === 'outsideTheBox'}
          showKindLabel={puzzleCategoryColors}
        />
      );
    }),
    ...catalogByGroup[groupKey].map((row) => {
      const id = getItemId(row._dndId);
      return (
        <CatalogCoolRankCard
          key={id}
          id={id}
          row={row}
          groupKey={groupKey}
          onMore={onOpenCatalogCool}
          onPlanPath={onPlanCatalogCool}
          onRemove={onRemoveCatalogItem}
          isNew={
            puzzleCategoryColors
            && resolveCombinedRankingAccentCategoryKey(
              { id: row._dndId },
              getCombinedRankingVisitBaseline(seenRolesStorageKey)
            ) === 'outsideTheBox'
          }
        />
      );
    }),
  ];

  const overlayKind = activeCard && (puzzleCategoryColors || activeCard.catalog)
    ? rankingKindLabel(t, activeCard.row)
    : null;

  return (
    <Box>
      {showRankingDescription ? (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {rankingDescription
            || t('simulation.evaluationFlow.finalRankingDescription', { category: rankCategoryLabel })}
        </Typography>
      ) : null}

      <DndContext
        sensors={sensors}
        collisionDetection={categoryContainerCollision}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <RankColumn
          groupKey="keep"
          title={t('simulation.evaluationFlow.actions.keep')}
          rows={[...groups.keep, ...catalogByGroup.keep]}
          overGroupKey={overGroupKey}
        >
          {renderGroupItems('keep')}
        </RankColumn>
        <RankColumn
          groupKey="skip"
          title={t('simulation.evaluationFlow.actions.skip')}
          rows={[...groups.skip, ...catalogByGroup.skip]}
          overGroupKey={overGroupKey}
          collapsible
          defaultCollapsed
          expandToken={catalogByGroup.skip.length}
          expandTokenReady={catalogSeenReady}
          suppressAutoOpen={Object.values(placedGroup).includes('skip')}
          forceExpand={expandRankGroups}
        >
          {renderGroupItems('skip')}
        </RankColumn>
        <RankColumn
          groupKey="dislike"
          title={t('simulation.evaluationFlow.actions.dislike')}
          rows={[...groups.dislike, ...catalogByGroup.dislike]}
          overGroupKey={overGroupKey}
          collapsible
          defaultCollapsed
          expandToken={catalogByGroup.dislike.length}
          expandTokenReady={catalogSeenReady}
          suppressAutoOpen={Object.values(placedGroup).includes('dislike')}
          forceExpand={expandRankGroups}
        >
          {renderGroupItems('dislike')}
        </RankColumn>

        <DragOverlay dropAnimation={{ duration: 180, easing: 'ease-out' }}>
          {activeCard ? (
            <Box
              sx={{
                transform: 'scale(1.02)',
                boxShadow: '0 8px 20px rgba(15, 23, 42, 0.16)',
                borderRadius: 1,
                maxWidth: 'min(420px, 100%)',
              }}
            >
              <Card
                variant="outlined"
                sx={{
                  minWidth: 0,
                  borderLeftWidth: 4,
                  borderLeftStyle: 'solid',
                  borderLeftColor: (puzzleCategoryColors || activeCard.catalog)
                    ? getCategoryColors(rankingPuzzleCategory(activeCard.row)).border
                    : (getRowCategoryKey(activeCard.row) === 'outsideTheBox'
                      ? 'var(--color-ootb-action)'
                      : 'var(--color-primary)'),
                }}
              >
                <CardContent sx={{ p: '16px', '&:last-child': { pb: '16px' } }}>
                  {overlayKind ? (
                    <Typography
                      component="p"
                      sx={{
                        m: 0,
                        mb: 0.25,
                        color: overlayKind.color,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        lineHeight: 1.3,
                      }}
                    >
                      {overlayKind.text}
                    </Typography>
                  ) : null}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                    <DragIndicatorIcon fontSize="small" color="action" />
                    <Typography
                      variant="body1"
                      lang={titleLangFrom(activeCard.catalog ? baseUILanguage() : i18n.language)}
                      sx={{
                        fontWeight: 600,
                        minWidth: 0,
                        overflowWrap: 'anywhere',
                        hyphens: 'auto',
                      }}
                    >
                      {puzzleCategoryColors && !activeCard.catalog && getRowCategoryKey(activeCard.row) === 'outsideTheBox' ? (
                        <RankingNewChip />
                      ) : null}
                      {activeCard.catalog
                        ? catalogCoolCardTitle(activeCard.row, baseUILanguage(), t)
                        : getRoleTitleForLocale(activeCard.row.title, i18n.language)}
                    </Typography>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ) : null}
        </DragOverlay>
      </DndContext>
      <PuzzlePieceDetailDialog
        pieceId={null}
        catalogEndpoint={
          roleDetail?.escoId
            ? { entityType: 'role', entityId: roleDetail.escoId }
            : null
        }
        roleDetails={roleDetail}
        simulationScopeId={simulationIdForCards || roleDetail?.simulationId || 'local'}
        open={Boolean(roleDetail)}
        onClose={closeRoleDetail}
        showAdd={false}
        onPlanPath={
          roleDetail && typeof onPlanPath === 'function'
            ? () => onPlanPath(roleDetail)
            : undefined
        }
        onRemove={
          roleDetailRow && typeof onRemoveRankedRole === 'function'
            ? () => {
                const row = roleDetailRow;
                closeRoleDetail();
                onRemoveRankedRole(row);
              }
            : undefined
        }
        removeLabel={t('simulation.addToPuzzleJob.remove')}
      />
    </Box>
  );
}

/**
 * @param {object} props
 */
export default function SimulationCategoryEvaluation({
  title,
  categoryKey,
  roles,
  phase,
  rankedRows,
  hasStarted,
  onEvaluate,
  onSeeRanking,
  guardedNavigate,
  isViewingSavedSimulation,
  savedSimulationId,
  simulationIdForCards,
  onReorderRankedRoles,
  onPlanPath,
}) {
  const { t } = useTranslation('dashboard');
  const theme = useTheme();
  const isMobileViewport = useMediaQuery(theme.breakpoints.down('sm'));
  const visibleSlotCount = getEvaluationVisibleSlotCount(isMobileViewport);
  const pending = useMemo(() => roles.filter((r) => r.userEvaluation == null), [roles]);
  const cardsToShow = useMemo(() => {
    if (isEvaluationComplete(roles)) return roles;
    return pending.slice(0, visibleSlotCount);
  }, [roles, pending, visibleSlotCount]);

  const evaluated = countEvaluatedRoles(roles);
  const total = roles.length;
  const complete = isEvaluationComplete(roles);
  /** First-time reveal after all roles are rated (ranking not opened yet). */
  const awaitingRankingReveal = complete && phase === 'eval' && !rankedRows?.length;

  const focusRoleId = useMemo(() => {
    if (phase !== 'eval' || awaitingRankingReveal || complete) return null;
    return cardsToShow[0]?.id ?? null;
  }, [phase, awaitingRankingReveal, complete, cardsToShow]);

  const evalNudge = useEvalActionNudge({ enabled: Boolean(focusRoleId) });
  const rankingRevealNudge = useCtaNudgeAnimation({ enabled: awaitingRankingReveal });
  const useEvalStickyLayout = phase === 'eval' && !awaitingRankingReveal && total > 0;
  const swipeStageRef = useRef(null);
  const [swipeExitOverlay, setSwipeExitOverlay] = useState(null);
  const [roleDetail, setRoleDetail] = useState(null);

  const handleSwipeExitStart = useCallback((role, { direction, offsetX, cardHeight }) => {
    setSwipeExitOverlay({ role, direction, offsetX, cardHeight });
  }, []);

  useEffect(() => {
    if (!swipeExitOverlay) return undefined;
    const timer = window.setTimeout(() => setSwipeExitOverlay(null), SWIPE_EXIT_MS);
    return () => clearTimeout(timer);
  }, [swipeExitOverlay]);

  const renderRoleEvaluationCard = useCallback(
    (role, { showEvalNudge = false, swipeHandoff = false, skipEnterAnimation = false, interactive = true } = {}) => (
      <RoleEvaluationCard
        role={role}
        categoryKey={categoryKey}
        isViewingSavedSimulation={isViewingSavedSimulation}
        savedSimulationId={savedSimulationId}
        onEvaluate={interactive ? onEvaluate : undefined}
        guardedNavigate={guardedNavigate}
        onOpenStepDetails={setRoleDetail}
        showEvalNudge={showEvalNudge && interactive}
        getButtonNudgeSx={evalNudge.getButtonNudgeSx}
        nudgeInteractionHandlers={evalNudge.interactionHandlers}
        inlineDetails={useEvalStickyLayout}
        simulationIdForCards={simulationIdForCards}
        swipeHandoffToParent={swipeHandoff && interactive}
        onSwipeExitStart={(payload) => handleSwipeExitStart(role, payload)}
        skipEnterAnimation={skipEnterAnimation}
        swipeStageRef={swipeStageRef}
        expandSwipeToPanel={isMobileViewport}
      />
    ),
    [
      categoryKey,
      evalNudge.getButtonNudgeSx,
      evalNudge.interactionHandlers,
      guardedNavigate,
      handleSwipeExitStart,
      isViewingSavedSimulation,
      onEvaluate,
      savedSimulationId,
      simulationIdForCards,
      useEvalStickyLayout,
      isMobileViewport,
    ]
  );

  const evaluationInstructionText = complete
    ? t('simulation.evaluationFlow.allRolesRated', { total })
    : hasStarted
        ? t(
            isMobileViewport
              ? 'simulation.evaluationFlow.continueMobile'
              : 'simulation.evaluationFlow.continue'
          )
        : t(
            isMobileViewport
              ? 'simulation.evaluationFlow.startMobile'
              : 'simulation.evaluationFlow.start'
          );

  if (phase === 'ranked' && Array.isArray(rankedRows) && rankedRows.length) {
    return (
      <Box
        sx={{
          mb: 4,
          p: { xs: 0, md: 3 },
          borderRadius: { xs: 0, md: 2 },
          bgcolor: { xs: 'transparent', md: 'var(--color-ranking-panel-bg)' },
          /* Match default `Paper` elevation on simulation detail headers */
          boxShadow: { xs: 'none', md: 1 },
        }}
      >
        <RankedGroupsView
          rankedRows={rankedRows}
          rankCategoryLabel={title}
          categoryKey={categoryKey}
          showRankingDescription={false}
          guardedNavigate={guardedNavigate}
          isViewingSavedSimulation={isViewingSavedSimulation}
          savedSimulationId={savedSimulationId}
          simulationIdForCards={simulationIdForCards}
          onReorderRankedRoles={onReorderRankedRoles}
          onPlanPath={onPlanPath}
        />
      </Box>
    );
  }

  return (
    <Box sx={{ mb: 4, overflowAnchor: 'none' }}>
      <Box sx={{ pb: useEvalStickyLayout ? 1 : 0 }}>
        <Box
          sx={{
            display: 'flex',
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            mb: 2,
            gap: 1.5,
            flexDirection: { xs: 'column', sm: 'row' },
          }}
        >
          <Typography
            variant="h4"
            component="h2"
            sx={{
              fontWeight: 'bold',
              flex: 1,
              minWidth: 0,
              typography: { xs: 'h5', sm: 'h4' },
              wordBreak: 'break-word',
              overflowWrap: 'anywhere',
              pr: { sm: 1 },
            }}
          >
            {title}
          </Typography>
          {!awaitingRankingReveal && (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ flexShrink: 0, alignSelf: { xs: 'stretch', sm: 'auto' } }}
            >
              {t('simulation.evaluationFlow.rolesEvaluated', { evaluated, total })}
            </Typography>
          )}
        </Box>
        {!awaitingRankingReveal && (
          <LinearProgress
            variant="determinate"
            value={total ? (evaluated / total) * 100 : 0}
            sx={{ height: 6, borderRadius: 3, mb: useEvalStickyLayout ? 1 : 2 }}
          />
        )}
        {useEvalStickyLayout && !awaitingRankingReveal && total > 0 ? (
          <Typography variant="body2" color="text.secondary">
            {evaluationInstructionText}
          </Typography>
        ) : null}
      </Box>

      {!total ? (
        <Typography variant="body2" color="text.secondary">
          {t('simulation.evaluationFlow.noRolesInCategory')}
        </Typography>
      ) : awaitingRankingReveal ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
          <Button
            variant="contained"
            color="primary"
            size="medium"
            startIcon={<ThumbUpAltOutlinedIcon />}
            onClick={onSeeRanking}
            {...rankingRevealNudge.nudgeInteractionHandlers}
            sx={{
              fontWeight: 600,
              px: 3,
              py: 1.5,
              fontSize: '1rem',
              ...rankingRevealNudge.nudgeSx,
            }}
          >
            {t('simulation.evaluationFlow.seeYourRanking')}
          </Button>
        </Box>
      ) : (
        <>
          {!useEvalStickyLayout ? (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {evaluationInstructionText}
            </Typography>
          ) : null}

          <Box
            ref={swipeStageRef}
            sx={{ position: 'relative', overflow: 'visible' }}
          >
            <Grid container spacing={{ xs: 2, sm: 3, md: 4 }} sx={{ mb: 2 }}>
              {cardsToShow.map((role) => (
                <Grid item xs={12} sm={6} md={6} lg={4} key={role.id}>
                  <Box sx={{ position: 'relative', height: '100%' }}>
                    {renderRoleEvaluationCard(role, {
                      showEvalNudge: role.id === focusRoleId,
                      swipeHandoff: useEvalStickyLayout,
                    })}
                  </Box>
                </Grid>
              ))}
            </Grid>
            {useEvalStickyLayout && swipeExitOverlay ? (
              <RoleEvaluationExitShell
                direction={swipeExitOverlay.direction}
                startOffsetX={swipeExitOverlay.offsetX}
                swipeStageRef={swipeStageRef}
                expandSwipeToPanel={isMobileViewport}
                cardHeight={swipeExitOverlay.cardHeight}
              >
                {renderRoleEvaluationCard(swipeExitOverlay.role, {
                  skipEnterAnimation: true,
                  interactive: false,
                })}
              </RoleEvaluationExitShell>
            ) : null}
          </Box>
        </>
      )}
      <PuzzlePieceDetailDialog
        pieceId={null}
        catalogEndpoint={
          roleDetail?.escoId
            ? { entityType: 'role', entityId: roleDetail.escoId }
            : null
        }
        roleDetails={roleDetail}
        simulationScopeId={simulationIdForCards || roleDetail?.simulationId || 'local'}
        open={Boolean(roleDetail)}
        onClose={() => setRoleDetail(null)}
        showAdd={false}
        onPlanPath={
          roleDetail && typeof onPlanPath === 'function'
            ? () => onPlanPath(roleDetail)
            : undefined
        }
      />
    </Box>
  );
}
