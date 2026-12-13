import React from 'react';
import { Box, Button, Tooltip, Typography, useMediaQuery, useTheme } from '@mui/material';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import { useTranslation } from 'react-i18next';
import {
  ROLE_EVAL_ACTION_BUTTON_SX,
  ROLE_EVAL_BUTTON_BORDER_SX,
} from '../common/RoleEvaluationActionButtons';

const VOTE_KEYS = ['confirm', 'unsure', 'reject'];

const normalizeStoredVote = (v) =>
  v === 'confirm' || v === 'unsure' || v === 'reject' ? v : null;

/**
 * Last section of the identity trait detail — "Passt das zu dir?"
 * Same outline, weight, and selected tint as the role ranking rating buttons.
 * Clicking the active choice clears the vote.
 */
export default function IdentityTraitVoteSection({
  value,
  onCommit,
  disabled = false,
}) {
  const { t } = useTranslation('dashboard');
  const theme = useTheme();
  const showUnsureIcon = useMediaQuery(theme.breakpoints.up('sm'));
  const stored = normalizeStoredVote(value);

  const labels = {
    confirm: t('careerIdentity.vote.actions.confirm'),
    unsure: t('careerIdentity.vote.actions.unsure'),
    reject: t('careerIdentity.vote.actions.reject'),
  };

  const tooltips = {
    confirm: t('careerIdentity.vote.tooltips.confirm'),
    unsure: t('careerIdentity.vote.tooltips.unsure'),
    reject: t('careerIdentity.vote.tooltips.reject'),
  };

  const selectedBg = {
    confirm: 'rgba(76, 175, 80, 0.18)',
    unsure: theme.palette.action.selected,
    reject: 'rgba(211, 47, 47, 0.14)',
  };

  const selectedHoverBg = {
    confirm: 'rgba(76, 175, 80, 0.28)',
    unsure: theme.palette.action.hover,
    reject: 'rgba(211, 47, 47, 0.22)',
  };

  const textColor = {
    confirm: 'success.main',
    unsure: theme.palette.mode === 'dark' ? theme.palette.text.primary : '#000000',
    reject: 'error.main',
  };

  const handle = (choice) => {
    onCommit(stored === choice ? null : choice);
  };

  const renderButton = (voteKey) => {
    const isSelected = stored === voteKey;
    const showIcon = voteKey === 'unsure' && showUnsureIcon;

    return (
      <Tooltip key={voteKey} title={tooltips[voteKey]} arrow>
        <span style={{ display: 'block', minWidth: 0, width: '100%', height: '100%' }}>
          <Button
            variant="outlined"
            color="inherit"
            size="small"
            disabled={disabled}
            onClick={() => handle(voteKey)}
            startIcon={
              showIcon ? (
                <HelpOutlineIcon sx={{ fontSize: '1rem !important' }} />
              ) : undefined
            }
            aria-label={tooltips[voteKey]}
            aria-pressed={isSelected}
            sx={{
              ...ROLE_EVAL_ACTION_BUTTON_SX,
              ...ROLE_EVAL_BUTTON_BORDER_SX,
              height: '100%',
              whiteSpace: 'normal !important',
              lineHeight: '1.2 !important',
              overflow: 'visible',
              textOverflow: 'clip',
              color: textColor[voteKey],
              bgcolor: isSelected ? selectedBg[voteKey] : 'transparent',
              '&:hover': {
                ...ROLE_EVAL_BUTTON_BORDER_SX['&:hover'],
                bgcolor: isSelected ? selectedHoverBg[voteKey] : 'rgba(0, 0, 0, 0.04)',
              },
              '&.Mui-disabled': {
                color: theme.palette.action.disabled,
                borderColor: theme.palette.action.disabled,
              },
              ...(showIcon
                ? {
                    '& .MuiButton-startIcon': {
                      color: textColor.unsure,
                      marginLeft: { sm: '-2px !important' },
                      marginRight: { sm: '4px !important' },
                    },
                  }
                : {}),
            }}
          >
            {labels[voteKey]}
          </Button>
        </span>
      </Tooltip>
    );
  };

  return (
    <Box>
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        {t('careerIdentity.vote.title')}
      </Typography>
      <Box
        role="group"
        aria-label={t('careerIdentity.vote.title')}
        sx={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          alignItems: 'stretch',
          gap: { xs: 0.5, sm: 1 },
          width: '100%',
        }}
      >
        {VOTE_KEYS.map(renderButton)}
      </Box>
    </Box>
  );
}
