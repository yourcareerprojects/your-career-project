import React from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AddIcon from '@mui/icons-material/Add';
import RemoveCircleOutlineIcon from '@mui/icons-material/RemoveCircleOutline';
import RouteIcon from '@mui/icons-material/Route';
import { useTranslation } from 'react-i18next';
import { readPathEndpoint } from '../../../constants/catalogEndpoint';
import { localizedPuzzleText, usePuzzlePieceDetailQuery } from '../../hooks/useCareerPuzzleQueries';
import { useCatalogDetailQuery } from '../../hooks/useCatalogSearch';
import { useOccupationLookupQuery } from '../../hooks/useOccupationSearch';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import { CareerStepRoleInlineBody, formatSeniorityChipLabel } from '../common/CareerStepRoleSections';
import { WRAP_CHIP_LABEL_SX } from '../../constants/iconChipStyles';
import { getRoleTitleForLocale } from '../../utils/roleTitleDisplay';
import { getCategoryColors } from './puzzleVisuals';
import CatalogItemDetail from './CatalogItemDetail';
import PuzzleCoolButton, { PATH_ACTION_BTN_SX } from './PuzzleCoolButton';
import { usePuzzleOverlayDismiss } from './PuzzleDomainFilter';

const CATALOG_DETAIL_TYPES = new Set(['schoolform', 'apprenticeship', 'studyProgram']);

function firstCatalogEndpoint(...candidates) {
  for (const candidate of candidates) {
    const endpoint = readPathEndpoint(candidate);
    if (endpoint.entityType) return endpoint;
  }
  return { entityType: null, entityId: null };
}

/**
 * Detail dialog for a puzzle piece (next-step or path piece).
 * @param {{
 *   pieceId: string|null,
 *   pieceFallback?: object|null,
 *   catalogEndpoint?: { entityType?: string|null, entityId?: string|null }|null,
 *   open: boolean,
 *   onClose: () => void,
 *   onAdd?: (piece: object) => void,
 *   adding?: boolean,
 *   showAdd?: boolean,
 *   onRemove?: () => void,
 *   removeLabel?: string,
 *   removing?: boolean,
 *   onPlanPath?: () => void,
 *   coolSelected?: boolean,
 *   coolPending?: boolean,
 *   onToggleCool?: () => void,
 *   roleDetails?: object|null,
 *   simulationScopeId?: string,
 * }} props
 */
