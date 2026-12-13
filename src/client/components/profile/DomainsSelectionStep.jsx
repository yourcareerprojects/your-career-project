import React, { useCallback, useMemo, useState } from 'react';
import {
  Box,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import {
  listIndustryOptions,
  resolveCanonicalIndustry,
} from '../../../constants/industries';
import { listGroupedIndustryOptions } from '../../utils/industrySectorGroups';
import IndustrySectorChip from './IndustrySectorChip';

const SEARCH_MIN_CHARS = 2;

const SELECTED_CHIP_SX = {
  backgroundColor: '#e9ecef',
  borderWidth: 2.5,
  borderColor: '#111',
  boxShadow: '0 0 0 1px #111',
  transform: 'translateY(-1px)',
};

function normalizeSelectedValues(values = []) {
  const seen = new Set();
  const out = [];
  for (const raw of values) {
    const canonical = resolveCanonicalIndustry(raw);
    if (!canonical || seen.has(canonical)) continue;
    seen.add(canonical);
    out.push(canonical);
  }
  return out;
}

function buildSelectedOptions(values = [], lang = 'en') {
  const options = listIndustryOptions(lang);
  const optionsByValue = new Map(options.map((option) => [option.value, option]));
  return values.map((stored) => optionsByValue.get(stored)).filter(Boolean);
}

function optionMatchesQuery(option, query) {
  const label = String(option?.label || '').toLowerCase();
  const value = String(option?.value || '').toLowerCase();
  return label.includes(query) || value.includes(query);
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

/**
 * Manual profile fill: search and pick industries on the step itself
 * (saved to structuredUserInfo.domains).
 */
export default function DomainsSelectionStep({
  value = [],
  onChange,
  lang = 'en',
  maxItems = 5,
}) {
  const { t } = useTranslation('onboarding');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const [search, setSearch] = useState('');

  const selectedValues = useMemo(() => normalizeSelectedValues(value), [value]);
  const selectedSet = useMemo(() => new Set(selectedValues), [selectedValues]);
  const selectedOptions = useMemo(
    () => buildSelectedOptions(selectedValues, lang),
    [selectedValues, lang]
  );

  const allOptions = useMemo(() => listIndustryOptions(lang), [lang]);
  const grouped = useMemo(
    () => listGroupedIndustryOptions(allOptions),
    [allOptions]
  );

  const query = search.trim().toLowerCase();
  const isSearchActive = query.length >= SEARCH_MIN_CHARS;
  const isMobileSearchMode = isMobile && isSearchActive;
  const showSelected = !isMobile || !isSearchActive;

  const visibleGroups = useMemo(() => {
    if (!isSearchActive) return grouped;
    return grouped
      .map((group) => ({
        ...group,
        options: group.options.filter((option) => optionMatchesQuery(option, query)),
      }))
      .filter((group) => group.options.length > 0);
  }, [grouped, isSearchActive, query]);

  const handleToggle = useCallback((option, sourceEl = null) => {
    const canonical = String(option?.value || '').trim();
    if (!canonical) return;
    const scrollContainer = findScrollableAncestor(sourceEl);
    const previousScrollTop = scrollContainer?.scrollTop ?? null;
    const previousWindowScrollY = window.scrollY;
    if (sourceEl instanceof HTMLElement) {
      sourceEl.blur();
    } else if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    const exists = selectedValues.includes(canonical);
    let next;
    if (exists) {
      next = selectedValues.filter((item) => item !== canonical);
    } else {
      if (selectedValues.length >= maxItems) return;
      next = [...selectedValues, canonical];
    }
    onChange?.(next);
    requestAnimationFrame(() => {
      if (scrollContainer && previousScrollTop != null) {
        scrollContainer.scrollTop = previousScrollTop;
      } else if (window.scrollY !== previousWindowScrollY) {
        window.scrollTo({ top: previousWindowScrollY, behavior: 'auto' });
      }
    });
  }, [maxItems, onChange, selectedValues]);

  const atLimit = selectedValues.length >= maxItems;
  const showSearchResults = isSearchActive || isMobileSearchMode;

  const renderOptionChip = (option) => {
    const selected = selectedSet.has(option.value);
    const disabled = !selected && atLimit;
    return (
      <IndustrySectorChip
        key={option.id || option.value}
        value={option.value}
        lang={lang}
        industryId={option.id}
        legacy={Boolean(option.legacy)}
        onClick={(event) => {
          if (!disabled) handleToggle(option, event.currentTarget);
        }}
        sx={{
          cursor: disabled ? 'default' : 'pointer',
          opacity: disabled ? 0.45 : 1,
          pointerEvents: disabled ? 'none' : 'auto',
          ...(selected ? SELECTED_CHIP_SX : {}),
          '&:hover': disabled ? {} : { opacity: 0.88 },
        }}
      />
    );
  };

  return (
    <Box>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ mb: { xs: 1, sm: 2 }, fontSize: { xs: '0.8125rem', sm: '0.875rem' } }}
      >
        {t('domainsSelection.intro')}
      </Typography>
      <TextField
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder={t('domainsSelection.searchPlaceholder')}
        size="small"
        fullWidth
        sx={{ mb: 1 }}
        hiddenLabel
        aria-label={t('domainsSelection.searchPlaceholder')}
      />
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {t('domainsSelection.selectedCount', { count: selectedValues.length, max: maxItems })}
      </Typography>
      {selectedOptions.length > 0 && showSelected ? (
        <Box sx={{ mb: 1.25 }}>
          <Typography variant="body1" sx={{ color: '#950202', fontWeight: 600, mb: 1.5 }}>
            {t('domainsSelection.selectedTitle')}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {selectedOptions.map((option) => (
              <IndustrySectorChip
                key={option.value}
                value={option.value}
                lang={lang}
                industryId={option.id}
                legacy={Boolean(option.legacy)}
                onDelete={(event) => handleToggle(option, event?.currentTarget)}
                sx={{
                  ...SELECTED_CHIP_SX,
                  cursor: 'pointer',
                }}
              />
            ))}
          </Box>
        </Box>
      ) : null}
      <Box sx={{ mt: 1, pt: 1, borderTop: '1px solid', borderColor: 'divider' }}>
        <Typography variant="body1" sx={{ color: '#950202', fontWeight: 600, mb: showSearchResults ? 1.5 : 0.5 }}>
          {showSearchResults
            ? t('domainsSelection.searchResultsTitle')
            : t('domainsSelection.recommendationsTitle')}
        </Typography>
        {showSearchResults ? null : (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
            {t('domainsSelection.recommendationsHint')}
          </Typography>
        )}
        {visibleGroups.length === 0 ? (
          <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
            {t('domainsSelection.noSearchResults')}
          </Typography>
        ) : visibleGroups.map((group) => (
          <Box key={group.key} sx={{ mb: 3 }}>
            <Typography variant="body1" sx={{ color: '#950202', fontWeight: 600, mb: 1.5 }}>
              {t(`profilePage.structuredInfo.industrySectors.groups.${group.key}`)}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {group.options.map((option) => renderOptionChip(option))}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
