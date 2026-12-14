import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import { RankedGroupsView } from './SimulationCategoryEvaluation';
import PuzzlePieceDetailDialog from '../careerPuzzle/PuzzlePieceDetailDialog';
import { degreeLevelLabel, titleWithDegree } from '../careerPuzzle/studyProgramTitle';
import {
  localizedPuzzleText,
  usePuzzleJobSavesQuery,
  useSetPuzzleJobSaveMutation,
} from '../../hooks/useCareerPuzzleQueries';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import {
  applyManualRoleGroups,
  catalogCoolSaves,
  catalogRankingEvaluation,
  manualRoleOverviewRows,
  puzzleSaveKey,
  roleEscoFromRankedRow,
} from '../../utils/puzzleJobSaves';
import {
  areBothSimulationRankingsComplete,
  buildCombinedRankedRows,
} from '../../utils/simulationRoleRanking';
import { getRoleTitleForLocale } from '../../utils/roleTitleDisplay';
import {
  buildCombinedRankingSeenRolesKey,
  getCombinedRankingRowId,
  getCombinedRankingVisitBaseline,
  resolveCombinedRankingAccentCategoryKey,
  trackCombinedRankingRolesForVisit,
  flushCombinedRankingVisitAcknowledgements,
} from '../../utils/combinedRankingRoleAccent';

function overviewItemTitle(row, lang, t) {
  if (row?.overviewRemove === 'ranked') {
    return getRoleTitleForLocale(row.title || row.step?.title, lang);
  }
  const raw = typeof row?.title === 'string'
    ? row.title
    : localizedPuzzleText(row?.title, lang);
  const title = String(raw || '').trim() || String(row?.entityId || '').trim();
  if (row?.entityType !== 'studyProgram') return title;
  return titleWithDegree(title, degreeLevelLabel(t, row.degreeLevel));
}

/**
 * Single ranking view merging next-role and outside-the-box results by Keep / Skip / Dislike.
 * Card borders use PuzzlePATH category colors. A red New label marks items
 * that appeared during this visit, until a full reload.
 */
