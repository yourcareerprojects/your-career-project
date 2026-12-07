import React, { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useTranslation } from 'react-i18next';
import {
  implicitOrientation,
  orientationChoices,
  orientationLabel,
} from '../../../constants/studyCredentials';
import { fosDirectEntry } from '../../../constants/apprenticeshipFields';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import { usePuzzleOverlayDismiss } from './PuzzleDomainFilter';

const LABEL_SX = {
  color: '#950202',
  fontWeight: 600,
  mb: 1,
  lineHeight: 1.35,
};

/**
 * Ask for the leaving certificate before a school step is planned,
 * and again when that certificate is changed.
 * @param {{
 *   open: boolean,
 *   mode?: 'add'|'edit',
 *   title?: string,
 *   formId?: string,
 *   qualifications?: string[],
 *   fieldContext?: object|null,
 *   initialCredential?: { qualification?: string|null, orientation?: string|null, includesFachabitur?: boolean }|null,
 *   followingCount?: number,
 *   saving?: boolean,
 *   onClose: () => void,
 *   onConfirm: (credential: { qualification: string, orientation: string|null }) => void,
 * }} props
 */
export default function SchoolCredentialDialog({
  open,
  mode = 'add',
  title = '',
  formId = '',
  qualifications = [],
  fieldContext = null,
  initialCredential = null,
  followingCount = 0,
  saving = false,
  onClose,
  onConfirm,
}) {
  const { t } = useTranslation(['dashboard', 'onboarding']);
  const lang = baseUILanguage();
  const [qualification, setQualification] = useState('');
  const [orientation, setOrientation] = useState('');
  const [includesFachabitur, setIncludesFachabitur] = useState(false);
  const [errors, setErrors] = useState({});
  const scopedContext = fieldContext ? { ...fieldContext, formId } : null;

  const qualificationKey = qualifications.join('|');
  const initialQualification = initialCredential?.qualification || '';
  const initialOrientation = initialCredential?.orientation || '';

  useEffect(() => {
    if (!open) return;
    const allowed = qualificationKey ? qualificationKey.split('|') : [];
    const nextQualification = allowed.includes(initialQualification)
      ? initialQualification
      : (allowed.length === 1 ? allowed[0] : '');
    const implicit = implicitOrientation(nextQualification);
    const choices = orientationChoices(formId, nextQualification, scopedContext);
    const nextOrientation = implicit
      || (choices.includes(initialOrientation) ? initialOrientation : '');
    setQualification(nextQualification);
    setOrientation(nextOrientation);
    setIncludesFachabitur(Boolean(initialCredential?.includesFachabitur));
    setErrors({});
  }, [
    open,
    formId,
    qualificationKey,
    initialQualification,
    initialOrientation,
    fieldContext,
    initialCredential?.includesFachabitur,
  ]);

  const orientationOptions = orientationChoices(formId, qualification, scopedContext);
  const orientationIsImplicit = Boolean(implicitOrientation(qualification));
  const chosenOrientation = orientationIsImplicit
    ? implicitOrientation(qualification)
    : (orientation || null);
  const fachabiturAddon = formId === 'school.fachschule'
    && (qualification === 'techniker' || qualification === 'staatlich_gepruefter_betriebswirt');
  const directEntry = fosDirectEntry(chosenOrientation, formId === 'school.fachoberschule' ? fieldContext : null);
  const showFosEntry = Boolean(
    fieldContext?.known
    && fieldContext?.hasApprenticeship
    && formId === 'school.fachoberschule'
    && chosenOrientation
  );
  const credentialChanged = mode === 'edit' && (
    qualification !== (initialQualification || '')
    || (chosenOrientation || '') !== (initialOrientation || '')
    || Boolean(includesFachabitur) !== Boolean(initialCredential?.includesFachabitur)
  );
  const showFollowingWarning = credentialChanged && followingCount > 0;

  const handleClose = () => {
    if (saving) return;
    onClose?.();
  };
  usePuzzleOverlayDismiss(open, handleClose);

  const handleConfirm = () => {
    if (saving) return;
    const nextErrors = {};
    if (!qualification) {
      nextErrors.qualification = t('careerPuzzle.editDialog.errors.qualificationRequired');
    }
    if (orientationOptions.length && !orientationIsImplicit && !orientation) {
      nextErrors.orientation = t('careerPuzzle.editDialog.errors.orientationRequired');
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    onConfirm?.({
      qualification,
      orientation: chosenOrientation,
      includesFachabitur: fachabiturAddon && includesFachabitur,
    });
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pr: 1,
        }}
      >
        {title}
        <IconButton
          onClick={handleClose}
          disabled={saving}
          aria-label={t('careerPuzzle.editDialog.closeAria')}
          size="small"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 0.5 }}>
          {qualifications.length ? (
            <Box>
              <Typography variant="body1" component="div" sx={LABEL_SX}>
                {t('careerPuzzle.credentialDialog.qualificationLabel')}
              </Typography>
              <TextField
                select
                fullWidth
                hiddenLabel
                value={qualification}
                onChange={(event) => {
                  const next = event.target.value;
                  const implicit = implicitOrientation(next);
                  const choices = orientationChoices(formId, next, scopedContext);
                  setQualification(next);
                  setOrientation((current) => (
                    implicit || (choices.includes(current) ? current : '')
                  ));
                  setErrors((current) => {
                    if (!current.qualification && !current.orientation) return current;
                    const rest = { ...current };
                    delete rest.qualification;
                    delete rest.orientation;
                    return rest;
                  });
                }}
                disabled={saving}
                error={Boolean(errors.qualification)}
                helperText={errors.qualification || undefined}
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" sx={{ display: 'none' }} />
                {qualifications.map((option) => (
                  <MenuItem key={option} value={option}>
                    {t(`profilePage.seniorityForm.options.highestDegree.${option}`, {
                      ns: 'onboarding',
                      defaultValue: option,
                    })}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          ) : null}
          {orientationOptions.length && !orientationIsImplicit ? (
            <Box>
              <Typography variant="body1" component="div" sx={LABEL_SX}>
                {t('careerPuzzle.editDialog.orientationLabel')}
              </Typography>
              <TextField
                select
                fullWidth
                hiddenLabel
                value={orientation}
                onChange={(event) => {
                  setOrientation(event.target.value);
                  setErrors((current) => {
                    if (!current.orientation) return current;
                    const rest = { ...current };
                    delete rest.orientation;
                    return rest;
                  });
                }}
                disabled={saving || !qualification}
                error={Boolean(errors.orientation)}
                helperText={errors.orientation || undefined}
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" sx={{ display: 'none' }} />
                {orientationOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {orientationLabel(option, lang)}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          ) : null}
          {fachabiturAddon ? (
            <FormControlLabel
              control={(
                <Checkbox
                  checked={includesFachabitur}
                  onChange={(event) => setIncludesFachabitur(event.target.checked)}
                  disabled={saving}
                />
              )}
              label={t('careerPuzzle.credentialDialog.fachabiturAddon')}
            />
          ) : null}
          {showFosEntry ? (
            <Typography variant="body2" color="text.secondary">
              {directEntry
                ? t('careerPuzzle.credentialDialog.fosDirect')
                : t('careerPuzzle.credentialDialog.fosInternship')}
            </Typography>
          ) : null}
          {showFollowingWarning ? (
            <Alert severity="warning">
              {t('careerPuzzle.credentialDialog.followingWarning', { count: followingCount })}
            </Alert>
          ) : null}
        </Box>
      </DialogContent>
      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={handleClose} disabled={saving}>
          {t('profilePage.actions.cancel', { ns: 'onboarding' })}
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          color="primary"
          disabled={saving}
        >
          {saving ? (
            <CircularProgress size={20} />
          ) : (
            mode === 'add'
              ? t('careerPuzzle.addToPath')
              : t('profilePage.actions.save', { ns: 'onboarding' })
          )}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
