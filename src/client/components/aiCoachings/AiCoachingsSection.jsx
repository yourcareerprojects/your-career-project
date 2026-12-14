import React, { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import ReplayIcon from '@mui/icons-material/Replay';
import { useTranslation } from 'react-i18next';
import {
  AI_COACHINGS,
  coachingGridSpan,
  findAiCoachingById,
  isAiCoachingCompleted,
  partitionAiCoachings,
  readAiCoachingResultLines,
  readIdentityAnswer,
} from '../../constants/aiCoachings';
import { useFullProfileQuery } from '../../hooks/useProfileQueries';
import { parseIdentityFieldToBullets } from '../../utils/profileSectionDisplay';
import AiCoachingManualEditDialog from './AiCoachingManualEditDialog';
import AiCoachingSessionDialog from './AiCoachingSessionDialog';
import ProfileCard from './ProfileCard';
import ProfileSummaryPlaceholder from './ProfileSummaryPlaceholder';
import { presentationForCoaching } from './profileCardPresentation';

const coachingGridSx = {
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: '24px',
  alignItems: 'stretch',
  '@media (min-width: 1024px)': {
    gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
  },
};

/** Open coachings are title + start only, so each tile stays a fixed width instead of stretching. */
const openCoachingGridSx = {
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'stretch',
  gap: '16px',
};

const openCoachingTileSx = {
  display: 'flex',
  minWidth: 0,
  flex: '1 1 100%',
  maxWidth: '100%',
  '@media (min-width: 720px)': {
    flex: '0 1 360px',
    maxWidth: 360,
  },
};

/** Same gap as the role-ranking cards. Icon, title, and start stay on one row. */
const filledOpenCoachingGridSx = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'stretch',
  gap: '12px',
  width: '100%',
};

const pickerCardSx = {
  width: '100%',
  minWidth: 0,
  boxSizing: 'border-box',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) auto',
  gridTemplateAreas: '"title actions"',
  columnGap: 1.5,
  alignItems: 'center',
  py: '12px',
  px: '16px',
  borderStyle: 'solid',
  borderWidth: '1px 1px 1px 4px',
  borderColor: 'var(--color-border-default)',
  borderLeftColor: 'var(--card-accent)',
  borderRadius: '12px',
  backgroundColor: 'var(--color-surface)',
  boxShadow: (theme) => (
    theme.palette.mode === 'dark'
      ? '0 1px 2px rgba(0, 0, 0, 0.35)'
      : '0 1px 2px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.05)'
  ),
};

const pickerStartButtonSx = {
  flex: '0 0 auto',
  minWidth: 'max-content',
  maxWidth: '100%',
  px: '10px',
  py: '6px',
  fontSize: '0.8125rem',
  lineHeight: 1.2,
  whiteSpace: 'nowrap',
};

const areaTitleSx = {
  m: 0,
  mb: '16px',
  color: 'var(--profile-text)',
  fontSize: '18px',
  fontWeight: 700,
  lineHeight: 1.3,
  overflowWrap: 'break-word',
  '@media (max-width: 599px)': {
    fontSize: '16px',
  },
};

function savedCoachingAnswer(coaching, profileData) {
  if (!coaching) return '';
  const lineList = readAiCoachingResultLines(coaching, profileData);
  if (lineList) return lineList.join('\n');
  return readIdentityAnswer(profileData, coaching.fieldKey);
}

function coachingCardModel(coaching, profileData, t) {
  const lineList = readAiCoachingResultLines(coaching, profileData);
  const answer = lineList
    ? lineList.join('\n')
    : readIdentityAnswer(profileData, coaching.fieldKey);
  const presentation = presentationForCoaching(coaching.id);
  const title = presentation.titleKey
    ? t(presentation.titleKey)
    : t(coaching.titleKey, { ns: coaching.titleNs });

  return {
    answered: isAiCoachingCompleted(coaching, profileData),
    bullets: lineList || parseIdentityFieldToBullets(coaching.fieldKey, answer),
    presentation,
    title,
  };
}

function CoachingCardActions({ answered, onStart, onEdit, t }) {
  return (
    <>
      <CoachingActionButton
        variant={answered ? 'outlined' : 'contained'}
        startIcon={answered ? <ReplayIcon /> : null}
        onClick={onStart}
      >
        {answered
          ? t('careerIdentity.aiCoachings.update')
          : t('careerIdentity.aiCoachings.start')}
      </CoachingActionButton>
      {answered ? (
        <CoachingActionButton
          startIcon={<EditOutlinedIcon />}
          onClick={onEdit}
        >
          {t('careerIdentity.aiCoachings.edit')}
        </CoachingActionButton>
      ) : null}
    </>
  );
}

