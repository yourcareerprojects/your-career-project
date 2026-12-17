import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Alert,
  Box,
  CircularProgress,
} from '@mui/material';
import AddOutlinedIcon from '@mui/icons-material/AddOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ExtensionOutlinedIcon from '@mui/icons-material/ExtensionOutlined';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigationGuardContext } from '../../contexts/NavigationGuardContext';
import { usePostRankingAreaUnlock } from '../../hooks/usePostRankingAreaUnlock';
import {
  useCareerIdentityQuery,
  useLatestExplorationQuery,
  useMarkExplorationSeenMutation,
  useVoteIdentityTraitMutation,
  optimisticallyConsumeExplorationProgress,
} from '../../hooks/useCareerIdentityQueries';
import { resolveExplorationNotification } from '../../utils/resolveExplorationNotification';
import {
  acknowledgeTraitHighlightsVisit,
  scheduleEndTraitHighlightsVisit,
  syncTraitChangeHighlights,
} from '../../utils/identityTraitChangeHighlights';
import useConfirmationDialog from '../../hooks/useConfirmationDialog';
import ConfirmationDialog from '../common/ConfirmationDialog';
import ProfilePageActionBar from '../profile/ProfilePageActionBar';
import IdentityPuzzleDialog from './IdentityPuzzleDialog';
import IdentitySidebar from './IdentitySidebar';
import IdentityExplorationProgressPopup from './IdentityExplorationProgressPopup';
import AiCoachingsSection from '../aiCoachings/AiCoachingsSection';
import IdentityExplorationDiscoverDialog from './IdentityExplorationDiscoverDialog';
import IdentityTraitEvaluationDialog from './IdentityTraitEvaluationDialog';
import { applyExplorationRankingToLastSimulation } from '../../utils/applyExplorationRankingToLastSimulation';
import { useWarmExplorationDiscoverRoles } from '../../hooks/useWarmExplorationDiscoverRoles';

/**
 * Whether committing `vote` for this trait node is predicted to drop it from the puzzle.
 * Supports the newer voteWouldRemove map and the legacy rejectWouldRemove flag.
 */
function predictsVoteWouldRemove(trait, vote) {
  if (!trait) return false;
  const map = trait.voteWouldRemove;
  if (map && typeof map === 'object') {
    if (vote == null) return Boolean(map.clear);
    return Boolean(map[vote]);
  }
  return vote === 'reject' && Boolean(trait.rejectWouldRemove);
}

/**
 * Career Identity Puzzle orchestrator.
 * Nodes = identity traits. Careers appear only as evidence.
 * Discovery CTA lives in the progress card when new roles are ready.
 */
