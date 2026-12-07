import React from 'react';
import { Box, Button, Portal, Typography, useTheme } from '@mui/material';
import UndoIcon from '@mui/icons-material/Undo';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import StarIcon from '@mui/icons-material/Star';
import SaveIcon from '@mui/icons-material/Save';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useTranslation } from 'react-i18next';

/** Matches Layout's permanent drawer, which starts at the sm breakpoint. */
const DRAWER_WIDTH_PX = 240;
/**
 * Toolbar height. MUI uses 56px below the sm breakpoint and 64px from there,
 * while Layout always offsets the page by 64px.
 */
const APP_BAR_HEIGHT = { xs: 56, sm: 64 };

/**
 * Extra top padding so page content starts below this bar.
 * Layout main already pads 16px (xs) and 24px (sm); the bar is 48px under the app bar.
 */
export const PATH_ACTION_BAR_CLEARANCE = { xs: 4, sm: 3 };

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

/**
 * Undo and save for the path, in the compact bar under the yellow app bar.
 * Same chrome as the profile page's mobile action bar.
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
}) {
  const { t } = useTranslation('dashboard');
  const theme = useTheme();
  const undoLabel = t('careerPuzzle.undo');
  const saveLabel = isFavorite ? t('careerPuzzle.unfavorite') : t('careerPuzzle.favorite');
  const saveChangesLabel = t('careerPuzzle.saveChanges');
  const saveCopyLabel = t('careerPuzzle.saveAsCopy');

  return (
    <>
      <Portal>
        <Box
          role="region"
          aria-label={[undoLabel, savedEdit ? saveChangesLabel : saveLabel].filter(Boolean).join(', ')}
          sx={{
            position: 'fixed',
            top: APP_BAR_HEIGHT,
            left: { xs: 0, sm: `${DRAWER_WIDTH_PX}px` },
            right: 0,
            zIndex: theme.zIndex.appBar - 1,
            display: 'flex',
            gap: 1,
            px: 1.5,
            py: 0.75,
            bgcolor: 'background.paper',
            borderBottom: 1,
            borderColor: 'divider',
            boxShadow: theme.shadows[2],
          }}
        >
          <Button
            size="small"
            variant="outlined"
            startIcon={<UndoIcon />}
            disabled={!canUndo || undoPending || savePending}
            onClick={onUndo}
            aria-label={undoLabel}
            sx={COMPACT_BUTTON_SX}
          >
            {undoLabel}
          </Button>
          {savedEdit ? (
            <>
              <Button
                size="small"
                variant="contained"
                startIcon={savePending ? null : <SaveIcon />}
                disabled={!hasUnsavedChanges || savePending}
                onClick={onSaveClick}
                aria-label={saveChangesLabel}
                sx={COMPACT_BUTTON_SX}
              >
                {saveChangesLabel}
              </Button>
              <Button
                size="small"
                variant="outlined"
                startIcon={<ContentCopyIcon />}
                disabled={!hasUnsavedChanges || savePending}
                onClick={onSaveCopyClick}
                aria-label={saveCopyLabel}
                sx={COMPACT_BUTTON_SX}
              >
                {saveCopyLabel}
              </Button>
            </>
          ) : null}
          {showSave && !savedEdit ? (
            <Button
              size="small"
              variant="outlined"
              startIcon={isFavorite ? <StarIcon /> : <StarBorderIcon />}
              disabled={!canSave || savePending}
              onClick={onSaveClick}
              aria-label={saveLabel}
              sx={COMPACT_BUTTON_SX}
            >
              {saveLabel}
            </Button>
          ) : null}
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