function CoachingCardGrid({
  coachings,
  profileData,
  onStart,
  onEdit,
  t,
  compact = false,
  fill = false,
}) {
  if (compact) {
    if (fill) {
      return (
        <Box sx={filledOpenCoachingGridSx}>
          {coachings.map((coaching) => {
            const { presentation, title } = coachingCardModel(coaching, profileData, t);
            const Icon = presentation.Icon;

            return (
              <Box
                key={coaching.id}
                component="article"
                sx={{ '--card-accent': presentation.accent, ...pickerCardSx }}
              >
                <Box
                  sx={{
                    gridArea: 'title',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    minWidth: 0,
                  }}
                >
                  {Icon ? (
                    <Icon
                      aria-hidden
                      sx={{ fontSize: 20, flexShrink: 0, color: 'var(--card-accent)' }}
                    />
                  ) : null}
                  <Typography
                    component="h3"
                    variant="body1"
                    noWrap
                    sx={{
                      m: 0,
                      minWidth: 0,
                      fontWeight: 600,
                      lineHeight: 1.4,
                      color: 'var(--profile-text)',
                    }}
                  >
                    {title}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    gridArea: 'actions',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    flexShrink: 0,
                  }}
                >
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => onStart(coaching.id)}
                    sx={pickerStartButtonSx}
                  >
                    {t('careerIdentity.aiCoachings.start')}
                  </Button>
                </Box>
              </Box>
            );
          })}
        </Box>
      );
    }

    return (
      <Box sx={openCoachingGridSx}>
        {coachings.map((coaching) => {
          const { presentation, title } = coachingCardModel(coaching, profileData, t);

          return (
            <Box key={coaching.id} sx={openCoachingTileSx}>
              <ProfileCard
                compact
                title={title}
                icon={presentation.Icon}
                accent={presentation.accent}
                actions={(
                  <CoachingCardActions
                    answered={false}
                    onStart={() => onStart(coaching.id)}
                    onEdit={() => onEdit(coaching.id)}
                    t={t}
                  />
                )}
              />
            </Box>
          );
        })}
      </Box>
    );
  }

  return (
    <Box sx={coachingGridSx}>
      {coachings.map((coaching, index) => {
        const { answered, bullets, presentation, title } = coachingCardModel(coaching, profileData, t);

        return (
          <Box
            key={coaching.id}
            sx={{
              minWidth: 0,
              display: 'flex',
              '@media (min-width: 1024px)': {
                gridColumn: `span ${coachingGridSpan(index)}`,
              },
            }}
          >
            <ProfileCard
              title={title}
              icon={presentation.Icon}
              accent={presentation.accent}
              items={bullets}
              actions={(
                <CoachingCardActions
                  answered={answered}
                  onStart={() => onStart(coaching.id)}
                  onEdit={() => onEdit(coaching.id)}
                  t={t}
                />
              )}
            />
          </Box>
        );
      })}
    </Box>
  );
}

function CoachingArea({ titleId, title, coachings, profileData, onStart, onEdit, t, compact = false }) {
  if (!coachings.length) return null;

  const grid = (
    <CoachingCardGrid
      compact={compact}
      coachings={coachings}
      profileData={profileData}
      onStart={onStart}
      onEdit={onEdit}
      t={t}
    />
  );

  if (!title) return grid;

  return (
    <Box component="section" aria-labelledby={titleId}>
      <Typography id={titleId} component="h2" sx={areaTitleSx}>
        {title}
      </Typography>
      {grid}
    </Box>
  );
}

