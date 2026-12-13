import React, { useLayoutEffect, useRef, useState } from 'react';
import { Box, Button, Chip, Typography, keyframes } from '@mui/material';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import { useTranslation } from 'react-i18next';
import {
  PROFILE_HISTORY_FILL,
  PROFILE_HISTORY_STROKE,
  getCategoryColors,
} from './puzzleVisuals';
import {
  PROFILE_SIDE_PAD,
  PROFILE_SIDE_TAB,
  PROFILE_TAB,
  PROFILE_TAB_PAD,
  buildProfilePuzzlePath,
  profileKnobOverhang,
  profileSideDirs,
} from './puzzlePieceShape';
import { localizedPuzzleText } from '../../hooks/useCareerPuzzleQueries';
import { useCtaNudgeAnimation } from '../../hooks/useCtaNudgeAnimation';
import { usePuzzlePhoneLayout } from './PuzzleDomainFilter';
import { degreeLevelLabel, titleWithDegree } from './studyProgramTitle';
import { orientationLabel } from '../../../constants/studyCredentials';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import PuzzleCoolButton, { PATH_ACTION_BTN_SX } from './PuzzleCoolButton';

const snapIn = keyframes`
  from { opacity: 0; transform: translateY(12px) scale(0.96); }
  to { opacity: 1; transform: translateY(0) scale(1); }
`;

const settleIn = keyframes`
  from { opacity: 0; }
  to { opacity: 1; }
`;

function TipSlot({ onClick }) {
  const { t } = useTranslation('dashboard');
  const phoneLayout = usePuzzlePhoneLayout();
  const { nudgeInteractionHandlers, nudgeSx } = useCtaNudgeAnimation({
    enabled: phoneLayout,
  });

  return (
    <Box
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
      aria-label={t('careerPuzzle.emptySlotAria')}
      {...(phoneLayout ? nudgeInteractionHandlers : {})}
      sx={{
        width: '100%',
        minHeight: 88,
        borderRadius: 3,
        border: '2px dashed',
        borderColor: 'primary.main',
        bgcolor: (theme) => theme.palette.action.hover,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: phoneLayout ? 1 : 0,
        px: 2,
        cursor: 'pointer',
        position: 'relative',
        zIndex: 100,
        touchAction: 'manipulation',
        ...(phoneLayout ? nudgeSx : {}),
      }}
    >
      {phoneLayout ? (
        <ArrowForwardIcon color="primary" aria-hidden sx={{ fontSize: '1.25rem' }} />
      ) : null}
      <Typography variant="body2" color="primary.main" fontWeight={600}>
        {t('careerPuzzle.emptySlot')}
      </Typography>
    </Box>
  );
}

function formatEndDate(endDate, t, lang) {
  if (!endDate?.month || !endDate?.year) return '';
  const month = Number(endDate.month);
  const year = Number(endDate.year);
  if (!Number.isInteger(month) || month < 1 || month > 12 || !Number.isInteger(year)) {
    return '';
  }
  const monthLabel = t(`careerPuzzle.editDialog.months.${month}`);
  if (lang === 'de') return `${monthLabel} ${year}`;
  return `${monthLabel} ${year}`;
}

/**
 * @param {{
 *   node?: object,
 *   empty?: boolean,
 *   isTipSlot?: boolean,
 *   onClick?: () => void,
 *   onEditClick?: () => void,
 *   onMoreClick?: () => void,
 *   onToggleCool?: () => void,
 *   coolSelected?: boolean,
 *   coolPending?: boolean,
 *   onRemoveClick?: () => void,
 *   removePending?: boolean,
 *   profileFit?: null | {
 *     socketTop?: boolean,
 *     knobBottom?: boolean,
 *     width?: number,
 *     seed?: string,
 *     zIndex?: number,
 *   },
 *   showProfileLabel?: boolean,
 * }} props
 */
