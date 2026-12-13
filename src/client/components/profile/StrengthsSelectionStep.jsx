import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Box,
  CircularProgress,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import { getProfileApiLangQuery } from '../../utils/profileApiLangQuery';
import SkillDomainChip from './SkillDomainChip';

const SEARCH_DEBOUNCE_MS = 300;
const SEARCH_MIN_CHARS = 2;

async function postRoleSkillDomainSearch({ token, query, contextTexts, selectedLabels }) {
  const res = await fetch(`/api/profile/role-skill-domains/search?${getProfileApiLangQuery()}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: JSON.stringify({
      query: query || '',
      contextTexts: Array.isArray(contextTexts) ? contextTexts : [],
      selectedLabels: Array.isArray(selectedLabels) ? selectedLabels : [],
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || data.details || 'Failed to load skill domains');
    err.status = res.status;
    throw err;
  }
  return {
    mode: data.mode === 'search' ? 'search' : 'recommendations',
    skillDomains: Array.isArray(data.skillDomains) ? data.skillDomains : [],
  };
}

function normalizeSelectedLabels(values = []) {
  const seen = new Set();
  const out = [];
  for (const raw of values) {
    const label = String(typeof raw === 'string' ? raw : raw?.name || raw?.label || '').trim();
    if (!label) continue;
    const key = label.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(label);
  }
  return out;
}

function dedupeCatalogByLabel(catalog = []) {
  const seen = new Set();
  const out = [];
  for (const item of catalog) {
    const label = String(item?.label || '').trim();
    if (!label) continue;
    const key = label.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

function findScrollableAncestor(element) {
  let node = element?.parentElement || null;
  while (node) {
    const style = window.getComputedStyle(node);
    const overflowY = style?.overflowY || '';
    if (
      (overflowY === 'auto' || overflowY === 'scroll')
      && node.scrollHeight > node.clientHeight
    ) {
      return node;
    }
    node = node.parentElement;
  }
  return null;
}

const resultsPanelSx = {
  mt: 1,
  pt: 1,
  borderTop: '1px solid',
  borderColor: 'divider',
};

/**
 * Manual profile fill: search and pick strengths on the step itself
 * (saved to structuredUserInfo.skillDomains).
 */
export default function StrengthsSelectionStep({
  value = [],
  onChange,
  maxItems = 5,
  recommendationContextTexts = [],
}) {
  const { t } = useTranslation('onboarding');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [resultMode, setResultMode] = useState('recommendations');
  const [results, setResults] = useState([]);

  const selectedLabels = useMemo(() => normalizeSelectedLabels(value), [value]);
  const selectedSet = useMemo(
    () => new Set(selectedLabels.map((label) => label.toLowerCase())),
    [selectedLabels]
  );

  const selectedLabelsRef = useRef(selectedLabels);
  selectedLabelsRef.current = selectedLabels;

  const contextKey = useMemo(
    () => JSON.stringify(
      (Array.isArray(recommendationContextTexts) ? recommendationContextTexts : [])
        .map((item) => String(item || '').trim())
        .filter(Boolean)
    ),
    [recommendationContextTexts]
  );

  const contextTexts = useMemo(() => {
    try {
      const parsed = JSON.parse(contextKey);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [contextKey]);

  const fetchGenerationRef = useRef(0);

  useEffect(() => {
    const handle = window.setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, SEARCH_DEBOUNCE_MS);
    return () => window.clearTimeout(handle);
  }, [search]);

  useEffect(() => {
    const fetchGeneration = fetchGenerationRef.current + 1;
    fetchGenerationRef.current = fetchGeneration;
    const query = debouncedSearch.length >= SEARCH_MIN_CHARS ? debouncedSearch : '';
    setLoading(true);
    setError('');
    const token = localStorage.getItem('token');
    postRoleSkillDomainSearch({
      token,
      query,
      contextTexts,
      selectedLabels: selectedLabelsRef.current,
    })
      .then((data) => {
        if (fetchGenerationRef.current !== fetchGeneration) return;
        setResults(dedupeCatalogByLabel(data.skillDomains));
        setResultMode(data.mode);
      })
      .catch((err) => {
        if (fetchGenerationRef.current !== fetchGeneration) return;
        setError(err.message || t('strengthsSelection.errors.loadFailed'));
        setResults([]);
      })
      .finally(() => {
        if (fetchGenerationRef.current === fetchGeneration) {
          setLoading(false);
        }
      });
    return undefined;
  }, [debouncedSearch, contextKey, contextTexts, t]);

  const handleToggle = useCallback((label, sourceEl = null) => {
    const trimmed = String(label || '').trim();
    if (!trimmed) return;
    const scrollContainer = findScrollableAncestor(sourceEl);
    const previousScrollTop = scrollContainer?.scrollTop ?? null;
    const previousWindowScrollY = window.scrollY;
    if (sourceEl instanceof HTMLElement) {
      sourceEl.blur();
    } else if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    const current = selectedLabelsRef.current;
    const exists = current.some((item) => item.toLowerCase() === trimmed.toLowerCase());
    let next;
    if (exists) {
      next = current.filter((item) => item.toLowerCase() !== trimmed.toLowerCase());
    } else {
      if (current.length >= maxItems) return;
      next = [...current, trimmed];
    }
    onChange?.(next);
    requestAnimationFrame(() => {
      if (scrollContainer && previousScrollTop != null) {
        scrollContainer.scrollTop = previousScrollTop;
      } else if (window.scrollY !== previousWindowScrollY) {
        window.scrollTo({ top: previousWindowScrollY, behavior: 'auto' });
      }
    });
  }, [maxItems, onChange]);

  const isSearchActive = debouncedSearch.length >= SEARCH_MIN_CHARS;
  const isSearchUiActive = search.trim().length >= SEARCH_MIN_CHARS;
  const isMobileSearchMode = isMobile && isSearchUiActive;
  const showRecommendations = !isMobileSearchMode;
  const showSelectedOnMobile = !isMobile || !isSearchUiActive;
  const resultsTitle = (isSearchActive || isMobileSearchMode)
    ? t('strengthsSelection.searchResultsTitle')
    : t('strengthsSelection.recommendationsTitle');

  const hasResults = results.length > 0;
  const hasSearchResultsReady = isSearchActive && resultMode === 'search';
  const isWaitingForSearch = isMobileSearchMode && !isSearchActive;
  const showResultsLoading = isWaitingForSearch
    || (isMobileSearchMode && (!hasSearchResultsReady || loading))
    || (showRecommendations && loading && !hasResults);

  return (
    <Box>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: { xs: 1, sm: 2 }, fontSize: { xs: '0.8125rem', sm: '0.875rem' } }}
      >
        {t('strengthsSelection.intro')}
      </Typography>
      <TextField
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t('strengthsSelection.searchPlaceholder')}
        size="small"
        fullWidth
        sx={{ mb: 1 }}
        hiddenLabel
        aria-label={t('strengthsSelection.searchPlaceholder')}
      />
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {t('strengthsSelection.selectedCount', { count: selectedLabels.length, max: maxItems })}
      </Typography>
      {selectedLabels.length > 0 && showSelectedOnMobile ? (
        <Box sx={{ mb: 1.25 }}>
          <Typography variant="body1" sx={{ color: '#950202', fontWeight: 600, mb: 1.5 }}>
            {t('strengthsSelection.selectedTitle')}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
            {selectedLabels.map((label) => (
              <SkillDomainChip
                key={label}
                label={label}
                domainKey={label}
                selected
                onDelete={(event) => handleToggle(label, event?.currentTarget)}
              />
            ))}
          </Box>
        </Box>
      ) : null}
      <Box sx={resultsPanelSx}>
        {error ? (
          <Alert severity="error" sx={{ mb: 1.25 }} onClose={() => setError('')}>
            {error}
          </Alert>
        ) : null}
        {showResultsLoading ? (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, py: 2 }}>
            <CircularProgress size={22} />
            <Typography variant="body2" color="text.secondary">
              {t('strengthsSelection.loading')}
            </Typography>
          </Box>
        ) : (
          <>
            {loading && showRecommendations ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <CircularProgress size={16} />
                <Typography variant="caption" color="text.secondary">
                  {t('strengthsSelection.loading')}
                </Typography>
              </Box>
            ) : null}
            <Typography
              variant="body1"
              sx={{ color: '#950202', fontWeight: 600, mb: isSearchActive || isMobileSearchMode ? 1.5 : 0.5 }}
            >
              {resultsTitle}
            </Typography>
            {!isSearchActive && !isMobileSearchMode ? (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
                {t('strengthsSelection.recommendationsHint')}
              </Typography>
            ) : null}
            {!hasResults || (isMobileSearchMode && !hasSearchResultsReady) ? (
              <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                {(isSearchActive || isMobileSearchMode)
                  ? t('strengthsSelection.noSearchResults')
                  : t('strengthsSelection.noRecommendations')}
              </Typography>
            ) : (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
                {results.map((item) => {
                  const label = String(item.label || '').trim();
                  if (!label) return null;
                  const key = String(item.key || label).trim();
                  const selected = selectedSet.has(label.toLowerCase());
                  const atLimit = !selected && selectedLabels.length >= maxItems;
                  return (
                    <SkillDomainChip
                      key={key}
                      label={label}
                      domainKey={key}
                      selected={selected}
                      onClick={(event) => handleToggle(label, event.currentTarget)}
                      disabled={atLimit}
                    />
                  );
                })}
              </Box>
            )}
          </>
        )}
      </Box>
    </Box>
  );
}
