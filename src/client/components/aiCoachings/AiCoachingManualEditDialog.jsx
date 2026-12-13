import React, { useEffect, useState } from 'react';
import {
  Alert,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTranslation } from 'react-i18next';
import { PROFILE_REVIEW_USER_IDENTITY_MAX } from '../../../constants/profileReviewFieldLimits';
import {
  FUTURE_LIFE_REFLECTION_MAX_LINE_LENGTH,
  FUTURE_LIFE_REFLECTION_MAX_LINES,
  normalizeFutureLifeReflectionLines,
} from '../../../constants/futureLifeReflection';
import {
  ROLE_MODEL_REFLECTION_MAX_LINE_LENGTH,
  ROLE_MODEL_REFLECTION_MAX_LINES,
  normalizeRoleModelReflectionLines,
} from '../../../constants/roleModelReflection';
import {
  SLOWDOWN_REFLECTION_MAX_LINE_LENGTH,
  SLOWDOWN_REFLECTION_MAX_LINES,
  normalizeSlowdownReflectionLines,
} from '../../../constants/slowdownReflection';
import {
  LEARNING_REFLECTION_MAX_LINE_LENGTH,
  LEARNING_REFLECTION_MAX_LINES,
  normalizeLearningReflectionLines,
} from '../../../constants/learningReflection';
import {
  DESIRED_WORK_MAX_LINE_LENGTH,
  DESIRED_WORK_MAX_LINES,
  normalizeDesiredWorkReflectionLines,
} from '../../../constants/desiredWorkReflection';
import {
  VALUES_REFLECTION_MAX_LINE_LENGTH,
  VALUES_REFLECTION_MAX_LINES,
  normalizeValuesReflectionLines,
} from '../../../constants/valuesReflection';
import { AI_COACHING_KIND } from '../../constants/aiCoachings';
import ProfileIdentityFieldEditor from '../profile/ProfileIdentityFieldEditor';
import { saveFutureLifeReflection } from '../../utils/saveFutureLifeReflection';
import { saveRoleModelReflection } from '../../utils/saveRoleModelReflection';
import { saveSlowdownReflection } from '../../utils/saveSlowdownReflection';
import { saveLearningReflection } from '../../utils/saveLearningReflection';
import { saveDesiredWorkReflection } from '../../utils/saveDesiredWorkReflection';
import { saveValuesReflection } from '../../utils/saveValuesReflection';
import {
  formatIdentityFieldFromEdit,
  identityFieldDraftHasContent,
  parseIdentityFieldForEdit,
} from '../../utils/profileSectionDisplay';
import {
  identityCoachingSaveErrorMessage,
  saveIdentityCoachingResult,
} from '../../utils/saveIdentityCoachingResult';

function lineListConfig(kind) {
  if (kind === AI_COACHING_KIND.DESIRED_WORK) {
    return {
      maxLines: DESIRED_WORK_MAX_LINES,
      maxLength: DESIRED_WORK_MAX_LINE_LENGTH,
      normalize: normalizeDesiredWorkReflectionLines,
      save: saveDesiredWorkReflection,
      invalidKey: 'careerIdentity.aiCoachings.desiredWork.errors.invalid',
    };
  }
  if (kind === AI_COACHING_KIND.VALUES) {
    return {
      maxLines: VALUES_REFLECTION_MAX_LINES,
      maxLength: VALUES_REFLECTION_MAX_LINE_LENGTH,
      normalize: normalizeValuesReflectionLines,
      save: saveValuesReflection,
      invalidKey: 'careerIdentity.aiCoachings.values.errors.invalid',
    };
  }
  if (kind === AI_COACHING_KIND.LEARNING) {
    return {
      maxLines: LEARNING_REFLECTION_MAX_LINES,
      maxLength: LEARNING_REFLECTION_MAX_LINE_LENGTH,
      normalize: normalizeLearningReflectionLines,
      save: saveLearningReflection,
      invalidKey: 'careerIdentity.aiCoachings.learning.errors.invalid',
    };
  }
  if (kind === AI_COACHING_KIND.FUTURE_LIFE) {
    return {
      maxLines: FUTURE_LIFE_REFLECTION_MAX_LINES,
      maxLength: FUTURE_LIFE_REFLECTION_MAX_LINE_LENGTH,
      normalize: normalizeFutureLifeReflectionLines,
      save: saveFutureLifeReflection,
      invalidKey: 'careerIdentity.aiCoachings.futureLife.errors.invalid',
    };
  }
  if (kind === AI_COACHING_KIND.ROLE_MODELS) {
    return {
      maxLines: ROLE_MODEL_REFLECTION_MAX_LINES,
      maxLength: ROLE_MODEL_REFLECTION_MAX_LINE_LENGTH,
      normalize: normalizeRoleModelReflectionLines,
      save: saveRoleModelReflection,
      invalidKey: 'careerIdentity.aiCoachings.roleModels.errors.invalid',
    };
  }
  if (kind === AI_COACHING_KIND.SLOWDOWN) {
    return {
      maxLines: SLOWDOWN_REFLECTION_MAX_LINES,
      maxLength: SLOWDOWN_REFLECTION_MAX_LINE_LENGTH,
      normalize: normalizeSlowdownReflectionLines,
      save: saveSlowdownReflection,
      invalidKey: 'careerIdentity.aiCoachings.slowdown.errors.invalid',
    };
  }
  return null;
}

