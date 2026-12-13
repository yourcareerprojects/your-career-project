import React, { useEffect, useState } from 'react';
import { Button, Tooltip } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useTranslation } from 'react-i18next';

/** Phones keep a tap hovered, so a hover tooltip stays open after Cool is pressed. */
const TOUCH_SCREEN_MEDIA = '(hover: none) and (pointer: coarse)';

function useTouchScreen() {
  const [touchScreen, setTouchScreen] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia(TOUCH_SCREEN_MEDIA).matches
  ));

  useEffect(() => {
    const media = window.matchMedia(TOUCH_SCREEN_MEDIA);
    const onChange = () => setTouchScreen(media.matches);
    onChange();
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return touchScreen;
}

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
  const touchScreen = useTouchScreen();
  const label = t('simulation.evaluationFlow.actions.keep');
  const tooltip = selected
    ? t('careerPuzzle.coolSavedTooltip')
    : t('careerPuzzle.coolSaveTooltip');

  return (
    <Tooltip
      title={tooltip}
      arrow
      disableFocusListener={touchScreen}
      disableHoverListener={touchScreen}
      disableTouchListener={touchScreen}
    >
      <span
        style={{
          display: 'flex',
          flex: '1 1 auto',
          minWidth: fullWidth ? 0 : 'min(100%, max-content)',
          maxWidth: '100%',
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
          startIcon={<FavoriteBorderIcon sx={{ fontSize: '1rem' }} />}
          onPointerDown={stopDrag}
          onMouseDown={stopDrag}
          onTouchStart={stopDrag}
          onClick={(event) => {
            stopDrag(event);
            if (touchScreen) event.currentTarget.blur();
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
