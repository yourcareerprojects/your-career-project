import React, { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  TextField,
  Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import CancelIcon from '@mui/icons-material/Cancel';
import { useTranslation } from 'react-i18next';
import {
  DESIRED_WORK_MAX_LINE_LENGTH,
  DESIRED_WORK_MAX_LINES,
  normalizeDesiredWorkReflectionLines,
} from '../../../constants/desiredWorkReflection';
import DesiredWorkCoaching from '../aiCoachings/DesiredWorkCoaching';
import ProfileBulletList from './ProfileBulletList';
import { identityCoachingSaveErrorMessage } from '../../utils/saveIdentityCoachingResult';
import { saveDesiredWorkReflection } from '../../utils/saveDesiredWorkReflection';

function readLines(profileData) {
  return normalizeDesiredWorkReflectionLines(profileData?.desiredWorkReflection?.lines);
}

function blankDrafts(count) {
  return Array.from({ length: count }, () => '');
}

/**
 * Profile block for the desired-work coaching.
 * Saving these phrases rebuilds the identity embedding text.
 */
export default function DesiredWorkProfileSection({
  profileData = null,
  canEdit = false,
  disabled = false,
}) {
  const { t } = useTranslation(['onboarding', 'dashboard']);
  const lines = readLines(profileData);
  const [mode, setMode] = useState(null);
  const [drafts, setDrafts] = useState([]);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const startManual = () => {
    const seed = lines.length > 0 ? [...lines] : blankDrafts(DESIRED_WORK_MAX_LINES);
    setDrafts(seed.slice(0, DESIRED_WORK_MAX_LINES));
    setError('');
    setMode('manual');
  };

  const startChat = () => {
    setError('');
    setMode('chat');
  };

  const cancel = () => {
    if (saving) return;
    setError('');
    setMode(null);
  };

  const saveManual = async () => {
    const cleaned = normalizeDesiredWorkReflectionLines(drafts);
    if (
      cleaned.length === 0
      || cleaned.length > DESIRED_WORK_MAX_LINES
      || cleaned.some((line) => line.length > DESIRED_WORK_MAX_LINE_LENGTH)
    ) {
      setError(t('careerIdentity.aiCoachings.desiredWork.errors.invalid', { ns: 'dashboard' }));
      return;
    }
    setSaving(true);
    setError('');
    try {
      await saveDesiredWorkReflection({ lines: cleaned });
      setSaving(false);
      setMode(null);
    } catch (err) {
      setError(identityCoachingSaveErrorMessage(
        err,
        t('careerIdentity.aiCoachings.desiredWork.errors.saveFailed', { ns: 'dashboard' })
      ));
      setSaving(false);
    }
  };

  const handleChatComplete = async (nextLines) => {
    const cleaned = normalizeDesiredWorkReflectionLines(nextLines);
    if (cleaned.length === 0) {
      setError(t('careerIdentity.aiCoachings.desiredWork.errors.invalid', { ns: 'dashboard' }));
      return;
    }
    setSaving(true);
    setError('');
    try {
      await saveDesiredWorkReflection({ lines: cleaned });
      setSaving(false);
      setMode(null);
    } catch (err) {
      setError(identityCoachingSaveErrorMessage(
        err,
        t('careerIdentity.aiCoachings.desiredWork.errors.saveFailed', { ns: 'dashboard' })
      ));
      setSaving(false);
    }
  };

  return (
    <Box sx={{ mt: 2, mb: 1 }}>
      <Typography
        variant="body1"
        sx={{ color: '#950202', fontWeight: 600, mb: 1.5 }}
      >
        {t('identityQuestions.desiredWork')}
      </Typography>
      {error ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      ) : null}
      {mode === 'chat' ? (
        <>
          <DesiredWorkCoaching
            profileData={profileData}
            onComplete={handleChatComplete}
            disabled={saving || disabled}
          />
          <Box sx={{ mt: 1.5, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            <Button
              variant="outlined"
              color="error"
              size="small"
              startIcon={<CancelIcon />}
              onClick={cancel}
              disabled={saving}
            >
              {t('profilePage.actions.cancel')}
            </Button>
            <Button
              variant="text"
              size="small"
              onClick={startManual}
              disabled={saving}
            >
              {t('profilePage.identityCoaching.backToManualEdit')}
            </Button>
          </Box>
        </>
      ) : null}
      {mode === 'manual' ? (
        <>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            {drafts.map((line, idx) => (
              <TextField
                key={`desired-work-${idx}`}
                fullWidth
                size="small"
                hiddenLabel
                value={line}
                disabled={saving || disabled}
                onChange={(event) => {
                  const next = [...drafts];
                  next[idx] = event.target.value.replace(/\r?\n/g, ' ');
                  setDrafts(next);
                  if (error) setError('');
                }}
                inputProps={{
                  maxLength: DESIRED_WORK_MAX_LINE_LENGTH,
                  'aria-label': t('careerIdentity.aiCoachings.desiredWork.summary.lineLabel', {
                    ns: 'dashboard',
                    index: idx + 1,
                  }),
                }}
              />
            ))}
          </Box>
          <Box sx={{ mt: 1.5, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<SaveIcon />}
              onClick={saveManual}
              disabled={saving || disabled}
            >
              {t('profilePage.actions.save')}
            </Button>
            <Button
              variant="outlined"
              color="error"
              size="small"
              startIcon={<CancelIcon />}
              onClick={cancel}
              disabled={saving}
            >
              {t('profilePage.actions.cancel')}
            </Button>
            <Button
              variant="text"
              size="small"
              onClick={startChat}
              disabled={saving}
            >
              {t('profilePage.actions.restartCoachingChat')}
            </Button>
          </Box>
        </>
      ) : null}
      {mode == null ? (
        <>
          <ProfileBulletList
            items={lines}
            emptyLabel={t('profilePage.notProvided')}
          />
          {canEdit ? (
            <Button
              variant="outlined"
              size="small"
              startIcon={<EditIcon />}
              onClick={lines.length > 0 ? startManual : startChat}
              disabled={disabled}
              sx={{ mt: 1 }}
            >
              {t('profilePage.actions.edit')}
            </Button>
          ) : null}
        </>
      ) : null}
    </Box>
  );
}