export default function PuzzlePieceDetailDialog({
  pieceId,
  pieceFallback = null,
  catalogEndpoint = null,
  open,
  onClose,
  onAdd,
  adding = false,
  showAdd = true,
  addLabel = '',
  onRemove,
  removeLabel = '',
  removing = false,
  onPlanPath,
  coolSelected = false,
  coolPending = false,
  onToggleCool,
  roleDetails = null,
  simulationScopeId = 'career-puzzle',
}) {
  const { t } = useTranslation('dashboard');
  const lang = baseUILanguage();
  usePuzzleOverlayDismiss(open, () => {
    if (adding) return;
    onClose?.();
  });
  const detailQuery = usePuzzlePieceDetailQuery(pieceId, {
    enabled: open && Boolean(pieceId),
  });
  const piece = detailQuery.data?.piece || pieceFallback;
  const careerPath = detailQuery.data?.careerPath;
  const endpoint = firstCatalogEndpoint(catalogEndpoint, piece, pieceFallback);

  const escoId =
    piece?.escoId ||
    careerPath?.escoId ||
    roleDetails?.escoId ||
    (endpoint.entityType === 'role' ? endpoint.entityId : null);
  const careerPathId = piece?.careerPathId || careerPath?.id || roleDetails?.careerPathId || null;
  const isDatabaseRole = Boolean(escoId || careerPathId || roleDetails);
  const isCatalogItem = CATALOG_DETAIL_TYPES.has(endpoint.entityType);

  const occupationQuery = useOccupationLookupQuery({
    escoId,
    careerPathId: escoId ? null : careerPathId,
    enabled: open && isDatabaseRole,
  });
  const catalogQuery = useCatalogDetailQuery(endpoint.entityType, endpoint.entityId, {
    enabled: open && isCatalogItem,
  });

  const pieceTitle = localizedPuzzleText(piece?.title, lang);
  const pieceDescription = localizedPuzzleText(piece?.shortDescription, lang);
  const occupation = occupationQuery.data || null;
  const catalogItem = catalogQuery.data || null;
  const roleStep = mergeRoleStep(roleDetails, occupation);
  const roleTitle = roleStep
    ? getRoleTitleForLocale(roleStep.title, lang)
    : catalogItem?.title || pieceTitle;
  const studyDegreeLabel =
    endpoint.entityType === 'studyProgram' && catalogItem?.degreeLevel
      ? t(`careerPuzzle.editDialog.degreeLevels.${catalogItem.degreeLevel}`, {
          defaultValue: String(catalogItem.degreeLevel),
        })
      : '';
  const dialogTitle = roleTitle || t('careerPuzzle.pieceDetail');

  const showRoleBody = Boolean(roleStep);
  const showCatalogBody = !showRoleBody && Boolean(catalogItem);
  const plainDetailLayout = isCatalogItem || isDatabaseRole;
  const occupationColor = getCategoryColors('occupation').accent;
  const seniorityLabel = formatSeniorityChipLabel(roleStep?.seniority);
  const showPlanPath = Boolean(onPlanPath) && !isCatalogItem;
  const showActions = Boolean(showAdd || onRemove || onToggleCool || showPlanPath);
  const loading =
    (detailQuery.isLoading && !piece && !roleDetails && !isCatalogItem && !isDatabaseRole) ||
    (isDatabaseRole && occupationQuery.isLoading && !occupation && !roleDetails) ||
    (isCatalogItem && catalogQuery.isLoading && !catalogItem);
  const loadFailed = !loading && !piece && !occupation && !catalogItem && !roleDetails;

  return (
    <Dialog
      open={open}
      onClose={() => {
        if (adding) return;
        onClose?.();
      }}
      fullWidth
      maxWidth={showRoleBody || showCatalogBody ? 'md' : 'sm'}
      scroll="paper"
      PaperProps={{
        sx: {
          maxHeight: '90vh',
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 1,
          pr: 1,
        }}
      >
        <Typography
          component="span"
          variant="h6"
          fontWeight={700}
          sx={{ wordBreak: 'break-word', pr: 1 }}
        >
          {dialogTitle}
          {studyDegreeLabel && roleTitle ? (
            <Box component="span" sx={{ fontWeight: 700 }}>
              {` ${studyDegreeLabel}`}
            </Box>
          ) : null}
        </Typography>
        <IconButton
          onClick={onClose}
          aria-label={t('careerPuzzle.closeDetail')}
          size="small"
          disabled={adding}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent
        dividers={!plainDetailLayout}
        sx={
          plainDetailLayout
            ? {
                py: '16px',
                borderBottom: showActions ? '1px solid' : 'none',
                borderColor: 'divider',
              }
            : undefined
        }
      >
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress size={28} />
          </Box>
        ) : loadFailed ? (
          <Alert severity="warning">{t('careerPuzzle.pieceNotFound')}</Alert>
        ) : showRoleBody ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', mt: 1 }}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              <Chip
                label={t('careerPuzzle.categories.occupation')}
                sx={{
                  fontWeight: 600,
                  bgcolor: occupationColor,
                  color: '#fff',
                  '&:hover': { bgcolor: occupationColor },
                  ...WRAP_CHIP_LABEL_SX,
                }}
              />
              {seniorityLabel ? (
                <Chip label={seniorityLabel} variant="outlined" sx={WRAP_CHIP_LABEL_SX} />
              ) : null}
            </Box>
            <Box sx={{ mt: 3 }}>
              <CareerStepRoleInlineBody
                stepDetails={roleStep}
                simulationScopeId={simulationScopeId || roleStep?.simulationId || 'career-puzzle'}
                plain
              />
            </Box>
          </Box>
        ) : showCatalogBody ? (
          <CatalogItemDetail item={catalogItem} />
        ) : (
          <Box>
            {isDatabaseRole && occupationQuery.isError ? (
              <Alert severity="warning" sx={{ mb: 2 }}>
                {t('roleSearch.errors.loadFailed')}
              </Alert>
            ) : null}
            {isCatalogItem && catalogQuery.isError ? (
              <Alert severity="warning" sx={{ mb: 2 }}>
                {t('careerPuzzle.catalogDetail.notFound')}
              </Alert>
            ) : null}
            {piece?.category ? (
              <Chip
                size="small"
                label={t(`careerPuzzle.categories.${piece.category}`, {
                  defaultValue: String(piece.category || '').replace(/_/g, ' '),
                })}
                sx={{ mb: 1.5, fontWeight: 600 }}
              />
            ) : null}
            {pieceTitle ? (
              <Typography variant="subtitle1" fontWeight={700}>
                {pieceTitle}
              </Typography>
            ) : null}
            {pieceDescription ? (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {pieceDescription}
              </Typography>
            ) : null}
            {piece?.metadata?.estimatedDurationMonths ? (
              <Typography variant="body2" sx={{ mt: 1.5 }}>
                {t('careerPuzzle.estimatedDuration', {
                  months: piece.metadata.estimatedDurationMonths,
                })}
              </Typography>
            ) : null}
          </Box>
        )}
      </DialogContent>
      {showActions ? (
        <DialogActions sx={{ px: 3, py: 2 }}>
          <Box
            sx={{
              display: 'flex',
              flex: '1 1 auto',
              flexWrap: 'nowrap',
              alignItems: 'stretch',
              gap: 0.75,
              width: '100%',
              minWidth: 0,
            }}
          >
            {onToggleCool ? (
              <PuzzleCoolButton
                selected={coolSelected}
                disabled={coolPending || adding || removing}
                onClick={onToggleCool}
              />
            ) : null}
            {showPlanPath ? (
              <Button
                variant="contained"
                color="primary"
                size="small"
                disabled={adding || removing || coolPending}
                startIcon={<RouteIcon sx={{ fontSize: '1rem' }} />}
                onClick={onPlanPath}
                sx={PATH_ACTION_BTN_SX}
              >
                {t('simulation.evaluationFlow.actions.planPath')}
              </Button>
            ) : null}
            {onRemove ? (
              <Button
                variant="outlined"
                color="error"
                size="small"
                disabled={removing || adding || coolPending}
                startIcon={removing ? undefined : <RemoveCircleOutlineIcon sx={{ fontSize: '1rem' }} />}
                onClick={onRemove}
                sx={PATH_ACTION_BTN_SX}
              >
                {removing ? <CircularProgress size={16} /> : (removeLabel || t('careerPuzzle.removeFromPath'))}
              </Button>
            ) : null}
            {showAdd ? (
              <Button
                variant="contained"
                color="primary"
                size="small"
                disabled={!piece || adding || removing || coolPending}
                startIcon={adding ? undefined : <AddIcon sx={{ fontSize: '1rem' }} />}
                onClick={() => piece && onAdd?.(piece)}
                sx={PATH_ACTION_BTN_SX}
              >
                {adding ? <CircularProgress size={16} /> : (addLabel || t('careerPuzzle.addToPath'))}
              </Button>
            ) : null}
          </Box>
        </DialogActions>
      ) : null}
    </Dialog>
  );
}

