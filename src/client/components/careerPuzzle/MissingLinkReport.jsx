import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  TextField,
  Typography,
} from '@mui/material';
import { baseUILanguage } from '../../hooks/useProfileQueries';

const TITLE_MAX = 200;
const NOTE_MAX = 500;

function categoryLabel(t, category) {
  if (!category) return '';
  return t(`careerPuzzle.categories.${category}`, {
    defaultValue: String(category).replace(/_/g, ' '),
  });
}

function StepSummary({ label, title, category }) {
  const { t } = useTranslation('dashboard');
  const kind = categoryLabel(t, category);
  return (
    <Box sx={{ mb: 2 }}>
      <Typography variant="caption" color="text.secondary" display="block">
        {label}
      </Typography>
      <Typography variant="body1" fontWeight={600}>
        {title}
      </Typography>
      {kind ? (
        <Typography variant="caption" color="text.secondary">
          {kind}
        </Typography>
      ) : null}
    </Box>
  );
}

/**
 * Report a connection the catalog does not offer. Sends one email. Does not change the path.
 * @param {{
 *   placement: 'prompt'|'empty'|'blocked',
 *   fromStep: { title: string, category?: string, pieceId?: string, entityType?: string, entityId?: string },
 *   toStep?: { title: string, category?: string, pieceId?: string, entityType?: string, entityId?: string }|null,
 *   suggestedTitle?: string,
 *   searchQuery?: string,
 *   pathId?: string,
 *   reason: 'no_route'|'not_offered'|'not_found',
 * }} props
 */
export default function MissingLinkReport({
  placement,
  fromStep,
  toStep = null,
  suggestedTitle = '',
  searchQuery = '',
  pathId = '',
  reason,
}) {
  const { t } = useTranslation('dashboard');
  const lang = baseUILanguage();
  const contextKey = [
    fromStep?.pieceId || fromStep?.title || '',
    toStep?.pieceId || '',
    suggestedTitle,
    reason,
  ].join('::');
  const [phase, setPhase] = useState('idle');
  const [toTitle, setToTitle] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setPhase('idle');
    setError('');
    setSubmitting(false);
  }, [contextKey]);

  if (!fromStep?.title) return null;

  const openForm = () => {
    const known = String(toStep?.title || '').trim();
    const typed = suggestedTitle.trim().length >= 2 ? suggestedTitle.trim() : '';
    setToTitle(known || typed);
    setNote('');
    setError('');
    setPhase('form');
  };

  const handleSubmit = async () => {
    const targetName = (toStep?.title || toTitle).trim();
    if (targetName.length < 2 || targetName.length > TITLE_MAX || note.trim().length > NOTE_MAX) return;

    setSubmitting(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch('/api/career-puzzle/missing-link-report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || ''}`,
        },
        body: JSON.stringify({
          fromTitle: fromStep.title.slice(0, TITLE_MAX),
          fromCategory: fromStep.category || null,
          fromPieceId: fromStep.pieceId || null,
          fromEntityType: fromStep.entityType || null,
          fromEntityId: fromStep.entityId || null,
          toTitle: targetName,
          toCategory: toStep?.category || null,
          toPieceId: toStep?.pieceId || null,
          toEntityType: toStep?.entityType || null,
          toEntityId: toStep?.entityId || null,
          note: note.trim(),
          query: searchQuery,
          pathId: pathId || null,
          reason,
          lang,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        if (data.code === 'COOLDOWN') setError(t('careerPuzzle.missingLink.errors.tooMany'));
        else if (data.code === 'DAILY_LIMIT') setError(t('careerPuzzle.missingLink.errors.dailyLimit'));
        else setError(t('careerPuzzle.missingLink.errors.sendFailed'));
        return;
      }
      setPhase('sent');
    } catch {
      setError(t('careerPuzzle.missingLink.errors.sendFailed'));
    } finally {
      setSubmitting(false);
    }
  };

  const align = phase === 'idle' && placement === 'empty' ? 'center' : 'left';
  const compact = placement === 'blocked';

  if (phase === 'sent') {
    return (
      <Alert severity="success" sx={{ mt: compact ? 1.5 : 2, textAlign: 'left' }}>
        <Typography variant="subtitle2" component="p">
          {t('careerPuzzle.missingLink.sentTitle')}
        </Typography>
      </Alert>
    );
  }

  if (phase === 'form') {
    const targetName = (toStep?.title || toTitle).trim();
    const canSend = targetName.length >= 2
      && targetName.length <= TITLE_MAX
      && note.trim().length <= NOTE_MAX
      && !submitting;

    return (
      <Box sx={{ mt: compact ? 1.5 : 2, textAlign: 'left' }}>
        <Typography variant="subtitle1" component="p" sx={{ mb: 0.5 }}>
          {t('careerPuzzle.missingLink.formTitle')}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {t('careerPuzzle.missingLink.formHint')}
        </Typography>
        <StepSummary
          label={t('careerPuzzle.missingLink.fromLabel')}
          title={fromStep.title}
          category={fromStep.category}
        />
        {toStep?.title ? (
          <StepSummary
            label={t('careerPuzzle.missingLink.toLabel')}
            title={toStep.title}
            category={toStep.category}
          />
        ) : (
          <TextField
            fullWidth
            required
            size="small"
            label={t('careerPuzzle.missingLink.toLabel')}
            placeholder={t('careerPuzzle.missingLink.toPlaceholder')}
            value={toTitle}
            onChange={(event) => setToTitle(event.target.value.slice(0, TITLE_MAX))}
            inputProps={{ maxLength: TITLE_MAX, autoComplete: 'off' }}
            sx={{ mb: 2 }}
          />
        )}
        <TextField
          fullWidth
          multiline
          minRows={3}
          size="small"
          label={t('careerPuzzle.missingLink.noteLabel')}
          placeholder={t('careerPuzzle.missingLink.notePlaceholder')}
          value={note}
          onChange={(event) => setNote(event.target.value.slice(0, NOTE_MAX))}
          inputProps={{ maxLength: NOTE_MAX }}
          sx={{ mb: 2 }}
        />
        {error ? (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        ) : null}
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button variant="contained" size="small" disabled={!canSend} onClick={handleSubmit}>
            {submitting ? <CircularProgress size={18} color="inherit" /> : t('careerPuzzle.missingLink.send')}
          </Button>
          <Button size="small" disabled={submitting} onClick={() => { setPhase('idle'); setError(''); }}>
            {t('careerPuzzle.missingLink.cancel')}
          </Button>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={{ mt: compact ? 1 : 2, textAlign: align }}>
      {placement === 'prompt' ? (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {t('careerPuzzle.missingLink.prompt', { from: fromStep.title })}
        </Typography>
      ) : null}
      <Button
        variant="contained"
        color="primary"
        size="small"
        onClick={openForm}
      >
        {placement === 'blocked'
          ? t('careerPuzzle.missingLink.reportThis')
          : t('careerPuzzle.missingLink.reportAction')}
      </Button>
    </Box>
  );
}
