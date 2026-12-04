import React from 'react';
import { Box } from '@mui/material';

/** Solid green spine between planned steps. Profile pieces lock together without it. */
export default function PuzzleConnector() {
  return (
    <Box
      aria-hidden
      sx={{
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
        py: 0.75,
      }}
    >
      <Box
        sx={{
          width: 4,
          height: 28,
          borderRadius: 99,
          bgcolor: 'primary.main',
        }}
      />
    </Box>
  );
}
