import React from 'react';
import { Button, Tooltip } from '@mui/material';
import { useTranslation } from 'react-i18next';

function stopDrag(event) {
  event.stopPropagation();
}

/**
 * Shared size for Cool, More, and Add / Remove.
 * Each button keeps the width of its label, then shares leftover space.
 */
export const PATH_ACTION_BTN_SX = {
  flex: '1 1 auto',
  minWidth: 'max-content',
  maxWidth: '100%',
  px: '10px !important',
  py: '6px !important',
  fontSize: '0.8125rem',
  lineHeight: '1.2 !important',
  whiteSpace: 'nowrap',
  '& .MuiButton-startIcon': {
    marginLeft: '-2px !important',
    marginRight: '4px !important',
    flexShrink: 0,
    '& > *:nth-of-type(1)': {
      fontSize: '1rem',
    },
  },
};

/**
 * Cool toggle using the same button shape as the other path actions.
 * Selected uses the filled primary button; unselected uses the outline.
 */
export default function PuzzleCoolButton({
  selected = false,
  disabled = false,
  onClick,
  fullWidth = false,
}) {
  const { t } = useTranslation('dashboard');
  const label = t('simulation.evaluationFlow.actions.keep');
  const tooltip = selected
    ? t('careerPuzzle.coolSavedTooltip')
    : t('careerPuzzle.coolSaveTooltip');

  return (
    <Tooltip title={tooltip} arrow>
      <span
        style={{
          display: 'flex',
          flex: '1 1 auto',
          minWidth: fullWidth ? 0 : 'max-content',
          width: fullWidth ? '100%' : undefined,
        }}
      >
        <Button
          variant={selected ? 'contained' : 'outlined'}
          size="small"
          color="primary"
          disabled={disabled}
          aria-pressed={selected}
          aria-label={tooltip}
          onPointerDown={stopDrag}
          onMouseDown={stopDrag}
          onTouchStart={stopDrag}
          onClick={(event) => {
            stopDrag(event);
            onClick?.(event);
          }}
          sx={
            fullWidth
              ? { ...PATH_ACTION_BTN_SX, width: '100%', minWidth: 0, maxWidth: '100%' }
              : PATH_ACTION_BTN_SX
          }
        >
          {label}
        </Button>
      </span>
    </Tooltip>
  );
}
