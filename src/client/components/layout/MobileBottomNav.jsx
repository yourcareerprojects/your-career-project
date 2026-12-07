import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  BottomNavigation,
  BottomNavigationAction,
  GlobalStyles,
  Paper,
  Portal,
} from '@mui/material';
import {
  Person as PersonIcon,
  Extension as SimulationIcon,
  MoreHoriz as MoreIcon,
} from '@mui/icons-material';
import ExtensionOutlinedIcon from '@mui/icons-material/ExtensionOutlined';
import HubOutlinedIcon from '@mui/icons-material/HubOutlined';
import { useNavigationGuardContext } from '../../contexts/NavigationGuardContext';
import {
  useAppNavigation,
  isSimulationPath,
  isProfilePath,
  isPuzzleYouPath,
  isPuzzlePathPath,
  isMorePath,
} from '../../hooks/useAppNavigation';

export const MOBILE_BOTTOM_NAV_HEIGHT = 56;

/** Taller than the browser chrome, shorter than a phone keyboard. */
const KEYBOARD_OVERLAP_PX = 160;

const TEXT_ENTRY_FOCUS_SELECTOR = [
  'input:not([type="button"]):not([type="checkbox"]):not([type="radio"]):not([type="file"]):not([type="submit"]):not([type="reset"]):not([type="range"]):not([type="color"]):not([type="image"]):not([type="hidden"]):not(.MuiSelect-nativeInput):focus',
  'textarea:focus',
  '[contenteditable="true"]:focus',
].join(', ');

function isTextEntry(element) {
  if (!(element instanceof HTMLElement)) return false;
  if (element.isContentEditable) return true;
  const tag = element.tagName;
  if (tag === 'TEXTAREA') return true;
  if (tag !== 'INPUT') return false;
  if (element.classList.contains('MuiSelect-nativeInput')) return false;
  const type = (element.getAttribute('type') || 'text').toLowerCase();
  return ![
    'button',
    'checkbox',
    'radio',
    'file',
    'submit',
    'reset',
    'range',
    'color',
    'image',
    'hidden',
  ].includes(type);
}

function keyboardOverlapPx() {
  const viewport = window.visualViewport;
  if (!viewport) return 0;
  return Math.max(0, window.innerHeight - viewport.offsetTop - viewport.height);
}

const MobileBottomNav = () => {
  const { t } = useTranslation(['common', 'dashboard']);
  const location = useLocation();
  const { guardedNavigate } = useNavigationGuardContext();
  const { careerSimulationPath } = useAppNavigation();
  const navRef = useRef(null);

  useEffect(() => {
    let showTimer = 0;
    const nav = () => navRef.current;

    const hide = () => {
      window.clearTimeout(showTimer);
      nav()?.setAttribute('data-keyboard-hidden', 'true');
    };

    const considerShow = () => {
      window.clearTimeout(showTimer);
      showTimer = window.setTimeout(() => {
        if (!isTextEntry(document.activeElement) && keyboardOverlapPx() < KEYBOARD_OVERLAP_PX) {
          nav()?.removeAttribute('data-keyboard-hidden');
        }
      }, 80);
    };

    const onFocusIn = (event) => {
      if (isTextEntry(event.target)) hide();
      else considerShow();
    };

    const onViewport = () => {
      if (keyboardOverlapPx() >= KEYBOARD_OVERLAP_PX) hide();
      else considerShow();
    };

    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', considerShow);
    window.visualViewport?.addEventListener('resize', onViewport);
    window.visualViewport?.addEventListener('scroll', onViewport);
    return () => {
      window.clearTimeout(showTimer);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', considerShow);
      window.visualViewport?.removeEventListener('resize', onViewport);
      window.visualViewport?.removeEventListener('scroll', onViewport);
    };
  }, []);

  const navItems = [
    {
      key: 'profile',
      label: t('navigation.bottomNav.profile', { ns: 'common' }),
      icon: <PersonIcon />,
      path: '/profile',
      isActive: isProfilePath(location.pathname),
    },
    {
      key: 'simulation',
      label: t('navigation.bottomNav.simulation', { ns: 'common' }),
      icon: <SimulationIcon />,
      path: careerSimulationPath,
      isActive: isSimulationPath(location.pathname),
    },
    {
      key: 'identity',
      label: t('navigation.bottomNav.identity', { ns: 'common' }),
      icon: <HubOutlinedIcon />,
      path: '/puzzle-you',
      isActive: isPuzzleYouPath(location.pathname),
    },
    {
      key: 'careerPuzzle',
      label: t('navigation.bottomNav.careerPuzzle', { ns: 'common' }),
      icon: <ExtensionOutlinedIcon />,
      path: '/puzzle-path',
      isActive: isPuzzlePathPath(location.pathname),
    },
    {
      key: 'more',
      label: t('navigation.bottomNav.more', { ns: 'common' }),
      icon: <MoreIcon />,
      path: '/more',
      isActive: isMorePath(location.pathname),
    },
  ];

  const activeIndex = navItems.findIndex((item) => item.isActive);

  return (
    <>
      <GlobalStyles
        styles={{
          '@media (max-width: 599.95px)': {
            [`.mobile-bottom-nav[data-keyboard-hidden='true'], body:has(${TEXT_ENTRY_FOCUS_SELECTOR}) .mobile-bottom-nav`]: {
              display: 'none !important',
            },
          },
        }}
      />
      <Portal>
      <Paper
        ref={navRef}
        className="mobile-bottom-nav"
        component="nav"
        aria-label={t('navigation.bottomNav.label', { ns: 'common' })}
        elevation={8}
        sx={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: (theme) => theme.zIndex.appBar,
          display: { xs: 'block', sm: 'none' },
          borderTop: 1,
          borderColor: 'divider',
          pb: 'env(safe-area-inset-bottom, 0px)',
          '@media print': { display: 'none' },
        }}
      >
      <BottomNavigation
        showLabels
        value={activeIndex === -1 ? false : activeIndex}
        onChange={(_, newValue) => {
          const item = navItems[newValue];
          if (item) guardedNavigate(item.path);
        }}
        sx={{
          height: MOBILE_BOTTOM_NAV_HEIGHT,
          bgcolor: 'background.paper',
          '& .MuiBottomNavigationAction-root': {
            minWidth: 0,
            px: 0.5,
            '&.Mui-selected': {
              color: 'var(--color-primary)',
            },
          },
          '& .MuiBottomNavigationAction-label': {
            fontSize: '0.65rem',
            '&.Mui-selected': {
              fontSize: '0.65rem',
            },
          },
        }}
      >
        {navItems.map((item) => (
          <BottomNavigationAction
            key={item.key}
            label={item.label}
            icon={item.icon}
            aria-label={item.label}
          />
        ))}
      </BottomNavigation>
      </Paper>
      </Portal>
    </>
  );
};

export default MobileBottomNav;