export default function PuzzlePiece({
  node = null,
  empty = false,
  isTipSlot = false,
  onClick,
  onEditClick,
  onMoreClick,
  onToggleCool,
  coolSelected = false,
  coolPending = false,
  onRemoveClick,
  removePending = false,
  profileFit = null,
  showProfileLabel = false,
}) {
  const { t } = useTranslation(['dashboard', 'onboarding']);
  const lang = baseUILanguage();
  const fitContentRef = useRef(null);
  const fitted = Boolean(profileFit) && !empty && !isTipSlot;
  const [fitSize, setFitSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    if (!fitted) return undefined;
    const el = fitContentRef.current;
    if (!el) return undefined;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const next = {
        w: Math.round(rect.width * 100) / 100,
        h: Math.round(rect.height * 100) / 100,
      };
      setFitSize((prev) => (
        Math.abs(prev.w - next.w) < 0.05 && Math.abs(prev.h - next.h) < 0.05
          ? prev
          : next
      ));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [
    fitted,
    node,
    coolSelected,
    coolPending,
    removePending,
    profileFit?.socketTop,
    profileFit?.knobBottom,
    profileFit?.width,
  ]);

  if (empty || isTipSlot) {
    return <TipSlot onClick={onClick} />;
  }

  const category = node?.snapshot?.category || node?.piece?.category || '';
  const colors = getCategoryColors(category);
  const programTitle =
    localizedPuzzleText(node?.snapshot?.title, lang) ||
    localizedPuzzleText(node?.piece?.title, lang) ||
    node?.pieceKey ||
    '';
  const isStudyProgram = node?.entityType === 'studyProgram'
    || node?.piece?.entityType === 'studyProgram';
  const title = isStudyProgram
    ? titleWithDegree(programTitle, degreeLevelLabel(t, node?.piece?.degreeLevel))
    : programTitle;
  const description =
    localizedPuzzleText(node?.snapshot?.shortDescription, lang) ||
    localizedPuzzleText(node?.piece?.shortDescription, lang);
  const locked = Boolean(node?.locked);
  const canEdit = Boolean(onEditClick);
  const canMore = Boolean(onMoreClick);
  const canCool = Boolean(onToggleCool);
  const canRemove = Boolean(!locked && onRemoveClick);
  const showActions = canCool || canMore || canRemove || canEdit;
  const tileActionSx = {
    ...PATH_ACTION_BTN_SX,
    flex: '1 1 auto',
    minWidth: 'min(100%, max-content)',
    maxWidth: '100%',
    boxSizing: 'border-box',
  };
  const removeActionSx = {
    ...tileActionSx,
    flex: '1 1 100%',
    width: '100%',
    minWidth: 0,
    whiteSpace: 'normal',
    height: 'auto',
    textAlign: 'center',
  };
  const endDateLabel = formatEndDate(node?.snapshot?.endDate, t, lang);
  const credential = node?.snapshot?.credential;
  const qualificationLabel = credential?.qualification
    ? t(`profilePage.seniorityForm.options.highestDegree.${credential.qualification}`, {
        ns: 'onboarding',
        defaultValue: credential.qualification,
      })
    : '';
  const orientationText = credential?.orientation
    ? orientationLabel(credential.orientation, lang)
    : '';
  const credentialLabel = (() => {
    if (!qualificationLabel) return '';
    const base = orientationText
      ? t('careerPuzzle.editDialog.credentialDisplay', {
          qualification: qualificationLabel,
          orientation: orientationText,
        })
      : qualificationLabel;
    const notes = [];
    if (credential?.includesFachabitur) notes.push(t('careerPuzzle.credentialDialog.fachabiturShort'));
    if (credential?.directEntry) notes.push(t('careerPuzzle.credentialDialog.fosDirectShort'));
    return notes.length ? `${base} · ${notes.join(' · ')}` : base;
  })();

  const handlePieceClick = () => {
    onClick?.();
  };

  const pieceContent = (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: 1,
          mb: 0.5,
          flexWrap: 'wrap',
        }}
      >
        <Chip
          size="small"
          label={t(`careerPuzzle.categories.${category}`, {
            defaultValue: category.replace(/_/g, ' '),
          })}
          variant={fitted ? 'outlined' : 'filled'}
          sx={{
            bgcolor: fitted ? 'transparent' : colors.accent,
            color: fitted ? colors.accent : '#fff',
            borderColor: fitted ? colors.accent : undefined,
            fontWeight: 600,
            height: 22,
            '& .MuiChip-label': { px: 1 },
          }}
        />
        {locked && !fitted && (
          <Chip
            size="small"
            icon={<LockOutlinedIcon sx={{ fontSize: 14 }} />}
            label={t('careerPuzzle.locked')}
            variant="outlined"
            sx={{ height: 22 }}
          />
        )}
      </Box>
      <Typography
        variant="subtitle1"
        fontWeight={700}
        sx={{ color: 'text.primary', overflowWrap: 'break-word' }}
      >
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
      {credentialLabel ? (
        <Typography variant="body2" sx={{ mt: 0.5, fontWeight: 600 }}>
          {credentialLabel}
        </Typography>
      ) : null}
      {endDateLabel ? (
        <Typography variant="caption" color="text.secondary" sx={{ mt: 0.75, display: 'block' }}>
          {t('careerPuzzle.editDialog.endDateDisplay', { date: endDateLabel })}
        </Typography>
      ) : null}
      {showActions ? (
        <Box
          sx={{
            mt: 1.5,
            width: '100%',
            minWidth: 0,
            maxWidth: '100%',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'stretch',
            gap: 1,
          }}
        >
          {canCool ? (
            <PuzzleCoolButton
              selected={coolSelected}
              disabled={removePending || coolPending}
              onClick={onToggleCool}
            />
          ) : null}
          {canMore ? (
            <Button
              variant="contained"
              size="small"
              color="primary"
              startIcon={<ArrowForwardIcon sx={{ fontSize: '1rem' }} />}
              onClick={(event) => {
                event.stopPropagation();
                onMoreClick?.();
              }}
              disabled={removePending || coolPending}
              sx={tileActionSx}
            >
              {t('careerPuzzle.more')}
            </Button>
          ) : null}
          {canEdit ? (
            <Button
              variant="outlined"
              size="small"
              color="primary"
              startIcon={<EditOutlinedIcon sx={{ fontSize: '1rem' }} />}
              onClick={(event) => {
                event.stopPropagation();
                onEditClick?.();
              }}
              disabled={coolPending}
              sx={tileActionSx}
            >
              {t('careerPuzzle.edit')}
            </Button>
          ) : null}
          {canRemove ? (
            <Button
              variant="outlined"
              size="small"
              color="primary"
              startIcon={
                removePending ? undefined : (
                  <RemoveCircleOutlineIcon sx={{ fontSize: '1rem' }} />
                )
              }
              onClick={(event) => {
                event.stopPropagation();
                onRemoveClick?.();
              }}
              disabled={removePending || coolPending}
              sx={removeActionSx}
            >
              {removePending ? '…' : (
                <Box
                  component="span"
                  sx={{ minWidth: 0, whiteSpace: 'normal', textAlign: 'center' }}
                >
                  {t('careerPuzzle.removeFromPath')}
                </Box>
              )}
            </Button>
          ) : null}
        </Box>
      ) : null}
    </>
  );

  if (fitted) {
    const { leftDir, rightDir } = profileSideDirs(
      profileFit.seed || node?.instanceId || node?.pieceKey || ''
    );
    const pathWidth = profileFit.width > 0 ? profileFit.width : fitSize.w;
    const pathHeight = fitSize.h;
    const overhang = profileFit.knobBottom ? profileKnobOverhang(PROFILE_TAB) : 0;
    const path = pathWidth > 0 && pathHeight > 0
      ? buildProfilePuzzlePath(pathWidth, pathHeight, {
          tab: PROFILE_TAB,
          sideTab: PROFILE_SIDE_TAB,
          topSocket: Boolean(profileFit.socketTop),
          bottomKnob: Boolean(profileFit.knobBottom),
          leftDir,
          rightDir,
        })
      : '';

    return (
      <Box
        sx={{
          width: '100%',
          minWidth: 0,
          maxWidth: '100%',
          position: 'relative',
          zIndex: profileFit.zIndex || 1,
          animation: `${settleIn} 0.35s ease-out`,
        }}
      >
        {showProfileLabel ? (
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 0.75,
              mb: 1.25,
              color: 'text.secondary',
            }}
          >
            <LockOutlinedIcon sx={{ fontSize: 15 }} />
            <Typography
              component="p"
              variant="caption"
              sx={{ fontWeight: 700, letterSpacing: '0.04em', lineHeight: 1.2 }}
            >
              {t('careerPuzzle.locked')}
            </Typography>
          </Box>
        ) : null}
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            minWidth: 0,
            '&:hover svg': onClick
              ? { filter: 'drop-shadow(0 2px 4px rgba(15, 23, 42, 0.12))' }
              : undefined,
          }}
        >
          {path ? (
            <Box
              component="svg"
              viewBox={`0 0 ${pathWidth} ${pathHeight + overhang}`}
              preserveAspectRatio="none"
              aria-hidden
              focusable="false"
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: overhang ? `calc(100% + ${overhang}px)` : '100%',
                display: 'block',
                overflow: 'visible',
                pointerEvents: 'none',
                filter: 'drop-shadow(0 1px 1px rgba(15, 23, 42, 0.08))',
              }}
            >
              <path
                d={path}
                fill={PROFILE_HISTORY_FILL}
                stroke={PROFILE_HISTORY_STROKE}
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </Box>
          ) : null}
          <Box
            ref={fitContentRef}
            onClick={handlePieceClick}
            sx={{
              position: 'relative',
              zIndex: 1,
              width: '100%',
              minWidth: 0,
              maxWidth: '100%',
              boxSizing: 'border-box',
              pt: profileFit.socketTop ? `${PROFILE_TAB_PAD}px` : 1.75,
              pb: profileFit.knobBottom ? `${PROFILE_TAB_PAD}px` : 1.75,
              px: `${PROFILE_SIDE_PAD}px`,
              cursor: onClick ? 'pointer' : 'default',
              bgcolor: path ? 'transparent' : PROFILE_HISTORY_FILL,
              boxShadow: path ? 'none' : `inset 0 0 0 1.5px ${PROFILE_HISTORY_STROKE}`,
            }}
          >
            {pieceContent}
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      onClick={handlePieceClick}
      sx={{
        width: '100%',
        borderRadius: 3,
        border: '2px solid',
        borderColor: colors.border,
        bgcolor: '#FFFFFF',
        px: 2.25,
        py: 1.75,
        position: 'relative',
        boxShadow: '0 8px 18px rgba(15, 23, 42, 0.10)',
        animation: `${snapIn} 0.35s ease-out`,
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
        '&:hover': onClick
          ? {
              transform: 'translateY(-2px)',
              boxShadow: '0 12px 24px rgba(15, 23, 42, 0.14)',
            }
          : undefined,
      }}
    >
      {pieceContent}
    </Box>
  );
}