export default function CareerIdentity() {
  const { t } = useTranslation('dashboard');
  const { user, isAuthenticated } = useAuth();
  const { guardedNavigate } = useNavigationGuardContext();
  const postRankingUnlock = usePostRankingAreaUnlock({ enabled: isAuthenticated });
  const simulationUnlocked = postRankingUnlock.unlocked;
  const showSimulationCta = postRankingUnlock.known && !simulationUnlocked;
  const [searchParams, setSearchParams] = useSearchParams();
  const identityQuery = useCareerIdentityQuery();
  const latestExplorationQuery = useLatestExplorationQuery();
  const voteMutation = useVoteIdentityTraitMutation();
  const markSeenMutation = useMarkExplorationSeenMutation();
  const { dialogState, openDialog, handleConfirm, handleCancel } = useConfirmationDialog();
  const [selectedTraitId, setSelectedTraitId] = useState(null);
  const [discoverOpen, setDiscoverOpen] = useState(false);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [traitEvalOpen, setTraitEvalOpen] = useState(false);
  const [puzzleOpen, setPuzzleOpen] = useState(false);
  const [newCoachingOpen, setNewCoachingOpen] = useState(false);
  const [requestedCoachingId, setRequestedCoachingId] = useState(null);
  const [changedTraitIds, setChangedTraitIds] = useState(() => new Set());
  const markSeenInFlightRef = useRef(new Set());
  const consumedSessionIdsRef = useRef(new Set());

  const identity = identityQuery.data;
  const userId = String(user?.id || user?._id || '').trim();
  const explorationNotification = useMemo(
    () => resolveExplorationNotification(identity, latestExplorationQuery.data),
    [identity, latestExplorationQuery.data]
  );
  useWarmExplorationDiscoverRoles(explorationNotification, latestExplorationQuery.data, {
    enabled: simulationUnlocked,
  });
  const selectedTrait = useMemo(() => {
    if (!selectedTraitId || !identity?.nodes) return null;
    return identity.nodes.find((n) => n.id === selectedTraitId) || null;
  }, [identity, selectedTraitId]);
  const canRateIdentity = (identity?.nodes || []).some((node) => node.userVote == null);

  const puzzlePageActions = useMemo(() => [
    {
      key: 'your-puzzle',
      label: t('careerIdentity.yourPuzzle.open'),
      shortLabel: t('careerIdentity.yourPuzzle.open'),
      variant: 'outlined',
      startIcon: <ExtensionOutlinedIcon />,
      onClick: () => setPuzzleOpen(true),
    },
    showSimulationCta
      ? {
          key: 'go-to-simulation',
          label: t('careerIdentity.progress.ctaCompleteSimulation'),
          shortLabel: t('careerIdentity.progress.ctaCompleteSimulation'),
          variant: 'contained',
          startIcon: <ArrowForwardIcon />,
          onClick: () => guardedNavigate('/puzzle-job'),
        }
      : {
          key: 'new-coaching',
          label: t('careerIdentity.aiCoachings.newCoaching'),
          shortLabel: t('careerIdentity.aiCoachings.newCoaching'),
          variant: 'contained',
          startIcon: <AddOutlinedIcon />,
          onClick: () => setNewCoachingOpen(true),
        },
  ], [t, showSimulationCta, guardedNavigate]);

  // Re-diff against the frozen pre-visit baseline whenever identity refreshes
  // (stale cache → post-profile-edit traits) so the glow appears without a reload.
  // Baseline is only written when leaving / reloading the page.
  useEffect(() => {
    const nodes = identity?.nodes;
    if (!userId || !Array.isArray(nodes) || nodes.length === 0) return;
    const ids = syncTraitChangeHighlights(userId, nodes);
    setChangedTraitIds((prev) => {
      if (prev.size === ids.length && ids.every((id) => prev.has(id))) return prev;
      return new Set(ids);
    });
  }, [userId, identity?.nodes]);

  useEffect(() => {
    if (!userId) return undefined;
    const onPageHide = () => {
      acknowledgeTraitHighlightsVisit(userId);
    };
    window.addEventListener('pagehide', onPageHide);
    return () => {
      window.removeEventListener('pagehide', onPageHide);
      scheduleEndTraitHighlightsVisit(userId);
    };
  }, [userId]);

  // Close the detail sidebar when a vote drops the trait below the puzzle threshold.
  useEffect(() => {
    if (selectedTraitId && identity?.nodes && !selectedTrait) {
      setSelectedTraitId(null);
    }
  }, [identity, selectedTrait, selectedTraitId]);

  // Open trait-rating, the new-coaching picker, or a coaching via query params.
  useEffect(() => {
    const rateTraits = searchParams.get('rateTraits') === '1';
    const newCoaching = searchParams.get('newCoaching') === '1';
    const coachingParam = String(searchParams.get('coaching') || '').trim();
    if (!rateTraits && !newCoaching && !coachingParam) return;
    if (rateTraits) {
      setPuzzleOpen(true);
      setTraitEvalOpen(true);
    }
    if (newCoaching) setNewCoachingOpen(true);
    if (coachingParam) setRequestedCoachingId(coachingParam);
    const next = new URLSearchParams(searchParams);
    next.delete('rateTraits');
    next.delete('newCoaching');
    next.delete('coaching');
    setSearchParams(next, { replace: true });
  }, [searchParams, setSearchParams]);

  const handleRateIdentity = useCallback(() => {
    // Puzzle stays open under the rating sheet, and remains after rating closes.
    setPuzzleOpen(true);
    setTraitEvalOpen(true);
  }, []);

  const handleRequestedCoachingHandled = useCallback(() => {
    setRequestedCoachingId(null);
  }, []);

  const markSeenOnce = useCallback(
    (sessionId) => {
      if (!sessionId || markSeenInFlightRef.current.has(sessionId)) return;
      if (consumedSessionIdsRef.current.has(sessionId)) return;
      consumedSessionIdsRef.current.add(sessionId);
      markSeenInFlightRef.current.add(sessionId);
      markSeenMutation.mutate(sessionId, {
        onSettled: () => {
          markSeenInFlightRef.current.delete(sessionId);
        },
      });
    },
    [markSeenMutation]
  );

  const handleDiscover = useCallback((sessionId) => {
    if (!sessionId) return;
    setActiveSessionId(sessionId);
    setDiscoverOpen(true);
    // Do not mark-seen / reset baseline until ranking is finished (Done).
  }, []);

  const handleExplorationRanked = useCallback(async ({ sessionId, roles, rankedRows }) => {
    // The dialog already resets the card. Mark the delivery seen now so a
    // refetch during the overview save cannot bring Discover back.
    optimisticallyConsumeExplorationProgress(sessionId);
    markSeenOnce(sessionId);

    try {
      const outcome = await applyExplorationRankingToLastSimulation({
        sessionId,
        roles,
        rankedRows,
      });
      if (!outcome.ok) {
        if (outcome.reason === 'no-roles') {
          console.warn(
            'Exploration ranking finished, but no evaluated roles were available to merge into simulation results.'
          );
        } else if (outcome.reason === 'no-evaluation-flow') {
          console.warn(
            'Exploration ranking finished, but no simulation evaluationFlow was available to merge into.'
          );
        }
        return outcome;
      }
      return outcome;
    } catch (err) {
      console.warn('Failed to merge exploration roles into simulation ranking:', err);
      return { ok: false, reason: 'error' };
    }
  }, [markSeenOnce]);

  const notifyTraitRemoved = useCallback(
    (traitName) => {
      openDialog({
        title: t('careerIdentity.vote.dropNoticeTitle'),
        message: t('careerIdentity.vote.dropNoticeMessage', {
          name: traitName || t('careerIdentity.menuLabel'),
        }),
        confirmText: t('careerIdentity.vote.dropNoticeAction'),
        cancelText: t('careerIdentity.vote.dropNoticeAction'),
        severity: 'info',
        hideCancel: true,
        onConfirm: () => {},
      });
    },
    [openDialog, t]
  );

  const commitVote = async (traitId, vote, { alreadyWarned = false, traitName = null } = {}) => {
    const identityAfter = await voteMutation.mutateAsync({ traitId, vote });
    const stillVisible = (identityAfter?.nodes || []).some((node) => node.id === traitId);
    if (!stillVisible && !alreadyWarned) {
      notifyTraitRemoved(traitName);
    }
    return identityAfter;
  };

  const handleVote = (traitId, vote) => {
    const trait =
      identity?.nodes?.find((node) => node.id === traitId) ||
      (selectedTrait?.id === traitId ? selectedTrait : null);
    const traitName = trait?.name || t('careerIdentity.menuLabel');

    if (predictsVoteWouldRemove(trait, vote)) {
      openDialog({
        title: t('careerIdentity.vote.dropConfirmTitle'),
        message: t('careerIdentity.vote.dropConfirmMessage', {
          name: traitName,
        }),
        confirmText: t('careerIdentity.vote.dropConfirmAction'),
        cancelText: t('profilePage.actions.cancel', { ns: 'onboarding' }),
        severity: 'warning',
        onConfirm: () => commitVote(traitId, vote, { alreadyWarned: true, traitName }),
      });
      return;
    }

    commitVote(traitId, vote, { traitName });
  };

  if (identityQuery.isLoading && !identity) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Keep a previously loaded puzzle visible when a background refetch fails
  // (common during concurrent identity refreshes).
  if (identityQuery.isError && !identity) {
    return (
      <Alert severity="error" sx={{ borderRadius: 2 }}>
        {identityQuery.error?.message || t('careerIdentity.loadError')}
      </Alert>
    );
  }

  return (
    <Box>
      {identityQuery.isError ? (
        <Alert severity="warning" sx={{ borderRadius: 2, mb: 2 }}>
          {identityQuery.error?.message || t('careerIdentity.loadError')}
        </Alert>
      ) : null}

      <ProfilePageActionBar actions={puzzlePageActions} pinnedOnMobile />

      <AiCoachingsSection
        requestedCoachingId={requestedCoachingId}
        onRequestedCoachingHandled={handleRequestedCoachingHandled}
        pickerOpen={newCoachingOpen}
        onPickerClose={() => setNewCoachingOpen(false)}
      />

      <IdentityExplorationProgressPopup
        progress={identity?.explorationProgress || null}
        explorationNotification={explorationNotification}
        onDiscover={handleDiscover}
        onRateIdentity={handleRateIdentity}
        canRateIdentity={canRateIdentity}
      />

      <IdentityPuzzleDialog
        open={puzzleOpen}
        onClose={() => {
          setPuzzleOpen(false);
          setSelectedTraitId(null);
        }}
        nodes={identity?.nodes || []}
        connections={identity?.connections || []}
        selectedTraitId={selectedTraitId}
        changedTraitIds={changedTraitIds}
        onSelectTrait={(node) => setSelectedTraitId(node.id)}
        onRateIdentity={handleRateIdentity}
        canRateIdentity={canRateIdentity}
      />

      <IdentitySidebar
        open={puzzleOpen && Boolean(selectedTrait) && !traitEvalOpen}
        trait={selectedTrait}
        onClose={() => setSelectedTraitId(null)}
        votePending={voteMutation.isLoading || dialogState.loading}
        voteError={
          voteMutation.isError
            ? voteMutation.error?.message || t('careerIdentity.vote.saveError')
            : null
        }
        onVote={handleVote}
      />

      <IdentityExplorationDiscoverDialog
        open={discoverOpen}
        sessionId={activeSessionId}
        onComplete={handleExplorationRanked}
        onClose={() => {
          setDiscoverOpen(false);
          setActiveSessionId(null);
        }}
      />

      <IdentityTraitEvaluationDialog
        open={traitEvalOpen}
        nodes={identity?.nodes || []}
        onClose={() => setTraitEvalOpen(false)}
        votePending={voteMutation.isLoading || dialogState.loading}
        voteError={
          voteMutation.isError
            ? voteMutation.error?.message || t('careerIdentity.vote.saveError')
            : null
        }
        onVote={handleVote}
      />

      <ConfirmationDialog
        open={dialogState.open}
        onClose={handleCancel}
        onConfirm={handleConfirm}
        title={dialogState.title}
        message={dialogState.message}
        confirmText={dialogState.confirmText}
        cancelText={dialogState.cancelText}
        severity={dialogState.severity}
        hideCancel={dialogState.hideCancel}
        loading={dialogState.loading || voteMutation.isLoading}
      />
    </Box>
  );
}
