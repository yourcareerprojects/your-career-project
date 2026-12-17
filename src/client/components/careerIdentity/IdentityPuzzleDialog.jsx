import React from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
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
  onRateIdentity,
  canRateIdentity = false,
}) {
  const { t } = useTranslation('dashboard');

  return (
    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="md"
      scroll="paper"
      aria-labelledby="identity-puzzle-dialog-title"
      sx={{
        '& .MuiDialog-paper': {
          display: 'flex',
          flexDirection: 'column',
          width: { xs: 'calc(100% - 16px)', sm: 'calc(100% - 64px)' },
          maxWidth: { xs: 'calc(100% - 16px)', sm: 900 },
          height: { xs: '92dvh', sm: 'auto' },
          maxHeight: { xs: '92dvh', sm: 'calc(100% - 64px)' },
          m: { xs: 1, sm: 2 },
          overflow: 'hidden',
        },
      }}
    >
      <DialogTitle
        id="identity-puzzle-dialog-title"
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          flexShrink: 0,
          px: 2,
          pt: 2,
          pb: 1,
        }}
      >
        <Typography component="span" variant="h6" sx={{ fontWeight: 600, lineHeight: 1.3 }}>
          {t('careerIdentity.yourPuzzle.title')}
        </Typography>
        <IconButton
          onClick={onClose}
          aria-label={t('careerIdentity.yourPuzzle.close')}
          size="small"
          sx={{ mr: -0.5 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent
        sx={{
          flex: '1 1 auto',
          display: 'flex',
          flexDirection: 'column',
          minHeight: 0,
          overflowY: 'auto',
          width: '100%',
          boxSizing: 'border-box',
          // Same inset as the role-ranking sheet. The graph keeps its own size.
          '&&': { padding: '4px 16px 16px' },
        }}
      >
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
      <DialogActions
        sx={{
          flexShrink: 0,
          px: 2,
          py: 1.5,
          borderTop: 1,
          borderColor: 'divider',
        }}
      >
        <Button
          variant="contained"
          fullWidth
          disabled={!canRateIdentity}
          onClick={() => onRateIdentity?.()}
          title={
            canRateIdentity
              ? undefined
              : t('careerIdentity.progress.ctaRateIdentityDisabled')
          }
        >
          {t('careerIdentity.progress.ctaRateIdentity')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
