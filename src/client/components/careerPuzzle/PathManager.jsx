import React from 'react';
import { Box, Button, Portal, Typography, useTheme } from '@mui/material';
import UndoIcon from '@mui/icons-material/Undo';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import StarIcon from '@mui/icons-material/Star';
import SaveIcon from '@mui/icons-material/Save';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useTranslation } from 'react-i18next';

/**
 * Toolbar height. MUI uses 56px below the sm breakpoint and 64px from there,
 * while Layout always offsets the page by 64px. The compact bar is phone-only.
 */
const APP_BAR_HEIGHT = { xs: 56, sm: 64 };

/**
 * Extra top padding so page content starts below the phone action bar.
 * Desktop has no bar: the buttons sit in the page, like PuzzleYOU.
 * Layout main already pads 16px (xs) and 24px (sm).
 */
export const PATH_ACTION_BAR_CLEARANCE = { xs: 4, sm: 0 };

const COMPACT_BUTTON_SX = {
  fontWeight: 600,
  px: 1.25,
  py: 0.625,
  fontSize: '0.8125rem',
  lineHeight: 1.25,
  flex: '1 1 0',
  minWidth: 0,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  '& .MuiButton-startIcon': {
    mr: 0.5,
    '& > *:nth-of-type(1)': { fontSize: 18 },
  },
};

/** Same metrics as ProfilePageActionBar's desktop buttons on PuzzleYOU. */
export const PATH_DESKTOP_BUTTON_SX = {
  fontWeight: 600,
  px: 3,
  py: 1.5,
  fontSize: '1rem',
  width: 'auto',
};

const DESKTOP_ROW_SX = {
  display: { xs: 'none', sm: 'flex' },
  flexDirection: 'row',
  justifyContent: 'center',
  alignItems: 'center',
  gap: 2,
  mb: 4,
  width: '100%',
  maxWidth: 1200,
  mx: 'auto',
};

/**
 * Undo and save for the path.
 * Phone: compact bar under the yellow app bar.
 * Desktop: centered pair matching PuzzleYOU's "Dein Puzzle" / "Neues Coaching" buttons.
 */
export default function PathManager({
  canUndo = false,
  canSave = false,
  isFavorite = false,
  onUndo,
  onSaveClick,
  undoPending = false,
  savePending = false,
  showSave = true,
  savedEdit = false,
  hasUnsavedChanges = false,
  onSaveCopyClick,
  hidden = false,
}) {
  const { t } = useTranslation('dashboard');
  const theme = useTheme();
  if (hidden) return null;
  const undoLabel = t('careerPuzzle.undo');
  const saveLabel = isFavorite ? t('careerPuzzle.unfavorite') : t('careerPuzzle.favorite');
  const saveChangesLabel = t('careerPuzzle.saveChanges');
  const saveCopyLabel = t('careerPuzzle.saveAsCopy');
  const regionLabel = [undoLabel, savedEdit ? saveChangesLabel : saveLabel].filter(Boolean).join(', ');

  const renderActions = (compact) => {
    const buttonSx = compact ? COMPACT_BUTTON_SX : PATH_DESKTOP_BUTTON_SX;
    const size = compact ? 'small' : 'medium';
    return (
      <>
        <Button
          size={size}
          variant="outlined"
          color="primary"
          startIcon={<UndoIcon />}
          disabled={!canUndo || undoPending || savePending}
          onClick={onUndo}
          aria-label={undoLabel}
          sx={buttonSx}
        >
          {undoLabel}
        </Button>
        {savedEdit ? (
          <>
            <Button
              size={size}
              variant="contained"
              color="primary"
              startIcon={savePending ? null : <SaveIcon />}
              disabled={!hasUnsavedChanges || savePending}
              onClick={onSaveClick}
              aria-label={saveChangesLabel}
              sx={buttonSx}
            >
              {saveChangesLabel}
            </Button>
            <Button
              size={size}
              variant="outlined"
              color="primary"
              startIcon={<ContentCopyIcon />}
              disabled={!hasUnsavedChanges || savePending}
              onClick={onSaveCopyClick}
              aria-label={saveCopyLabel}
              sx={buttonSx}
            >
              {saveCopyLabel}
            </Button>
          </>
        ) : null}
        {showSave && !savedEdit ? (
          <Button
            size={size}
            variant={compact ? 'outlined' : 'contained'}
            color="primary"
            startIcon={isFavorite ? <StarIcon /> : <StarBorderIcon />}
            disabled={!canSave || savePending}
            onClick={onSaveClick}
            aria-label={saveLabel}
            sx={buttonSx}
          >
            {saveLabel}
          </Button>
        ) : null}
      </>
    );
  };

  return (
    <>
      <Box role="region" aria-label={regionLabel} sx={DESKTOP_ROW_SX}>
        {renderActions(false)}
      </Box>
      <Portal>
        <Box
          role="region"
          aria-label={regionLabel}
          sx={{
            position: 'fixed',
            top: APP_BAR_HEIGHT,
            left: 0,
            right: 0,
            zIndex: theme.zIndex.appBar - 1,
            display: { xs: 'flex', sm: 'none' },
            gap: 1,
            px: 1.5,
            py: 0.75,
            bgcolor: 'background.paper',
            borderBottom: 1,
            borderColor: 'divider',
            boxShadow: theme.shadows[2],
          }}
        >
          {renderActions(true)}
        </Box>
      </Portal>
      {savedEdit ? (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          {hasUnsavedChanges
            ? t('careerPuzzle.unsavedEditsHint')
            : t('careerPuzzle.savedEditsHint')}
        </Typography>
      ) : null}
    </>
  );
}
