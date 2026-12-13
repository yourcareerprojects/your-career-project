import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTranslation } from 'react-i18next';
import IdentityGraph from './IdentityGraph';

/**
 * Popup for the individual identity puzzle. The page shows a button instead of the graph.
 */
export default function IdentityPuzzleDialog({
  open,
  onClose,
  nodes = [],
  connections = [],
  selectedTraitId,
  changedTraitIds,
  onSelectTrait,
}) {
  const { t } = useTranslation('dashboard');
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullScreen={fullScreen}
      fullWidth
      maxWidth="md"
      scroll="paper"
      aria-labelledby="identity-puzzle-dialog-title"
      PaperProps={{
        sx: fullScreen ? undefined : { maxHeight: '90vh' },
      }}
    >
      <DialogTitle
        id="identity-puzzle-dialog-title"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          pr: 1,
        }}
      >
        <Typography component="span" variant="h6" fontWeight={700}>
          {t('careerIdentity.yourPuzzle.title')}
        </Typography>
        <IconButton
          onClick={onClose}
          aria-label={t('careerIdentity.yourPuzzle.close')}
          size="small"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        {open ? (
          <IdentityGraph
            nodes={nodes}
            connections={connections}
            selectedTraitId={selectedTraitId}
            changedTraitIds={changedTraitIds}
            onSelectTrait={onSelectTrait}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
