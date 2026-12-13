import React, { useEffect } from 'react';
import { Alert, Box, Button, CircularProgress, Container } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import PageHeader from '../common/PageHeader';
import ProfileCompletionRequiredScreen, {
  EmailVerificationRequiredScreen,
  ProfileCompletionGateLoading,
  useProfileCompletionGate,
} from '../common/ProfileCompletionRequiredScreen';
import CareerPuzzle from '../careerPuzzle/CareerPuzzle';
import { PATH_ACTION_BAR_CLEARANCE } from '../careerPuzzle/PathManager';
import {
  useCareerPuzzleQuery,
  useEnsurePuzzleDraftMutation,
} from '../../hooks/useCareerPuzzleQueries';
import { useLastSimulationQuery } from '../../hooks/useProfileQueries';
import { isIdentityExplorationUnlockedBySimulation } from '../../utils/identityExplorationSimulationUnlock';

/** On a phone the green/red title lives in the yellow app bar, and this page copy is hidden. */
const MOBILE_PAGE_HEADER_HIDDEN_SX = { display: { xs: 'none', sm: 'block' } };

/**
 * Draft Career Puzzle workspace — always builds a new (non-favorite) path.
 */
export default function CareerPuzzlePage() {
  const { t } = useTranslation('dashboard');
  const { user } = useAuth();
  const needsEmailVerification = !user?.isVerified && !user?.emailVerified;
  const profileGate = useProfileCompletionGate();
  const puzzleEnabled = !needsEmailVerification && profileGate.isReady;
  const lastSimQuery = useLastSimulationQuery({ enabled: puzzleEnabled });
  // A path needs a simulation whose Next and Outside-the-Box rankings are both done.
  const pathReady = lastSimQuery.isSuccess
    && isIdentityExplorationUnlockedBySimulation(lastSimQuery.data);
  const puzzleQuery = useCareerPuzzleQuery({
    enabled: puzzleEnabled && pathReady,
  });
  const ensureDraftMutation = useEnsurePuzzleDraftMutation();
  const activeNeedsDraft = Boolean(
    puzzleQuery.data?.activePath?.isFavorite
    || puzzleQuery.data?.activePath?.editSourcePathId
  );

  useEffect(() => {
    if (!puzzleEnabled) return undefined;
    if (!puzzleQuery.isSuccess || !activeNeedsDraft) return undefined;
    if (ensureDraftMutation.isLoading || ensureDraftMutation.isError) return undefined;
    ensureDraftMutation.mutate();
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when active favorite path changes
  }, [puzzleEnabled, puzzleQuery.isSuccess, activeNeedsDraft, puzzleQuery.data?.activePath?.pathId]);

  if (needsEmailVerification) {
    return (
      <Container maxWidth="lg" disableGutters>
        <EmailVerificationRequiredScreen
          pageTitle={t('careerPuzzle.pageTitle')}
          pageSubtitle={t('careerPuzzle.pageSubtitle')}
          titleSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          descriptionSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          gateTitle={t('careerPuzzle.emailVerificationGate.title')}
          gateDescription={t('careerPuzzle.emailVerificationGate.description')}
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
          pageTitle={t('careerPuzzle.pageTitle')}
          pageSubtitle={t('careerPuzzle.pageSubtitle')}
          titleSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          descriptionSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          gateTitle={t('careerPuzzle.profileGate.title')}
          gateDescription={({ current, min }) =>
            t('careerPuzzle.profileGate.description', { current, min })
          }
        />
      </Container>
    );
  }

  if (lastSimQuery.isError) {
    return (
      <Container maxWidth="lg" disableGutters>
        <PageHeader
          title={t('careerPuzzle.pageTitle')}
          description={t('careerPuzzle.pageSubtitle')}
          titleSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          descriptionSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
        />
        <Alert
          severity="error"
          sx={{ mb: 2, maxWidth: 680, mx: 'auto' }}
          action={
            <Button color="inherit" size="small" onClick={() => lastSimQuery.refetch()}>
              {t('savedLists.common.retry')}
            </Button>
          }
        >
          {lastSimQuery.error?.message || t('careerPuzzle.loadError')}
        </Alert>
      </Container>
    );
  }

  if (!lastSimQuery.isSuccess) {
    return (
      <Container maxWidth="lg" disableGutters>
        <ProfileCompletionGateLoading />
      </Container>
    );
  }

  if (!pathReady) {
    return (
      <Container maxWidth="lg" disableGutters>
        <ProfileCompletionRequiredScreen
          pageTitle={t('careerPuzzle.pageTitle')}
          pageSubtitle={t('careerPuzzle.pageSubtitle')}
          titleSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          descriptionSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
          gateTitle={t('careerPuzzle.simulationGate.title')}
          gateDescription={t('careerPuzzle.simulationGate.description')}
          ctaTo="/puzzle-job"
          ctaLabel={t('careerPuzzle.simulationGate.cta')}
        />
      </Container>
    );
  }

  const showSpinner =
    puzzleQuery.isLoading ||
    ensureDraftMutation.isLoading ||
    (puzzleQuery.isSuccess && activeNeedsDraft && !ensureDraftMutation.isError);

  const draftNodes = puzzleQuery.data?.activePath?.nodes;
  const hidePathActionBar = Array.isArray(draftNodes) && draftNodes.length === 0;

  return (
    <Container
      maxWidth="lg"
      disableGutters
      sx={{ pt: hidePathActionBar ? 0 : PATH_ACTION_BAR_CLEARANCE }}
    >
      <PageHeader
        title={t('careerPuzzle.pageTitle')}
        description={t('careerPuzzle.pageSubtitle')}
        titleSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
        descriptionSx={MOBILE_PAGE_HEADER_HIDDEN_SX}
      />
      {ensureDraftMutation.isError ? (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => {
                ensureDraftMutation.reset();
                ensureDraftMutation.mutate();
              }}
            >
              {t('savedLists.common.retry')}
            </Button>
          }
        >
          {ensureDraftMutation.error?.message || t('careerPuzzle.loadError')}
        </Alert>
      ) : null}
      {showSpinner ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
          <CircularProgress />
        </Box>
      ) : (
        <CareerPuzzle mode="draft" />
      )}
    </Container>
  );
}
