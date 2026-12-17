import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Alert,
} from '@mui/material';
import ProfileCreationProgress from '../profile/ProfileCreationProgress';

/**
 * Full-screen step panel styled like the profile creation review dialog.
 */
export default function SimulationWizardDialog({
  open,
  currentStep,
  totalSteps,
  title,
  children,
  error = '',
  onDismissError,
  actions = null,
}) {
  return (
    <Dialog
      open={open}
      keepMounted={false}
      onClose={(event, reason) => {
        if (reason === 'backdropClick' || reason === 'escapeKeyDown') {
          return;
        }
      }}
      maxWidth="md"
      fullWidth
      scroll="paper"
      sx={{
        '& .MuiDialog-paper': {
          display: 'flex',
          flexDirection: 'column',
          maxHeight: { xs: '92dvh', sm: 'calc(100% - 64px)' },
          m: { xs: 1, sm: 2 },
          // Only the content area scrolls. If the sheet scrolls too, a strip
          // of the role intro stays pinned between the title and the sheet.
          overflow: 'hidden',
        },
      }}
    >
      <DialogTitle sx={{ pb: 1, flexShrink: 0 }}>
        <ProfileCreationProgress
          currentStep={currentStep}
          totalSteps={totalSteps}
          sx={{ mb: 1.5 }}
        />
        {title}
      </DialogTitle>
      <DialogContent
        data-role-vote-scrollport=""
        sx={{
          flex: '1 1 auto',
          minHeight: 0,
          overflowY: 'auto',
          overflowAnchor: 'none',
          WebkitOverflowScrolling: 'touch',
          overscrollBehavior: 'contain',
          // No padding on the scrollport edges. Leftover padding stays on
          // screen while the role title and rating buttons stick, so a strip
          // of the intro (or the page) shows through that seam.
          pt: 0,
          pb: 0,
        }}
      >
        {error ? (
          <Alert severity="error" sx={{ mb: 2 }} onClose={onDismissError}>
            {error}
          </Alert>
        ) : null}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1, pt: 0.5 }}>
          {children}
        </Box>
      </DialogContent>
      {actions ? (
        <DialogActions sx={{ flexShrink: 0 }}>
          {actions}
        </DialogActions>
      ) : null}
    </Dialog>
  );
}