export default function SimulationCombinedRanking({
  evaluationFlow,
  onReorderCombinedRankedRoles,
  onHideRankedRole,
  guardedNavigate,
  isViewingSavedSimulation,
  savedSimulationId,
  simulationIdForCards,
  onPlanPath,
  expandRankGroups = false,
  manualOnly = false,
}) {
  const { t } = useTranslation('dashboard');
  const lang = baseUILanguage();
  const [catalogRow, setCatalogRow] = useState(null);
  const [rowPendingRemove, setRowPendingRemove] = useState(null);
  const savesQuery = usePuzzleJobSavesQuery();
  const saveMutation = useSetPuzzleJobSaveMutation();
  const combinedRows = useMemo(
    () => (
      manualOnly
        ? []
        : applyManualRoleGroups(buildCombinedRankedRows(evaluationFlow), savesQuery.data)
    ),
    [manualOnly, evaluationFlow, savesQuery.data]
  );
  const catalogCoolRows = useMemo(
    () => [
      ...catalogCoolSaves(savesQuery.data, evaluationFlow),
      ...manualRoleOverviewRows(savesQuery.data, combinedRows),
    ],
    [savesQuery.data, evaluationFlow, combinedRows]
  );

  const storageKey = useMemo(
    () =>
      buildCombinedRankingSeenRolesKey({
        isViewingSavedSimulation,
        savedSimulationId,
        simulationIdForCards,
      }),
    [isViewingSavedSimulation, savedSimulationId, simulationIdForCards]
  );

  // Sticky tab-session baseline (survives SPA remounts); localStorage updates on unload only.
  // Include catalog saves in the first baseline so a late fetch is not marked New.
  useEffect(() => {
    if (!savesQuery.isFetched) return;
    const ids = [
      ...combinedRows.map(getCombinedRankingRowId),
      ...catalogCoolRows.map((row) => puzzleSaveKey(row.entityType, row.entityId)),
    ].filter(Boolean);
    if (!ids.length) return;
    trackCombinedRankingRolesForVisit(storageKey, ids);
  }, [combinedRows, catalogCoolRows, savesQuery.isFetched, storageKey]);

  // Persist pending ids when leaving this view (SPA or reload). Sticky baseline stays put
  // so navigate-away/back keeps new roles red until a full page reload.
  useEffect(() => () => {
    flushCombinedRankingVisitAcknowledgements();
  }, []);

  const resolveRowCategoryKey = useCallback(
    (row) =>
      resolveCombinedRankingAccentCategoryKey(
        row,
        getCombinedRankingVisitBaseline(storageKey)
      ),
    [storageKey]
  );

  const rankingsComplete = !manualOnly && areBothSimulationRankingsComplete(evaluationFlow);
  if (!combinedRows.length && !catalogCoolRows.length && !rankingsComplete) return null;

  const moveCatalogItem = (row, userEvaluation) => {
    saveMutation.mutate({
      entityType: row.entityType,
      entityId: row.entityId,
      saved: true,
      userEvaluation,
      title: row.title,
      category: row.category,
      degreeLevel: row.degreeLevel,
      careerPathId: row.careerPathId,
      syncRanking: false,
      fromRanking: true,
    });
  };

  const removeSavedItem = (row) => {
    saveMutation.mutate({
      entityType: row.entityType,
      entityId: row.entityId,
      saved: false,
      syncRanking: false,
      fromRanking: true,
    });
  };

  const removeRankedRole = (row) => {
    onHideRankedRole?.(row);
    const esco = roleEscoFromRankedRow(row);
    if (!esco) return;
    const save = (savesQuery.data || []).find((item) => (
      item?.entityType === 'role'
      && item.origin === 'manual'
      && String(item.entityId).toLowerCase() === esco
    ));
    if (!save) return;
    saveMutation.mutate({
      entityType: 'role',
      entityId: save.entityId,
      saved: false,
      syncRanking: false,
      fromRanking: true,
    });
  };

  const pendingRemoveTitle = rowPendingRemove
    ? overviewItemTitle(rowPendingRemove, lang, t)
    : '';

  const confirmRemoveItem = () => {
    if (!rowPendingRemove) return;
    if (rowPendingRemove.overviewRemove === 'ranked') removeRankedRole(rowPendingRemove);
    else removeSavedItem(rowPendingRemove);
    setRowPendingRemove(null);
  };

  const handleReorder = (rows) => {
    onReorderCombinedRankedRoles?.(rows);
    const saves = savesQuery.data || [];
    rows.forEach((row) => {
      if (!row?.addedByUser) return;
      const escoId = row?.step?.escoId || row?.escoId;
      if (!escoId) return;
      const save = saves.find((item) => (
        item?.entityType === 'role'
        && item.origin === 'manual'
        && String(item.entityId).toLowerCase() === String(escoId).toLowerCase()
      ));
      if (!save || catalogRankingEvaluation(save) === row.userEvaluation) return;
      saveMutation.mutate({
        entityType: 'role',
        entityId: save.entityId,
        saved: true,
        userEvaluation: row.userEvaluation,
        title: save.title,
        category: save.category,
        degreeLevel: save.degreeLevel,
        careerPathId: save.careerPathId,
        syncRanking: false,
        fromRanking: true,
      });
    });
  };

  const planCatalogItem = (row) => {
    if (row?.entityType !== 'role' || typeof onPlanPath !== 'function') return;
    const title = typeof row.title === 'string'
      ? row.title
      : (row.title?.en || row.title?.de || row.entityId);
    onPlanPath({
      escoId: row.entityId,
      id: row.entityId,
      title,
      step: { escoId: row.entityId, title },
    });
  };

  return (
    <Box
      sx={{
        mb: 4,
        p: { xs: 0, md: 3 },
        borderRadius: { xs: 0, md: 2 },
        bgcolor: { xs: 'transparent', md: 'var(--color-ranking-panel-bg)' },
        boxShadow: { xs: 'none', md: 1 },
      }}
    >
      <RankedGroupsView
        rankedRows={combinedRows}
        categoryKey="nextSteps"
        showRankingDescription={false}
        resolveRowCategoryKey={resolveRowCategoryKey}
        guardedNavigate={guardedNavigate}
        isViewingSavedSimulation={isViewingSavedSimulation}
        savedSimulationId={savedSimulationId}
        simulationIdForCards={simulationIdForCards}
        onReorderRankedRoles={handleReorder}
        onPlanPath={onPlanPath}
        catalogCoolRows={catalogCoolRows}
        onOpenCatalogCool={setCatalogRow}
        onPlanCatalogCool={planCatalogItem}
        onMoveCatalogItem={moveCatalogItem}
        onRemoveCatalogItem={(row) => setRowPendingRemove({ ...row, overviewRemove: 'saved' })}
        onRemoveRankedRole={(row) => setRowPendingRemove({ ...row, overviewRemove: 'ranked' })}
        puzzleCategoryColors
        catalogSeenReady={savesQuery.isFetched}
        expandRankGroups={expandRankGroups}
      />
      <PuzzlePieceDetailDialog
        pieceId={null}
        catalogEndpoint={catalogRow}
        open={Boolean(catalogRow)}
        onClose={() => setCatalogRow(null)}
        showAdd={false}
        onPlanPath={
          catalogRow?.entityType === 'role'
            ? () => {
                const row = catalogRow;
                setCatalogRow(null);
                planCatalogItem(row);
              }
            : undefined
        }
        onRemove={
          catalogRow
            ? () => {
                const row = catalogRow;
                setCatalogRow(null);
                setRowPendingRemove({ ...row, overviewRemove: 'saved' });
              }
            : undefined
        }
        removeLabel={t('simulation.addToPuzzleJob.remove')}
      />
      <Dialog
        open={Boolean(rowPendingRemove)}
        onClose={() => setRowPendingRemove(null)}
        aria-labelledby="remove-overview-item-title"
        aria-describedby="remove-overview-item-description"
      >
        <DialogTitle id="remove-overview-item-title">
          {t('simulation.addToPuzzleJob.removeDialog.title')}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="remove-overview-item-description">
            {pendingRemoveTitle
              ? t('simulation.addToPuzzleJob.removeDialog.message', { title: pendingRemoveTitle })
              : t('simulation.addToPuzzleJob.removeDialog.messageFallback')}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setRowPendingRemove(null)}
            variant="outlined"
            color="primary"
            autoFocus
          >
            {t('simulation.addToPuzzleJob.removeDialog.cancel')}
          </Button>
          <Button
            onClick={confirmRemoveItem}
            variant="contained"
            color="error"
          >
            {t('simulation.addToPuzzleJob.removeDialog.confirm')}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
