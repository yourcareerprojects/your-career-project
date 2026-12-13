import React, { useEffect, useRef, useMemo, useState } from 'react';
import {
  Box,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  List,
  ListItemButton,
  ListItemText,
  TextField,
  Typography,
} from '@mui/material';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import CloseIcon from '@mui/icons-material/Close';
import ClearIcon from '@mui/icons-material/Clear';
import SearchIcon from '@mui/icons-material/Search';
import { useTranslation } from 'react-i18next';
import { IndustrySectorOptionLabel } from '../profile/IndustrySectorChip';

/**
 * A phone, including sideways. A wide touch desktop still has a coarse pointer,
 * so width and height keep that screen on the side-by-side layout.
 */
export const PUZZLE_PHONE_SEARCH_MEDIA = [
  '(hover: none) and (pointer: coarse) and (max-width: 899.95px)',
  '(hover: none) and (pointer: coarse) and (max-height: 500px)',
].join(', ');

/**
 * Layers above the add-step sheet (domain list, detail, credential).
 * The sheet owns the history entry; back dismisses the top layer first.
 */
const overlayDismissStack = [];
let sheetHistoryToken = 0;

export function usePuzzleOverlayDismiss(active, onDismiss) {
  const onDismissRef = useRef(onDismiss);
  onDismissRef.current = onDismiss;

  useEffect(() => {
    if (!active) return undefined;
    const dismiss = () => onDismissRef.current?.();
    overlayDismissStack.push(dismiss);
    return () => {
      const index = overlayDismissStack.lastIndexOf(dismiss);
      if (index >= 0) overlayDismissStack.splice(index, 1);
    };
  }, [active]);
}

/** One history entry for the phone add-step sheet, so the system back gesture closes it. */
export function usePuzzleSheetHistory(active, onDismissSheet) {
  const onDismissRef = useRef(onDismissSheet);
  onDismissRef.current = onDismissSheet;

  useEffect(() => {
    if (!active) return undefined;
    const token = ++sheetHistoryToken;
    const pushSheetEntry = () => {
      const previous = window.history.state && typeof window.history.state === 'object'
        ? window.history.state
        : {};
      window.history.pushState({ ...previous, puzzleAddStepSheet: true }, '');
    };
    if (!window.history.state?.puzzleAddStepSheet) pushSheetEntry();
    const onPop = () => {
      const dismissChild = overlayDismissStack[overlayDismissStack.length - 1];
      if (dismissChild) {
        dismissChild();
        if (!window.history.state?.puzzleAddStepSheet) pushSheetEntry();
        return;
      }
      onDismissRef.current?.();
    };
    window.addEventListener('popstate', onPop);
    return () => {
      window.removeEventListener('popstate', onPop);
      window.setTimeout(() => {
        // StrictMode remounts this effect immediately and takes a newer token.
        if (sheetHistoryToken !== token) return;
        if (window.history.state?.puzzleAddStepSheet) window.history.back();
      }, 0);
    };
  }, [active]);
}

export function usePuzzlePhoneLayout() {
  const [phone, setPhone] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia(PUZZLE_PHONE_SEARCH_MEDIA).matches
  ));

  useEffect(() => {
    const media = window.matchMedia(PUZZLE_PHONE_SEARCH_MEDIA);
    const onChange = () => setPhone(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return phone;
}

/**
 * Domain filter for a phone. A full-screen sheet keeps the list on screen
 * and takes the tap, instead of a popper that the keyboard scrolls away.
 */
export default function PuzzleDomainFilter({
  options = [],
  value = '',
  onChange,
  sx,
}) {
  const { t } = useTranslation('dashboard');
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState('');
  usePuzzleOverlayDismiss(open, () => {
    setOpen(false);
    setFilter('');
  });
  const selected = options.find((option) => option.value === value) || null;
  const query = filter.trim().toLocaleLowerCase();
  const visibleOptions = useMemo(() => {
    if (!query) return options;
    return options.filter((option) => option.label.toLocaleLowerCase().includes(query));
  }, [options, query]);

  const close = () => {
    setOpen(false);
    setFilter('');
  };

  const choose = (nextValue) => {
    onChange?.(nextValue || '');
    close();
  };

  return (
    <>
      <TextField
        fullWidth
        size="small"
        label={t('roleSearch.domainFilterLabel')}
        placeholder={t('roleSearch.domainFilterPlaceholder')}
        value={selected?.label || ''}
        sx={sx}
        InputProps={{
          readOnly: true,
          sx: { cursor: 'pointer' },
          endAdornment: (
            <InputAdornment position="end">
              {value ? (
                <IconButton
                  size="small"
                  edge="end"
                  aria-label={t('roleSearch.domainFilterPlaceholder')}
                  onPointerDown={(event) => event.stopPropagation()}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    onChange?.('');
                  }}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              ) : (
                <ArrowDropDownIcon color="action" />
              )}
            </InputAdornment>
          ),
        }}
        inputProps={{
          readOnly: true,
          'aria-haspopup': 'dialog',
          'aria-expanded': open,
        }}
        onPointerDown={(event) => {
          const target = event.target;
          if (target instanceof Element && target.closest('button')) return;
          // Don't focus the field. A focused input opens the keyboard and scrolls the page.
          event.preventDefault();
          setOpen(true);
        }}
      />
      <Dialog
        fullScreen
        open={open}
        onClose={close}
        disableRestoreFocus
        disableScrollLock
        PaperProps={{
          sx: { display: 'flex', flexDirection: 'column' },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            pt: 'env(safe-area-inset-top, 0px)',
            pb: 'env(safe-area-inset-bottom, 0px)',
          }}
        >
          <DialogTitle sx={{ display: 'flex', alignItems: 'center', pr: 1 }}>
            <Box sx={{ flex: 1 }}>{t('roleSearch.domainFilterLabel')}</Box>
            <IconButton
              aria-label={t('roleSearch.domainFilterClose')}
              onClick={close}
              edge="end"
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <Box sx={{ px: 2, pb: 1 }}>
            <TextField
              fullWidth
              autoFocus
              size="small"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              placeholder={t('roleSearch.domainFilterSearchPlaceholder')}
              inputProps={{
                'aria-label': t('roleSearch.domainFilterSearchPlaceholder'),
                style: { fontSize: 16 },
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon fontSize="small" />
                  </InputAdornment>
                ),
              }}
            />
          </Box>
          <DialogContent sx={{ p: 0, flex: 1, minHeight: 0 }}>
            <List disablePadding>
              {query ? null : (
                <ListItemButton
                  selected={!value}
                  onClick={() => choose('')}
                  sx={{ minHeight: 48 }}
                >
                  <ListItemText primary={t('roleSearch.domainFilterPlaceholder')} />
                </ListItemButton>
              )}
              {visibleOptions.map((option) => (
                <ListItemButton
                  key={option.id || option.value}
                  selected={option.value === value}
                  onClick={() => choose(option.value)}
                  sx={{ minHeight: 48 }}
                >
                  <IndustrySectorOptionLabel industryId={option.id} label={option.label} />
                </ListItemButton>
              ))}
            </List>
            {query && visibleOptions.length === 0 ? (
              <Typography variant="body2" color="text.secondary" sx={{ px: 2, py: 3, textAlign: 'center' }}>
                {t('roleSearch.domainFilterNoMatches')}
              </Typography>
            ) : null}
          </DialogContent>
        </Box>
      </Dialog>
    </>
  );
}
