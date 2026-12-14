import React, { useEffect, useRef, useState } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Portal, useMediaQuery, useTheme } from '@mui/material';
import { useCtaNudgeAnimation } from '../../hooks/useCtaNudgeAnimation';

/** Phone toolbar height. MUI uses 56px below sm; Layout offsets the page by 64px. */
const MOBILE_APP_BAR_HEIGHT_PX = 56;

/** Matches Layout AppBar offset (`mt: '64px'`) for the scroll-in bar on other pages. */
const APP_BAR_HEIGHT_PX = 64;

/**
 * Extra top padding so profile content starts below the phone action bar.
 * Layout main already pads 16px and begins at 64px; the bar occupies 56–104px.
 */
export const PROFILE_MOBILE_ACTION_BAR_CLEARANCE = { xs: '32px', sm: 0 };

/**
 * Profile CTA row.
 * Phone with `pinnedOnMobile`: compact bar fixed under the yellow app bar, as on PuzzleJOB.
 * Phone otherwise: compact bar once the user scrolls past the originals.
 * Prefer `to` / `href` via React Router so in-app CTAs do not rely on full document reloads.
 */
const ProfilePageActionBar = ({ actions, sx, pinnedOnMobile = false }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const sentinelRef = useRef(null);
  const [showCompactBar, setShowCompactBar] = useState(false);
  const hasNudgeAction = actions?.some((action) => action.nudge);
  const { nudgeInteractionHandlers, nudgeSx } = useCtaNudgeAnimation({ enabled: hasNudgeAction });

  useEffect(() => {
    if (!isMobile || pinnedOnMobile) {
      setShowCompactBar((prev) => (prev ? false : prev));
      return undefined;
    }

    const sentinel = sentinelRef.current;
    if (!sentinel) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const next = !entry.isIntersecting;
        setShowCompactBar((prev) => (prev === next ? prev : next));
      },
      {
        root: null,
        threshold: 0,
        rootMargin: `-${APP_BAR_HEIGHT_PX}px 0px 0px 0px`,
      }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [isMobile, pinnedOnMobile]);

  const renderButton = (action, compact) => {
    const linkTo = action.to || action.href;
    return (
    <Button
      key={`${action.key}-${compact ? 'compact' : 'full'}`}
      variant={action.variant}
      color={action.color || 'primary'}
      size={compact ? 'small' : 'medium'}
      startIcon={action.startIcon}
      {...(linkTo ? { component: RouterLink, to: linkTo } : {})}
      onClick={action.onClick}
      disabled={action.disabled}
      aria-label={action.ariaLabel || action.label}
      {...(action.nudge ? nudgeInteractionHandlers : {})}
      sx={{
        fontWeight: 600,
        px: compact ? 1.25 : 3,
        py: compact ? 0.625 : 1.5,
        fontSize: compact ? '0.8125rem' : '1rem',
        lineHeight: compact ? 1.25 : undefined,
        width: compact ? undefined : { xs: '100%', sm: 'auto' },
        flex: compact ? '1 1 0' : undefined,
        minWidth: compact ? 0 : undefined,
        whiteSpace: compact ? 'nowrap' : undefined,
        overflow: compact ? 'hidden' : undefined,
        textOverflow: compact ? 'ellipsis' : undefined,
        '& .MuiButton-startIcon': compact ? { mr: 0.5, '& > *:nth-of-type(1)': { fontSize: 18 } } : undefined,
        ...(action.nudge ? nudgeSx : {}),
      }}
    >
      {compact ? action.shortLabel : action.label}
    </Button>
    );
  };

  if (!actions?.length) return null;

  const compactActions = actions
    .map((action, index) => ({ action, index }))
    .sort((a, b) => {
      const orderA = a.action.compactOrder ?? a.index;
      const orderB = b.action.compactOrder ?? b.index;
      if (orderA !== orderB) return orderA - orderB;
      return a.index - b.index;
    })
    .map(({ action }) => action);

  return (
    <>
      <Box
        ref={sentinelRef}
        sx={{
          display: pinnedOnMobile ? { xs: 'none', sm: 'flex' } : 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'center',
          alignItems: { xs: 'stretch', sm: 'center' },
          gap: 2,
          mb: 4,
          width: '100%',
          maxWidth: 1200,
          mx: 'auto',
          ...sx,
        }}
      >
        {actions.map((action) => renderButton(action, false))}
      </Box>

      {(pinnedOnMobile || isMobile) && (
        <Portal>
          <Box
            role="region"
            aria-label={actions.map((a) => a.label).join(', ')}
            aria-hidden={pinnedOnMobile ? undefined : !showCompactBar}
            sx={{
              position: 'fixed',
              top: pinnedOnMobile ? MOBILE_APP_BAR_HEIGHT_PX : APP_BAR_HEIGHT_PX,
              left: 0,
              right: 0,
              zIndex: theme.zIndex.appBar - (pinnedOnMobile ? 2 : 1),
              display: pinnedOnMobile ? { xs: 'flex', sm: 'none' } : 'flex',
              gap: 1,
              px: 1.5,
              py: 0.75,
              bgcolor: 'background.paper',
              borderBottom: 1,
              borderColor: 'divider',
              ...(pinnedOnMobile
                ? { boxShadow: theme.shadows[2] }
                : {
                    boxShadow: showCompactBar ? theme.shadows[2] : 'none',
                    transform: showCompactBar ? 'translateY(0)' : 'translateY(-110%)',
                    opacity: showCompactBar ? 1 : 0,
                    pointerEvents: showCompactBar ? 'auto' : 'none',
                    transition: theme.transitions.create(['transform', 'opacity', 'box-shadow'], {
                      duration: theme.transitions.duration.short,
                      easing: theme.transitions.easing.easeInOut,
                    }),
                  }),
            }}
          >
            {compactActions.map((action) => renderButton(action, true))}
          </Box>
        </Portal>
      )}
    </>
  );
};

export default ProfilePageActionBar;