function OpenCoachingsDialog({
  open,
  onClose,
  coachings,
  profileData,
  profileLoading,
  profileError,
  onStart,
  t,
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      scroll="paper"
      aria-labelledby="new-coaching-dialog-title"
      sx={{
        '& .MuiDialog-paper': {
          display: 'flex',
          flexDirection: 'column',
          width: { xs: 'calc(100% - 16px)', sm: 'min(720px, calc(100% - 32px))' },
          maxWidth: { xs: 'calc(100% - 16px)', sm: 720 },
          maxHeight: { xs: '92dvh', sm: 'calc(100% - 64px)' },
          m: { xs: 1, sm: 2 },
          overflow: 'hidden',
        },
      }}
    >
      <DialogTitle
        id="new-coaching-dialog-title"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          flexShrink: 0,
          px: 2,
          pt: 2,
          pb: 1,
        }}
      >
        <Typography component="span" variant="h6" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
          {t('careerIdentity.aiCoachings.newCoaching')}
        </Typography>
        <IconButton
          onClick={onClose}
          aria-label={t('careerIdentity.aiCoachings.close')}
          size="small"
          sx={{ mr: -0.5 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent
        sx={{
          flex: '1 1 auto',
          minHeight: 0,
          overflowY: 'auto',
          width: '100%',
          boxSizing: 'border-box',
          // Title + content sets padding-top to 0. Restore the same 12px rhythm as the cards.
          '&&': { padding: '4px 16px 16px' },
        }}
      >
        {profileLoading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress size={28} />
          </Box>
        ) : null}
        {profileError ? (
          <Alert severity="error" sx={{ borderRadius: 2 }}>
            {profileError}
          </Alert>
        ) : null}
        {!profileLoading && !profileError && coachings.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            {t('careerIdentity.aiCoachings.newCoachingEmpty')}
          </Typography>
        ) : null}
        {!profileLoading && !profileError && coachings.length > 0 ? (
          <CoachingCardGrid
            compact
            fill
            coachings={coachings}
            profileData={profileData}
            onStart={onStart}
            onEdit={() => {}}
            t={t}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

function CoachingActionButton({ startIcon, onClick, variant = 'outlined', children }) {
  return (
    <Button
      size="small"
      variant={variant}
      startIcon={startIcon}
      onClick={onClick}
      sx={{ alignSelf: 'flex-start', flexShrink: 0 }}
    >
      {children}
    </Button>
  );
}

/**
 * AI Coachings on PuzzleYOU, split into completed results and coachings still open.
 */
export default function AiCoachingsSection({
  requestedCoachingId = null,
  onRequestedCoachingHandled,
  pickerOpen = false,
  onPickerClose,
}) {
  const { t } = useTranslation('dashboard');
  const profileQuery = useFullProfileQuery();
  const profileData = profileQuery.data?.profile || null;
  const [activeCoachingId, setActiveCoachingId] = useState(null);
  const [editingCoachingId, setEditingCoachingId] = useState(null);

  useEffect(() => {
    if (!requestedCoachingId) return;
    const coaching = findAiCoachingById(requestedCoachingId);
    onRequestedCoachingHandled?.();
    if (coaching) setActiveCoachingId(coaching.id);
  }, [requestedCoachingId, onRequestedCoachingHandled]);

  const groupedCoachings = useMemo(
    () => partitionAiCoachings(AI_COACHINGS, profileData),
    [profileData]
  );

  const activeCoaching = findAiCoachingById(activeCoachingId);
  const editingCoaching = findAiCoachingById(editingCoachingId);
  const profileReady = Boolean(profileData);

  return (
    <Box
      component="section"
      aria-label={t('careerIdentity.aiCoachings.title')}
      sx={{ mb: 3 }}
    >
      <ProfileSummaryPlaceholder />

      {profileQuery.isLoading && !profileData ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
          <CircularProgress size={24} />
        </Box>
      ) : null}

      {profileQuery.isError && !profileData ? (
        <Alert severity="error" sx={{ borderRadius: 2 }}>
          {t('careerIdentity.aiCoachings.loadError')}
        </Alert>
      ) : null}

      {profileData ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
          <CoachingArea
            coachings={groupedCoachings.completed}
            profileData={profileData}
            onStart={setActiveCoachingId}
            onEdit={setEditingCoachingId}
            t={t}
          />
        </Box>
      ) : null}

      <OpenCoachingsDialog
        open={pickerOpen}
        onClose={onPickerClose}
        coachings={groupedCoachings.open}
        profileData={profileData}
        profileLoading={profileQuery.isLoading && !profileData}
        profileError={
          profileQuery.isError && !profileData
            ? t('careerIdentity.aiCoachings.loadError')
            : ''
        }
        onStart={(coachingId) => {
          onPickerClose?.();
          setActiveCoachingId(coachingId);
        }}
        t={t}
      />

      <AiCoachingSessionDialog
        open={Boolean(activeCoaching)}
        coaching={activeCoaching}
        profileData={profileData}
        profileReady={profileReady}
        profileError={
          profileQuery.isError && !profileData
            ? t('careerIdentity.aiCoachings.loadError')
            : ''
        }
        onClose={() => setActiveCoachingId(null)}
      />
      <AiCoachingManualEditDialog
        open={Boolean(editingCoaching)}
        coaching={editingCoaching}
        answer={savedCoachingAnswer(editingCoaching, profileData)}
        onClose={() => setEditingCoachingId(null)}
      />
    </Box>
  );
}