/**
 * Manual bullet editor for one identity coaching answer.
 */
export default function AiCoachingManualEditDialog({
  open,
  coaching = null,
  answer = '',
  onClose,
}) {
  const { t } = useTranslation('dashboard');
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const title = coaching
    ? t(coaching.titleKey, { ns: coaching.titleNs || 'onboarding' })
    : '';

  useEffect(() => {
    if (!open || !coaching) return;
    if (lineListConfig(coaching.kind)) {
      const lines = String(answer || '').split('\n').map((line) => line.trim()).filter(Boolean);
      setDraft({ kind: 'bullets', items: lines.length > 0 ? lines : [''] });
    } else {
      setDraft(parseIdentityFieldForEdit(coaching.fieldKey, answer));
    }
    setSaveError('');
    setSaving(false);
  }, [open, coaching, answer]);

  const handleClose = () => {
    if (saving) return;
    onClose?.();
  };

  const handleSave = async () => {
    if (!coaching || !draft) return;
    const lineList = lineListConfig(coaching.kind);
    if (lineList) {
      const rawLines = (draft.items || []).map((item) => String(item || '').trim()).filter(Boolean);
      if (
        rawLines.length === 0
        || rawLines.length > lineList.maxLines
        || rawLines.some((line) => line.length > lineList.maxLength)
      ) {
        setSaveError(t(lineList.invalidKey));
        return;
      }
      setSaving(true);
      setSaveError('');
      try {
        await lineList.save({ lines: lineList.normalize(rawLines) });
        setSaving(false);
        onClose?.();
      } catch (err) {
        setSaveError(identityCoachingSaveErrorMessage(err, t('careerIdentity.aiCoachings.saveError')));
        setSaving(false);
      }
      return;
    }
    if (!identityFieldDraftHasContent(coaching.fieldKey, draft)) {
      setSaveError(t('documentUpload.review.errors.identityRequired', {
        ns: 'onboarding',
        question: title,
      }));
      return;
    }
    const formattedText = formatIdentityFieldFromEdit(coaching.fieldKey, draft);
    if (formattedText.length > PROFILE_REVIEW_USER_IDENTITY_MAX) {
      setSaveError(t('documentUpload.review.errors.identityMaxLength', {
        ns: 'onboarding',
        max: PROFILE_REVIEW_USER_IDENTITY_MAX,
      }));
      return;
    }
    setSaving(true);
    setSaveError('');
    try {
      await saveIdentityCoachingResult({
        fieldKey: coaching.fieldKey,
        formattedText,
        regenerateNarrative: false,
      });
      setSaving(false);
      onClose?.();
    } catch (err) {
      setSaveError(identityCoachingSaveErrorMessage(err, t('careerIdentity.aiCoachings.saveError')));
      setSaving(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="sm"
      scroll="paper"
      aria-labelledby="ai-coaching-manual-edit-title"
      PaperProps={{
        sx: fullScreen ? undefined : { maxHeight: '90vh' },
      }}
    >
      <DialogTitle
        id="ai-coaching-manual-edit-title"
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
      <DialogContent dividers>
        {saveError ? (
          <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
            {saveError}
          </Alert>
        ) : null}
        {draft ? (
          <ProfileIdentityFieldEditor
            fieldKey={coaching?.fieldKey}
            draft={draft}
            onDraftChange={setDraft}
            disabled={saving}
          />
        ) : null}
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={handleClose} disabled={saving}>
          {t('profilePage.actions.cancel', { ns: 'onboarding' })}
        </Button>
        <Button variant="contained" onClick={handleSave} disabled={saving || !draft}>
          {t('profilePage.actions.save', { ns: 'onboarding' })}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
