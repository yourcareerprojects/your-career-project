import React from 'react';
import { Box, Typography } from '@mui/material';

const titleSx = {
  m: 0,
  color: 'var(--profile-text)',
  fontSize: '22px',
  fontWeight: 700,
  lineHeight: 1.3,
  overflowWrap: 'break-word',
  '@media (max-width: 599px)': {
    fontSize: '19px',
  },
};

/**
 * One profile category: accent, short title, and answers.
 * Compact tiles keep the title and action on one row for coachings that have no answers yet.
 */
export default function ProfileCard({
  title,
  titleComponent = 'h3',
  icon: Icon,
  accent,
  items = [],
  actions = null,
  compact = false,
}) {
  return (
    <Box
      component="article"
      sx={{
        '--card-accent': accent,
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: compact ? 'row' : 'column',
        alignItems: compact ? 'center' : 'stretch',
        gap: compact ? '12px' : '20px',
        p: compact ? '14px 16px' : '24px',
        borderRadius: compact ? '16px' : '20px',
        borderStyle: 'solid',
        borderWidth: '1px',
        borderTopWidth: compact ? '3px' : '4px',
        borderColor: 'var(--color-border-default)',
        borderTopColor: 'var(--card-accent)',
        backgroundColor: 'var(--color-surface)',
        boxShadow: 'var(--profile-card-shadow)',
        color: 'var(--profile-text)',
        transition: 'transform 150ms ease, box-shadow 150ms ease',
        '@media (min-width: 1024px)': {
          p: compact ? '14px 16px' : '32px',
        },
        '@media (hover: hover) and (min-width: 1024px)': {
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: 'var(--profile-card-shadow-hover)',
          },
        },
        '@media (prefers-reduced-motion: reduce)': {
          transition: 'none',
          '&:hover': {
            transform: 'none',
          },
        },
      }}
    >
      <Typography
        component={titleComponent}
        sx={{
          ...titleSx,
          ...(compact
            ? {
              flex: '1 1 auto',
              minWidth: 0,
              fontSize: '16px',
              '@media (max-width: 599px)': {
                fontSize: '16px',
              },
            }
            : null),
        }}
      >
        {Icon ? (
          <Icon
            sx={{
              mr: 1,
              verticalAlign: 'middle',
              color: compact ? 'var(--card-accent)' : 'inherit',
            }}
            aria-hidden
          />
        ) : null}
        {title}
      </Typography>

      {items.length > 0 ? (
        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            m: 0,
            p: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          {items.map((item, index) => (
            <Typography
              key={`${index}-${item}`}
              component="li"
              sx={{
                position: 'relative',
                m: 0,
                pl: '18px',
                color: 'var(--profile-text)',
                fontWeight: 400,
                fontSize: '17px',
                lineHeight: 1.55,
                overflowWrap: 'break-word',
                '@media (max-width: 599px)': {
                  fontSize: '15px',
                },
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  left: 0,
                  top: '0.55em',
                  width: 6,
                  height: 6,
                  borderRadius: '50%',
                  backgroundColor: 'var(--card-accent)',
                },
              }}
            >
              {item}
            </Typography>
          ))}
        </Box>
      ) : null}

      {actions ? (
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '4px 8px',
            mt: compact ? 0 : 'auto',
            flexShrink: 0,
          }}
        >
          {actions}
        </Box>
      ) : null}
    </Box>
  );
}
