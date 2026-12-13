import React from 'react';
import {
  Alert,
  Box,
  Divider,
  Typography,
} from '@mui/material';
import { useTranslation } from 'react-i18next';
import IdentityEvidenceList from './IdentityEvidenceList';
import IdentityConfidenceScore from './IdentityConfidenceScore';
import IdentityTraitVoteSection from './IdentityTraitVoteSection';
import { getCategoryColor } from './identityVisuals';

const kindLabelSx = (color) => ({
  m: 0,
  mb: 0.25,
  color,
  fontSize: '0.75rem',
  fontWeight: 700,
  lineHeight: 1.3,
  letterSpacing: '0.01em',
});

const stickyHeaderSx = {
  position: 'sticky',
  top: 0,
  zIndex: 2,
  bgcolor: 'background.paper',
  pb: 1.5,
};

const stickyFooterSx = {
  position: 'sticky',
  bottom: 0,
  zIndex: 2,
  mt: 3,
  pt: 2,
  bgcolor: 'background.paper',
  borderTop: '1px solid',
  borderColor: 'divider',
  boxShadow: (theme) => `0 -24px 0 ${theme.palette.background.paper}`,
};

/**
 * Shared trait detail: category, description, confidence, evidence, and vote.
 * The category line and left accent follow the role ranking cards.
 * `sheet` is the evaluation step: the name and the rating stay pinned while the piece scrolls.
 * Used by IdentitySidebar and the trait evaluation wizard.
 */
export default function IdentityTraitDetailBody({
  trait,
  onVote,
  votePending = false,
  voteError = null,
  sheet = false,
}) {
  const { t } = useTranslation('dashboard');

  if (!trait) return null;

  const categoryLabel = trait.category
    ? t(`careerIdentity.categories.${trait.category}`, {
        defaultValue: String(trait.category).replace(/_/g, ' '),
      })
    : '';
  const categoryColor = getCategoryColor(trait.category);

  return (
    <Box
      sx={{
        borderLeft: `4px solid ${categoryColor}`,
        pl: 2,
      }}
    >
      <Box sx={sheet ? stickyHeaderSx : undefined}>
        {categoryLabel ? (
          <Typography component="p" sx={kindLabelSx(categoryColor)}>
            {categoryLabel}
          </Typography>
        ) : null}
        {sheet ? (
          <Typography
            variant="body1"
            component="h2"
            sx={{ fontWeight: 600, minWidth: 0, overflowWrap: 'anywhere' }}
          >
            {trait.name}
          </Typography>
        ) : null}
      </Box>

      {trait.description ? (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2, lineHeight: 1.6 }}>
          {trait.description}
        </Typography>
      ) : null}

      <Divider sx={{ my: 3 }} />
      <IdentityConfidenceScore trait={trait} />

      <Divider sx={{ my: 3 }} />
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        {t('careerIdentity.whyWeThinkThis')}
      </Typography>
      <IdentityEvidenceList evidence={trait.evidence || []} />

      <Box sx={sheet ? stickyFooterSx : { mt: 3 }}>
        {voteError ? (
          <Alert severity="warning" sx={{ mb: 2, borderRadius: 2 }}>
            {voteError}
          </Alert>
        ) : null}
        <IdentityTraitVoteSection
          value={trait.userVote}
          disabled={votePending || !onVote}
          onCommit={(vote) => onVote?.(trait.id, vote)}
        />
      </Box>
    </Box>
  );
}
