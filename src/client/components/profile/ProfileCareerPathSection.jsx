import React, { useEffect, useMemo, useState } from 'react';
import { Alert, Box, Button, CircularProgress, Paper, Snackbar, Typography } from '@mui/material';
import AccountTreeIcon from '@mui/icons-material/AccountTree';
import AddIcon from '@mui/icons-material/Add';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PuzzleCanvas from '../careerPuzzle/PuzzleCanvas';
import PuzzlePieceEditDialog from '../careerPuzzle/PuzzlePieceEditDialog';
import PuzzlePieceDetailDialog, {
  pieceFallbackFromPathNode,
} from '../careerPuzzle/PuzzlePieceDetailDialog';
import { PROFILE_SIDE_GUTTER } from '../careerPuzzle/puzzlePieceShape';
import { fieldContextForNodes, nodesBeforeStep } from '../../../constants/apprenticeshipFields';
import {
  useAppendLockedPuzzleNodeMutation,
  useCareerPuzzleQuery,
  useDeleteLockedPuzzleNodeMutation,
  useEnsurePuzzleDraftMutation,
  useUpdatePuzzlePathNodeMutation,
} from '../../hooks/useCareerPuzzleQueries';
import useConfirmationDialog from '../../hooks/useConfirmationDialog';
import ConfirmationDialog from '../common/ConfirmationDialog';
import { profileSectionScrollMarginSx } from '../../utils/profileSectionScroll';

function findDraftPath(puzzle) {
  const paths = Array.isArray(puzzle?.paths) ? puzzle.paths : [];
  return paths.find((path) => !path.isFavorite && !path.editSourcePathId) || null;
}

/**
 * The locked profile path, shared with PuzzlePATH.
 * @param {{ canEdit?: boolean }} props
 */
