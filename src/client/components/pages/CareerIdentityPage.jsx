import React from 'react';
import { Box, Container } from '@mui/material';
import { MOBILE_BOTTOM_NAV_HEIGHT } from '../layout/MobileBottomNav';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import PageHeader from '../common/PageHeader';
import ProfileCompletionRequiredScreen, {
  EmailVerificationRequiredScreen,
  ProfileCompletionGateLoading,
  useProfileCompletionGate,
} from '../common/ProfileCompletionRequiredScreen';
import CareerIdentity from '../careerIdentity/CareerIdentity';

const MOBILE_CANVAS_CLEARANCE = `calc(${MOBILE_BOTTOM_NAV_HEIGHT}px + env(safe-area-inset-bottom, 0px) + 16px)`;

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
        pt: { xs: '16px', sm: '24px' },
        pb: { xs: MOBILE_CANVAS_CLEARANCE, sm: '24px' },
      }}
    >
      <Box sx={{ maxWidth: 1120, mx: 'auto', width: '100%' }}>
        <PageHeader
          title={t('careerIdentity.pageTitle')}
          description={t('careerIdentity.pageSubtitle')}
          descriptionSx={{ color: 'var(--profile-text-muted)' }}
        />
        <CareerIdentity />
      </Box>
    </Box>
  );
}
