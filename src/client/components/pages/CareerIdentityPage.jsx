import React from 'react';
import { Box, Container } from '@mui/material';
import { MOBILE_BOTTOM_NAV_HEIGHT } from '../layout/MobileBottomNav';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import PageHeader from '../common/PageHeader';
import { PROFILE_MOBILE_ACTION_BAR_CLEARANCE } from '../profile/ProfilePageActionBar';
import ProfileCompletionRequiredScreen, {
  EmailVerificationRequiredScreen,
  ProfileCompletionGateLoading,
  useProfileCompletionGate,
} from '../common/ProfileCompletionRequiredScreen';
import CareerIdentity from '../careerIdentity/CareerIdentity';

const MOBILE_CANVAS_CLEARANCE = `calc(${MOBILE_BOTTOM_NAV_HEIGHT}px + env(safe-area-inset-bottom, 0px) + 16px)`;

/** On a phone the green/red title lives in the yellow app bar, and this page copy is hidden. */
const MOBILE_PAGE_HEADER_HIDDEN_SX = { display: { xs: 'none', sm: 'block' } };

/**
 * Page shell for the Career Identity Puzzle — who am I becoming?
 */
export default function CareerIdentityPage() {
  const { t } = useTranslation('dashboard');
  const { user } = useAuth();
  const needsEmailVerification = !user?.isVerified && !user?.emailVerified;
  const profileGate = useProfileCompletionGate();

  if (needsEmailVerification) {
    return (
      <Container maxWidth="lg" disableGutters>
        <EmailVerificationRequiredScreen
          pageTitle={t('careerIdentity.pageTitle')}
          pageSubtitle={t('careerIdentity.pageSubtitle')}
          titleSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          descriptionSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          gateTitle={t('careerIdentity.emailVerificationGate.title')}
          gateDescription={t('careerIdentity.emailVerificationGate.description')}
        />
      </Container>
    );
  }

  if (profileGate.isLoading) {
    return (
      <Container maxWidth="lg" disableGutters>
        <ProfileCompletionGateLoading />
      </Container>
    );
  }

  if (profileGate.belowMin) {
    return (
      <Container maxWidth="lg" disableGutters>
        <ProfileCompletionRequiredScreen
          pageTitle={t('careerIdentity.pageTitle')}
          pageSubtitle={t('careerIdentity.pageSubtitle')}
          titleSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          descriptionSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          gateTitle={t('careerIdentity.profileGate.title')}
          gateDescription={({ current, min }) =>
            t('careerIdentity.profileGate.description', { current, min })
          }
        />
      </Container>
    );
  }

  return (
    <Box
      sx={{
        color: 'var(--profile-text)',
        mx: { xs: -2, sm: -3 },
        mt: { xs: -2, sm: -3 },
        mb: {
          xs: `calc(-1 * (${MOBILE_BOTTOM_NAV_HEIGHT}px + env(safe-area-inset-bottom, 0px) + 16px))`,
          sm: -3,
        },
        px: { xs: '16px', sm: '24px' },
        // Phone: layout padding is cancelled by mt, then restored, plus room for the pinned button bar (56–104px).
        pt: {
          xs: `calc(16px + ${PROFILE_MOBILE_ACTION_BAR_CLEARANCE.xs})`,
          sm: '24px',
        },
        pb: { xs: MOBILE_CANVAS_CLEARANCE, sm: '24px' },
      }}
    >
      <Box sx={{ maxWidth: 1120, mx: 'auto', width: '100%' }}>
        <PageHeader
          title={t('careerIdentity.pageTitle')}
          description={t('careerIdentity.pageSubtitle')}
          titleSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          descriptionSx={{
            ...MOBILE_PAGE_HEADER_HIDDEN_SX,
            color: 'var(--profile-text-muted)',
          }}
        />
        <CareerIdentity />
      </Box>
    </Box>
  );
}
