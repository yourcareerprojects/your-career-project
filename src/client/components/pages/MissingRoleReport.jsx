import React, { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  CircularProgress,
  TextField,
  Typography,
} from '@mui/material';
import { listIndustryOptions } from '../../../constants/industries';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import { IndustrySectorOptionLabel } from '../profile/IndustrySectorChip';

const TITLE_MAX = 120;
const NOTE_MAX = 500;

/**
 * Report a role the catalog search did not surface. Sends one email to the team inbox.
 */
export default function MissingRoleReport({
  placement,
  suggestedTitle,
  suggestedDomain,
  searchQuery,
  domainFilter,
  resultCount,
  onFormOpenChange,
}) {
  const { t } = useTranslation('dashboard');
  const lang = baseUILanguage();
  const domainOptions = useMemo(() => listIndustryOptions(lang), [lang]);
  const contextKey = `${searchQuery}::${domainFilter || ''}`;
  const [phase, setPhase] = useState('idle');
  const [title, setTitle] = useState('');
  const [domainOption, setDomainOption] = useState(null);
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setPhase('idle');
    setError('');
    setSubmitting(false);
  }, [contextKey]);

  const hidesEmptyHeading = phase === 'form' || phase === 'sent';
  useEffect(() => {
    onFormOpenChange?.(hidesEmptyHeading);
  }, [hidesEmptyHeading, onFormOpenChange]);

  const openForm = () => {
    const prefilledTitle = suggestedTitle.trim().length >= 2 ? suggestedTitle.trim() : '';
    const prefilledDomain = suggestedDomain
      ? domainOptions.find((option) => option.value === suggestedDomain) || null
      : null;
    setTitle(prefilledTitle);
    setDomainOption(prefilledDomain);
    setNote('');
    setError('');
    setPhase('form');
  };

  const handleSubmit = async () => {
    const roleName = title.trim();
    if (roleName.length < 2 || roleName.length > TITLE_MAX || note.trim().length > NOTE_MAX) return;

    setSubmitting(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/occupations/missing-role-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || ''}`,
        },
        body: JSON.stringify({
          title: roleName,
          domain: domainOption?.value || null,
          note: note.trim(),
          query: searchQuery,
          domainFilter: domainFilter || null,
          resultCount,
          lang,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        if (data.code === 'COOLDOWN') setError(t('roleSearch.missingRole.errors.tooMany'));
        else if (data.code === 'DAILY_LIMIT') setError(t('roleSearch.missingRole.errors.dailyLimit'));
        else setError(t('roleSearch.missingRole.errors.sendFailed'));
        return;
      }
      setPhase('sent');
    } catch {
      setError(t('roleSearch.missingRole.errors.sendFailed'));
    } finally {
      setSubmitting(false);
    }
  };

  if (phase === 'sent') {
    return (
      <Alert severity="success" sx={{ mt: placement === 'empty' ? 0 : 2, textAlign: 'left' }}>
        <Typography variant="subtitle2" component="p">
          {t('roleSearch.missingRole.sentTitle')}
        </Typography>
      </Alert>
    );
  }

  if (phase === 'form') {
    const titleTrimmed = title.trim();
    const canSend = titleTrimmed.length >= 2 && titleTrimmed.length <= TITLE_MAX && note.trim().length <= NOTE_MAX && !submitting;

    return (
      <Box sx={{ mt: placement === 'empty' ? 0 : 2, textAlign: 'left' }}>
        <Typography variant="subtitle1" component="p" sx={{ mb: 2 }}>
          {t('roleSearch.missingRole.formTitle')}
        </Typography>
        <TextField
          fullWidth
          required
          label={t('roleSearch.missingRole.roleNameLabel')}
          value={title}
          onChange={(event) => setTitle(event.target.value.slice(0, TITLE_MAX))}
          inputProps={{ maxLength: TITLE_MAX, autoComplete: 'off' }}
          sx={{ mb: 2 }}
        />
        <Autocomplete
          sx={{ mb: 2 }}
          options={domainOptions}
          value={domainOption}
          onChange={(_event, next) => setDomainOption(next)}
          getOptionLabel={(option) => option?.label || ''}
          isOptionEqualToValue={(option, value) => option?.value === value?.value}
          clearOnEscape
          renderOption={(props, option) => (
            <li {...props} key={option.id}>
              <IndustrySectorOptionLabel industryId={option.id} label={option.label} />
            </li>
          )}
          renderInput={(params) => (
            <TextField {...params} label={t('roleSearch.missingRole.domainLabel')} />
          )}
        />
        <TextField
          fullWidth
          multiline
          minRows={3}
          label={t('roleSearch.missingRole.noteLabel')}
          placeholder={t('roleSearch.missingRole.notePlaceholder')}
          value={note}
          onChange={(event) => setNote(event.target.value.slice(0, NOTE_MAX))}
          inputProps={{ maxLength: NOTE_MAX }}
          sx={{ mb: 2 }}
        />
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button variant="contained" disabled={!canSend} onClick={handleSubmit}>
            {submitting ? <CircularProgress size={18} color="inherit" /> : t('roleSearch.missingRole.send')}
          </Button>
          <Button disabled={submitting} onClick={() => { setPhase('idle'); setError(''); }}>
            {t('roleSearch.missingRole.cancel')}
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: 2 }}>
      {placement === 'results' && (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {t('roleSearch.missingRole.cantFind')}
        </Typography>
      )}
      <Button variant={placement === 'empty' ? 'contained' : 'outlined'} onClick={openForm}>
        {t('roleSearch.missingRole.reportAction')}
      </Button>
    </Box>
  );
}
