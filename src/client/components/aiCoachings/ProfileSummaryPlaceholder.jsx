import React from 'react';
import { Box } from '@mui/material';

/**
 * Reserved slot for a future profile summary, above the coaching card grid.
 * Intentionally empty — do not fill it with placeholder copy.
 * When real content is added, give this region its own bottom margin.
 */
export default function ProfileSummaryPlaceholder() {
  return <Box data-slot="profile-summary" aria-hidden="true" />;
}
