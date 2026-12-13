import React, { useState } from 'react';
import {
  Alert,
  Box,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  LinearProgress,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTranslation } from 'react-i18next';
import { AI_COACHING_KIND } from '../../constants/aiCoachings';
import { normalizeDesiredWorkReflectionLines } from '../../../constants/desiredWorkReflection';
import { normalizeValuesReflectionLines } from '../../../constants/valuesReflection';
import { normalizeFutureLifeReflectionLines } from '../../../constants/futureLifeReflection';
import { normalizeRoleModelReflectionLines } from '../../../constants/roleModelReflection';
import { normalizeSlowdownReflectionLines } from '../../../constants/slowdownReflection';
import { normalizeLearningReflectionLines } from '../../../constants/learningReflection';
import ProfileIdentityCoachingEditor from '../profile/ProfileIdentityCoachingEditor';
import FutureLifeCoaching from './FutureLifeCoaching';
import RoleModelCoaching from './RoleModelCoaching';
import SlowdownCoaching from './SlowdownCoaching';
import LearningCoaching from './LearningCoaching';
import DesiredWorkCoaching from './DesiredWorkCoaching';
import ValuesCoaching from './ValuesCoaching';
import {
  identityCoachingSaveErrorMessage,
  saveIdentityCoachingResult,
} from '../../utils/saveIdentityCoachingResult';
import { saveFutureLifeReflection } from '../../utils/saveFutureLifeReflection';
import { saveRoleModelReflection } from '../../utils/saveRoleModelReflection';
import { saveSlowdownReflection } from '../../utils/saveSlowdownReflection';
import { saveLearningReflection } from '../../utils/saveLearningReflection';
import { saveDesiredWorkReflection } from '../../utils/saveDesiredWorkReflection';
import { saveValuesReflection } from '../../utils/saveValuesReflection';

/**
 * Hosts one catalog coaching on PuzzleYOU.
 * Identity chats reuse the profile coaching editor and save on confirm.
 */
export default function AiCoachingSessionDialog({
  open,
  coaching = null,
  profileData = null,
  profileReady = false,
  profileError = '',
  onClose,
}) {
  const { t } = useTranslation('dashboard');
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const title = coaching
    ? t(coaching.titleKey, { ns: coaching.titleNs || 'onboarding' })
    : '';

  const handleClose = () => {
    if (saving) return;
    setSaveError('');
    onClose?.();
  };

  const handleComplete = async ({ fieldKey, formattedText }) => {
    const text = String(formattedText || '').trim();
    if (!text) {
      setSaveError(t('careerIdentity.aiCoachings.saveError'));
      return;
    }
    setSaving(true);
    setSaveError('');
    try {
      await saveIdentityCoachingResult({
        fieldKey,
        formattedText: text,
      });
      setSaving(false);
      setSaveError('');
      onClose?.();
    } catch (err) {
      setSaveError(identityCoachingSaveErrorMessage(err, t('careerIdentity.aiCoachings.saveError')));
      setSaving(false);
    }
  };

  const handleReflectionComplete = async (lines, { normalize, save }) => {
    const cleaned = normalize(lines);
    if (cleaned.length === 0) {
      setSaveError(t('careerIdentity.aiCoachings.saveError'));
      return;
    }
    setSaving(true);
    setSaveError('');
    try {
      await save({ lines: cleaned });
      setSaving(false);
      setSaveError('');
      onClose?.();
    } catch (err) {
      setSaveError(identityCoachingSaveErrorMessage(err, t('careerIdentity.aiCoachings.saveError')));
      setSaving(false);
    }
  };

  const handleDesiredWorkComplete = (lines) => handleReflectionComplete(lines, {
    normalize: normalizeDesiredWorkReflectionLines,
    save: saveDesiredWorkReflection,
  });

  const handleValuesComplete = (lines) => handleReflectionComplete(lines, {
    normalize: normalizeValuesReflectionLines,
    save: saveValuesReflection,
  });

  const handleLearningComplete = (lines) => handleReflectionComplete(lines, {
    normalize: normalizeLearningReflectionLines,
    save: saveLearningReflection,
  });

  const handleFutureLifeComplete = (lines) => handleReflectionComplete(lines, {
    normalize: normalizeFutureLifeReflectionLines,
    save: saveFutureLifeReflection,
  });

  const handleRoleModelComplete = (lines) => handleReflectionComplete(lines, {
    normalize: normalizeRoleModelReflectionLines,
    save: saveRoleModelReflection,
  });

  const handleSlowdownComplete = (lines) => handleReflectionComplete(lines, {
    normalize: normalizeSlowdownReflectionLines,
    save: saveSlowdownReflection,
  });

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="sm"
      scroll="paper"
      aria-labelledby="ai-coaching-session-title"
      PaperProps={{
        sx: fullScreen ? undefined : { maxHeight: '90vh' },
      }}
    >
      <DialogTitle
        id="ai-coaching-session-title"
        sx={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 1,
          pr: 1,
        }}
      >
        <Typography
          component="span"
          variant="h6"
          fontWeight={700}
          sx={{ wordBreak: 'break-word', pr: 1, pt: 0.5 }}
        >
          {title}
        </Typography>
        <IconButton
          onClick={handleClose}
          aria-label={t('careerIdentity.aiCoachings.close')}
          size="small"
          disabled={saving}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      {saving ? <LinearProgress /> : null}
      <DialogContent dividers sx={{ display: 'flex', flexDirection: 'column' }}>
        {saveError ? (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {saveError}
          </Alert>
        ) : null}
        {profileError ? (
          <Alert severity="error" sx={{ borderRadius: 2 }}>
            {profileError}
          </Alert>
        ) : open && coaching?.kind === AI_COACHING_KIND.DESIRED_WORK && profileReady ? (
          <DesiredWorkCoaching
            key={coaching.id}
            profileData={profileData || {}}
            onComplete={handleDesiredWorkComplete}
            disabled={saving}
          />
        ) : open && coaching?.kind === AI_COACHING_KIND.VALUES && profileReady ? (
          <ValuesCoaching
            key={coaching.id}
            profileData={profileData || {}}
            onComplete={handleValuesComplete}
            disabled={saving}
          />
        ) : open && coaching?.kind === AI_COACHING_KIND.LEARNING && profileReady ? (
          <LearningCoaching
            key={coaching.id}
            profileData={profileData || {}}
            onComplete={handleLearningComplete}
            disabled={saving}
          />
        ) : open && coaching?.kind === AI_COACHING_KIND.FUTURE_LIFE && profileReady ? (
          <FutureLifeCoaching
            key={coaching.id}
            profileData={profileData || {}}
            onComplete={handleFutureLifeComplete}
            disabled={saving}
          />
        ) : open && coaching?.kind === AI_COACHING_KIND.ROLE_MODELS && profileReady ? (
          <RoleModelCoaching
            key={coaching.id}
            profileData={profileData || {}}
            onComplete={handleRoleModelComplete}
            disabled={saving}
          />
        ) : open && coaching?.kind === AI_COACHING_KIND.SLOWDOWN && profileReady ? (
          <SlowdownCoaching
            key={coaching.id}
            profileData={profileData || {}}
            onComplete={handleSlowdownComplete}
            disabled={saving}
          />
        ) : open && coaching?.kind === AI_COACHING_KIND.IDENTITY && profileReady ? (
          <ProfileIdentityCoachingEditor
            key={coaching.id}
            fieldKey={coaching.fieldKey}
            profileData={profileData || {}}
            onComplete={handleComplete}
            disabled={saving}
            showIntro={false}
          />
        ) : open ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
            <CircularProgress size={28} />
          </Box>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