export default function ProfileCareerPathSection({ canEdit = false }) {
  const { t } = useTranslation(['onboarding', 'dashboard']);
  const puzzleQuery = useCareerPuzzleQuery();
  const ensureDraftMutation = useEnsurePuzzleDraftMutation();
  const appendLockedMutation = useAppendLockedPuzzleNodeMutation();
  const updateNodeMutation = useUpdatePuzzlePathNodeMutation();
  const deleteLockedMutation = useDeleteLockedPuzzleNodeMutation();
  const { dialogState, openDialog, handleConfirm, handleCancel } = useConfirmationDialog();
  const [editingNode, setEditingNode] = useState(null);
  const [creating, setCreating] = useState(false);
  const [detailNode, setDetailNode] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  const puzzle = puzzleQuery.data;
  const draft = findDraftPath(puzzle);
  const workingPath = draft || puzzle?.activePath || null;
  const pathId = workingPath?.pathId || null;
  const nodes = workingPath?.nodes || [];
  const lockedNodes = useMemo(() => nodes.filter((node) => node.locked), [nodes]);

  useEffect(() => {
    if (!canEdit || !puzzleQuery.isSuccess || draft) return undefined;
    if (ensureDraftMutation.isLoading || ensureDraftMutation.isError) return undefined;
    ensureDraftMutation.mutate();
    return undefined;
  }, [
    canEdit,
    puzzleQuery.isSuccess,
    draft,
    ensureDraftMutation.isLoading,
    ensureDraftMutation.isError,
    ensureDraftMutation.mutate,
  ]);

  const editingNodeLive = useMemo(() => {
    if (!editingNode?.instanceId) return null;
    return nodes.find((node) => node.instanceId === editingNode.instanceId) || editingNode;
  }, [editingNode, nodes]);

  const lockedStepCount = workingPath?.lockedStepCount ?? lockedNodes.length;
  const maxLockedSteps = workingPath?.maxLockedSteps || 10;
  const canAdd = canEdit
    && !workingPath?.atLockedStepLimit
    && lockedStepCount < maxLockedSteps;
  const canDeleteLockedStep = Boolean(workingPath?.canDeleteLockedStep)
    || lockedStepCount > (workingPath?.minLockedSteps || 2);
  const editingIsManual = editingNodeLive?.pieceKey === 'profile.custom';
  const canDeleteEditingNode = Boolean(editingNodeLive?.locked)
    && (canDeleteLockedStep || editingIsManual);
  const saving = updateNodeMutation.isLoading || appendLockedMutation.isLoading;

  const profileFieldContext = useMemo(() => {
    if (!creating && !editingNodeLive) return null;
    const preceding = creating
      ? nodes
      : nodesBeforeStep(nodes, { instanceId: editingNodeLive.instanceId });
    return fieldContextForNodes(preceding);
  }, [creating, editingNodeLive, nodes]);

  const excludedItemKeys = useMemo(() => {
    const editingId = creating ? '' : editingNodeLive?.instanceId || '';
    return nodes
      .filter((node) => node.instanceId !== editingId)
      .map((node) => (
        node.entityType && node.entityId ? `${node.entityType}:${node.entityId}` : ''
      ))
      .filter(Boolean);
  }, [nodes, creating, editingNodeLive?.instanceId]);

  const showMessage = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleSave = async (payload) => {
    if (!pathId || saving) return;
    try {
      if (creating) {
        await appendLockedMutation.mutateAsync({
          pathId,
          category: payload.category,
          title: payload.title,
          shortDescription: payload.shortDescription,
          endDate: payload.endDate,
          endpoint: payload.endpoint,
          credential: payload.credential,
        });
        setCreating(false);
        showMessage(t('careerPuzzle.messages.pieceCreated', { ns: 'dashboard' }), 'success');
        return;
      }
      if (!editingNodeLive?.instanceId) return;
      await updateNodeMutation.mutateAsync({
        pathId,
        instanceId: editingNodeLive.instanceId,
        category: payload.category,
        title: payload.title,
        shortDescription: payload.shortDescription,
        endDate: payload.endDate,
        endpoint: payload.endpoint,
        credential: payload.credential,
      });
      setEditingNode(null);
      showMessage(t('careerPuzzle.messages.pieceUpdated', { ns: 'dashboard' }), 'success');
    } catch (err) {
      showMessage(
        err?.message === 'This item is already on this path'
          ? t('careerPuzzle.messages.pieceAlreadyOnPath', { ns: 'dashboard' })
          : err?.message || t(
            creating
              ? 'careerPuzzle.messages.pieceCreateFailed'
              : 'careerPuzzle.messages.pieceUpdateFailed',
            { ns: 'dashboard' }
          ),
        'error'
      );
    }
  };

  const handleDelete = async () => {
    if (!pathId || !editingNodeLive?.instanceId || !canDeleteEditingNode) return;
    try {
      await deleteLockedMutation.mutateAsync({
        pathId,
        instanceId: editingNodeLive.instanceId,
      });
      setEditingNode(null);
      showMessage(t('careerPuzzle.messages.pieceDeleted', { ns: 'dashboard' }), 'success');
    } catch (err) {
      showMessage(
        err?.message || t('careerPuzzle.messages.pieceDeleteFailed', { ns: 'dashboard' }),
        'error'
      );
      throw err;
    }
  };

  const waitingForDraft = canEdit
    && puzzleQuery.isSuccess
    && !draft
    && !ensureDraftMutation.isError;
  const loading = puzzleQuery.isLoading || waitingForDraft;

  return (
    <Paper sx={{ p: { xs: 2, sm: 3 }, mb: 4, ...profileSectionScrollMarginSx }} elevation={1}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
        <AccountTreeIcon color="primary" sx={{ mr: 1 }} />
        <Typography variant="h6" sx={{ fontWeight: 600 }}>
          {t('profilePage.sections.careerPath')}
        </Typography>
      </Box>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
        {t('profilePage.careerPath.description')}
      </Typography>

      {puzzleQuery.isError ? (
        <Alert severity="error" sx={{ mb: 2 }}>
          {puzzleQuery.error?.message || t('careerPuzzle.loadError', { ns: 'dashboard' })}
        </Alert>
      ) : null}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress size={28} />
        </Box>
      ) : (
        <>
          {canAdd ? (
            <Box
              sx={{
                width: '100%',
                maxWidth: 440,
                mx: 'auto',
                mb: 1.5,
                px: `${PROFILE_SIDE_GUTTER}px`,
                boxSizing: 'border-box',
              }}
            >
              <Button
                fullWidth
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={() => {
                  setEditingNode(null);
                  setCreating(true);
                }}
                disabled={saving || deleteLockedMutation.isLoading}
              >
                {t('careerPuzzle.addProfileStep', { ns: 'dashboard' })}
              </Button>
            </Box>
          ) : null}
          <PuzzleCanvas
            nodes={lockedNodes}
            showTipSlot={false}
            onPieceEditClick={
              canEdit
                ? (node) => {
                  setCreating(false);
                  setEditingNode(node);
                }
                : undefined
            }
            onPieceMoreClick={(node) => setDetailNode(node)}
          />
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
            <Button component={RouterLink} to="/puzzle-path" variant="text" size="small">
              {t('profilePage.careerPath.openPuzzle')}
            </Button>
          </Box>
        </>
      )}

      <PuzzlePieceEditDialog
        open={Boolean(editingNodeLive) || creating}
        node={creating ? null : editingNodeLive}
        mode={creating ? 'create' : 'edit'}
        saving={saving}
        deleting={deleteLockedMutation.isLoading}
        canDelete={!creating && canDeleteEditingNode}
        excludedItemKeys={excludedItemKeys}
        fieldContext={profileFieldContext}
        onClose={() => {
          if (saving || deleteLockedMutation.isLoading) return;
          setEditingNode(null);
          setCreating(false);
        }}
        onSave={handleSave}
        onDelete={() => {
          openDialog({
            title: t('careerPuzzle.editDialog.deleteDialog.title', { ns: 'dashboard' }),
            message: t('careerPuzzle.editDialog.deleteDialog.message', { ns: 'dashboard' }),
            confirmText: t('careerPuzzle.editDialog.deleteDialog.confirm', { ns: 'dashboard' }),
            cancelText: t('profilePage.actions.cancel'),
            severity: 'error',
            onConfirm: handleDelete,
          });
        }}
      />

      <PuzzlePieceDetailDialog
        pieceId={
          detailNode?.piece?.id
          || (detailNode?.pieceId != null ? String(detailNode.pieceId) : null)
        }
        pieceFallback={pieceFallbackFromPathNode(detailNode)}
        catalogEndpoint={
          detailNode
            ? { entityType: detailNode.entityType, entityId: detailNode.entityId }
            : null
        }
        open={Boolean(detailNode)}
        onClose={() => setDetailNode(null)}
        showAdd={false}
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
        loading={dialogState.loading || deleteLockedMutation.isLoading}
      />

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((current) => ({ ...current, open: false }))}
      >
        <Alert
          severity={snackbar.severity}
          onClose={() => setSnackbar((current) => ({ ...current, open: false }))}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Paper>
  );
}