/**
 * Occupation lookup fills the catalog fields. A simulation role keeps its identity
 * so "why this role fits you" still uses the ranked step.
 * @param {object|null|undefined} roleDetails
 * @param {object|null|undefined} occupation
 * @returns {object|null}
 */
function mergeRoleStep(roleDetails, occupation) {
  if (!occupation && !roleDetails) return null;
  if (!occupation) return roleDetails;
  if (!roleDetails) return occupation;
  const description = occupation.description != null && String(occupation.description).trim() !== ''
    ? occupation.description
    : roleDetails.description;
  return {
    ...roleDetails,
    ...occupation,
    title: occupation.title != null ? occupation.title : roleDetails.title,
    description,
    escoId: occupation.escoId || roleDetails.escoId,
    careerPathId: roleDetails.careerPathId || occupation.careerPathId,
    simulationId: roleDetails.simulationId || occupation.simulationId,
    id: roleDetails.id || occupation.id,
    stepId: roleDetails.stepId || occupation.stepId,
  };
}

/**
 * Build a piece-shaped fallback from a path node (snapshot + linked piece).
 * @param {object|null|undefined} node
 * @returns {object|null}
 */
export function pieceFallbackFromPathNode(node) {
  if (!node) return null;
  const base = node.piece || {};
  return {
    ...base,
    id: base.id || (node.pieceId != null ? String(node.pieceId) : null),
    category: node.snapshot?.category || base.category || '',
    title: node.snapshot?.title || base.title || null,
    shortDescription:
      node.snapshot?.shortDescription || base.shortDescription || null,
    entityType: node.entityType || base.entityType || null,
    entityId: node.entityId || base.entityId || null,
  };
}
