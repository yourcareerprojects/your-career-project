import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Button,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
  TextField,
  Typography,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import EditIcon from '@mui/icons-material/Edit';
import ReplayIcon from '@mui/icons-material/Replay';
import { useTranslation } from 'react-i18next';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import {
  coachingChatComposerSx,
  coachingChatRootSx,
  coachingChatPageRootSx,
  coachingChatDialogRootSx,
  useCoachingChatAutoScroll,
  useDebouncedCoachingPersist,
} from '../../hooks/useCoachingChatAutoScroll';
import CoachingChatFailureAlert from '../profile/CoachingChatFailureAlert';

function blankDrafts(count) {
  return Array.from({ length: count }, () => '');
}

function LinesSummaryPanel({
  lines,
  onLinesChange,
  introText,
  confirmCta,
  onConfirm,
  onRestartChat,
  initialEditing = false,
  showConfirm = true,
  onEditingChange,
  disabled = false,
  i18nBase,
  normalizeLines,
  draftCount,
}) {
  const { t } = useTranslation('onboarding');
  const { t: tDashboard } = useTranslation('dashboard');
  const [editing, setEditing] = useState(Boolean(initialEditing));

  useEffect(() => {
    onEditingChange?.(editing);
  }, [editing, onEditingChange]);
  const [editDrafts, setEditDrafts] = useState(() => (
    initialEditing ? (lines.length > 0 ? lines : blankDrafts(draftCount)) : []
  ));

  const startEditing = () => {
    setEditDrafts(lines.length > 0 ? [...lines] : blankDrafts(draftCount));
    setEditing(true);
  };

  const saveEditing = () => {
    const cleaned = normalizeLines(editDrafts);
    if (cleaned.length === 0) return;
    onLinesChange?.(cleaned);
    setEditing(false);
    setEditDrafts([]);
  };

  return (
    <Box>
      {introText ? (
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {introText}
        </Typography>
      ) : null}
      {editing ? (
        <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
          {editDrafts.map((line, idx) => (
            <TextField
              key={`line-edit-${idx}`}
              fullWidth
              size="small"
              hiddenLabel
              value={line}
              disabled={disabled}
              onChange={(event) => {
                const next = [...editDrafts];
                next[idx] = event.target.value.replace(/\r?\n/g, ' ');
                setEditDrafts(next);
              }}
              sx={{ mb: idx < editDrafts.length - 1 ? 1.5 : 0 }}
              inputProps={{
                'aria-label': tDashboard(`${i18nBase}.summary.lineLabel`, { index: idx + 1 }),
              }}
            />
          ))}
        </Paper>
      ) : (
        <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
          <List dense disablePadding>
            {lines.map((line, idx) => (
              <ListItem key={`${idx}-${line}`} disableGutters>
                <ListItemText
                  primary={`${idx + 1}. ${line}`}
                  primaryTypographyProps={{ variant: 'body2' }}
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
        {!editing ? (
          <>
            <Button size="small" variant="outlined" startIcon={<EditIcon />} onClick={startEditing} disabled={disabled}>
              {t('profilePage.actions.edit')}
            </Button>
            {onRestartChat ? (
              <Button
                size="small"
                variant="outlined"
                startIcon={<ReplayIcon />}
                onClick={onRestartChat}
                disabled={disabled}
              >
                {t('profilePage.actions.restartCoachingChat')}
              </Button>
            ) : null}
            {showConfirm ? (
              <Button
                size="small"
                variant="contained"
                onClick={onConfirm}
                disabled={disabled || lines.length === 0}
              >
                {confirmCta}
              </Button>
            ) : null}
          </>
        ) : (
          <>
            <Button size="small" variant="contained" onClick={saveEditing} disabled={disabled}>
              {t('profilePage.actions.save')}
            </Button>
            <Button size="small" variant="text" onClick={() => setEditing(false)} disabled={disabled}>
              {t('profilePage.actions.cancel')}
            </Button>
          </>
        )}
      </Box>
    </Box>
  );
}

/**
 * Short coaching chat that ends in an editable list of lines.
 * Callers decide the endpoint, copy, and saved shape.
 * confirmInFooter moves the confirm button to a parent wizard footer.
 */
export default function ReflectionLinesCoaching({
  profileData = null,
  seniority: seniorityOverride,
  cvContext: cvContextOverride,
  onComplete,
  disabled = false,
  layout = 'page',
  confirmInFooter = false,
  onSummaryFooterStateChange,
  onBindConfirm,
  onChatPersist,
  initialLines = [],
  initialMessages = [],
  initialManualEntry = false,
  draftCount,
  i18nBase,
  summaryField,
  normalizeLines,
  postCoaching,
  buildCvContext,
}) {
  const { t, i18n } = useTranslation('dashboard');
  const coachingLang = baseUILanguage() || String(i18n.language || 'de').toLowerCase().split('-')[0];
  const seniority = seniorityOverride && typeof seniorityOverride === 'object'
    ? seniorityOverride
    : (profileData?.seniority || {});
  const cvContext = useMemo(() => {
    if (cvContextOverride !== undefined) return cvContextOverride;
    return buildCvContext(profileData, coachingLang);
  }, [cvContextOverride, profileData, coachingLang, buildCvContext]);
  const normalizedInitialLines = (Array.isArray(initialLines) ? initialLines : [])
    .map((line) => String(line || '').trim())
    .filter(Boolean);
  const normalizedInitialMessages = Array.isArray(initialMessages) ? initialMessages : [];
  const hasInitialSummary = normalizedInitialLines.length > 0;
  const hasInitialChat = normalizedInitialMessages.length > 0;
  const startInManualEntry = Boolean(initialManualEntry) && !hasInitialSummary;
  const [phase, setPhase] = useState(hasInitialSummary || startInManualEntry ? 'summary' : 'chat');
  const [messages, setMessages] = useState(hasInitialSummary ? [] : normalizedInitialMessages);
  const [lines, setLines] = useState(normalizedInitialLines);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [bootstrapped, setBootstrapped] = useState(hasInitialSummary || hasInitialChat || startInManualEntry);
  const [manualEntry, setManualEntry] = useState(Boolean(initialManualEntry));
  const [summaryEditing, setSummaryEditing] = useState(startInManualEntry);
  const [bootstrapNonce, setBootstrapNonce] = useState(0);
  const messagesRef = useRef(messages);
  const bootstrapStartedRef = useRef(false);
  const requestNextRef = useRef(null);
  const chatInputReady = phase === 'chat' && bootstrapped && !loading && !disabled;
  const {
    messagesScrollRef,
    messagesEndRef,
    inputAreaRef,
    inputRef,
    messagesScrollSx,
    inputAreaSx,
    scrollToBottom,
  } = useCoachingChatAutoScroll([messages, phase, loading, bootstrapped], {
    focusInputWhen: chatInputReady,
    layout,
  });

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useDebouncedCoachingPersist(onChatPersist, {
    phase,
    messages,
    lines,
    manualEntry,
  });

  const requestNext = useCallback(async (history) => {
    const data = await postCoaching({
      seniority,
      messages: history,
      lang: coachingLang,
      cvContext,
    });
    if (data.phase === 'summary') {
      setLines(normalizeLines(data[summaryField]));
      setMessages([
        ...history,
        { role: 'assistant', content: data.message?.content || '' },
      ]);
      setPhase('summary');
      return;
    }
    const assistantMessage = data.message?.content?.trim();
    if (!assistantMessage) {
      throw new Error(t(`${i18nBase}.errors.emptyQuestion`));
    }
    setMessages([...history, { role: 'assistant', content: assistantMessage }]);
  }, [seniority, coachingLang, cvContext, t, postCoaching, normalizeLines, summaryField, i18nBase]);

  requestNextRef.current = requestNext;

  useEffect(() => {
    if (bootstrapped || phase !== 'chat' || bootstrapStartedRef.current) return undefined;
    bootstrapStartedRef.current = true;
    let cancelled = false;
    setLoading(true);
    setError('');
    void (async () => {
      try {
        await requestNextRef.current([]);
        if (!cancelled) setBootstrapped(true);
      } catch (err) {
        if (!cancelled) {
          bootstrapStartedRef.current = false;
          setError(err.message || t(`${i18nBase}.errors.loadFailed`));
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
      bootstrapStartedRef.current = false;
      setLoading(false);
    };
  }, [bootstrapped, phase, bootstrapNonce, t, i18nBase]);

  const handleSend = async () => {
    const answer = draft.trim();
    if (!answer || loading || disabled) return;
    const history = [...messagesRef.current, { role: 'user', content: answer }];
    setMessages(history);
    setDraft('');
    setLoading(true);
    setError('');
    try {
      await requestNext(history);
    } catch (err) {
      setError(err.message || t(`${i18nBase}.errors.sendFailed`));
      setMessages(messagesRef.current);
      setDraft(answer);
    } finally {
      setLoading(false);
    }
  };

  const handleEnterManually = useCallback(() => {
    setError('');
    setLoading(false);
    setDraft('');
    setMessages([]);
    setLines([]);
    setManualEntry(true);
    setSummaryEditing(true);
    setBootstrapped(true);
    setPhase('summary');
  }, []);

  const handleRestartChat = useCallback(() => {
    bootstrapStartedRef.current = false;
    setPhase('chat');
    setMessages([]);
    setLines([]);
    setDraft('');
    setError('');
    setManualEntry(false);
    setSummaryEditing(false);
    setBootstrapped(false);
    setBootstrapNonce((n) => n + 1);
  }, []);

  const handleConfirm = useCallback(() => {
    const cleaned = normalizeLines(lines);
    if (cleaned.length === 0 || disabled) return;
    onComplete?.(cleaned);
  }, [lines, onComplete, disabled, normalizeLines]);

  useEffect(() => {
    if (!onSummaryFooterStateChange) return undefined;
    if (phase !== 'summary') {
      onSummaryFooterStateChange({ canConfirm: false, isEditing: false, hasSummary: false });
      return undefined;
    }
    const hasSummary = lines.some((item) => String(item || '').trim());
    onSummaryFooterStateChange({
      canConfirm: true,
      isEditing: summaryEditing,
      hasSummary,
    });
    return undefined;
  }, [phase, lines, summaryEditing, onSummaryFooterStateChange]);

  useEffect(() => () => {
    onSummaryFooterStateChange?.({ canConfirm: false, isEditing: false, hasSummary: false });
  }, [onSummaryFooterStateChange]);

  useEffect(() => {
    if (!confirmInFooter || phase !== 'summary' || !onBindConfirm) return undefined;
    onBindConfirm(handleConfirm);
    return undefined;
  }, [confirmInFooter, phase, onBindConfirm, handleConfirm]);

  if (phase === 'summary') {
    return (
      <Box sx={{ opacity: disabled ? 0.7 : 1, pointerEvents: disabled ? 'none' : 'auto' }}>
        <LinesSummaryPanel
          lines={lines}
          onLinesChange={setLines}
          introText={manualEntry
            ? t('coachingFallback.manualIntro', { ns: 'onboarding' })
            : t(`${i18nBase}.summary.intro`)}
          confirmCta={t(`${i18nBase}.summary.confirmCta`)}
          onConfirm={handleConfirm}
          onRestartChat={handleRestartChat}
          initialEditing={manualEntry && !lines.some((line) => String(line || '').trim())}
          showConfirm={!confirmInFooter}
          onEditingChange={setSummaryEditing}
          disabled={disabled}
          i18nBase={i18nBase}
          normalizeLines={normalizeLines}
          draftCount={draftCount}
        />
      </Box>
    );
  }

  return (
    <Box sx={{
      ...coachingChatRootSx,
      ...(layout === 'page' ? coachingChatPageRootSx : coachingChatDialogRootSx),
      opacity: disabled ? 0.7 : 1,
      pointerEvents: disabled ? 'none' : 'auto',
    }}
    >
      <CoachingChatFailureAlert
        error={error}
        loading={loading}
        onDismiss={() => setError('')}
        onRetry={!bootstrapped ? () => {
          setError('');
          bootstrapStartedRef.current = false;
          setBootstrapNonce((n) => n + 1);
        } : undefined}
        onEnterManually={handleEnterManually}
      />
      <Box ref={messagesScrollRef} sx={messagesScrollSx}>
        {messages.length === 0 && loading ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <CircularProgress size={20} />
            <Typography variant="body2" color="text.secondary">
              {t(`${i18nBase}.chat.loading`)}
            </Typography>
          </Box>
        ) : null}
        {messages.map((msg, idx) => (
          <Box
            key={`${idx}-${msg.role}-${msg.content.slice(0, 24)}`}
            sx={{
              display: 'flex',
              justifyContent: msg.role === 'user' ? 'flex-end' : 'flex-start',
              mb: 1.5,
            }}
          >
            <Paper
              elevation={0}
              sx={{
                px: 1.5,
                py: 1,
                maxWidth: '85%',
                bgcolor: msg.role === 'user' ? 'primary.main' : 'background.paper',
                color: msg.role === 'user' ? 'primary.contrastText' : 'text.primary',
                borderRadius: 2,
                border: msg.role === 'user' ? 'none' : '1px solid',
                borderColor: 'divider',
              }}
            >
              <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                {msg.content}
              </Typography>
            </Paper>
          </Box>
        ))}
        {loading && messages.length > 0 ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CircularProgress size={16} />
            <Typography variant="caption" color="text.secondary">
              {t(`${i18nBase}.chat.thinking`)}
            </Typography>
          </Box>
        ) : null}
        <Box ref={messagesEndRef} sx={{ height: 0 }} aria-hidden />
      </Box>
      <Box ref={inputAreaRef} sx={inputAreaSx}>
        <Divider sx={{ mb: 2, display: { xs: 'none', sm: 'block' } }} />
        <Box sx={coachingChatComposerSx}>
          <TextField
            inputRef={inputRef}
            fullWidth
            multiline
            minRows={1}
            maxRows={4}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder={t(`${i18nBase}.chat.inputPlaceholder`)}
            disabled={loading || !bootstrapped || disabled}
            size="small"
            onFocus={() => scrollToBottom({ smooth: false })}
            onKeyDown={(event) => {
              if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                void handleSend();
              }
            }}
          />
          <Button
            variant="contained"
            onClick={() => void handleSend()}
            disabled={loading || !bootstrapped || !draft.trim() || disabled}
            endIcon={loading ? <CircularProgress size={16} color="inherit" /> : <SendIcon />}
            sx={{ flexShrink: 0 }}
          >
            {t(`${i18nBase}.chat.sendCta`)}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
