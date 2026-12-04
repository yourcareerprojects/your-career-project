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
import { useTranslation } from 'react-i18next';
import { readPathEndpoint } from '../../../constants/catalogEndpoint';
import { localizedPuzzleText, usePuzzlePieceDetailQuery } from '../../hooks/useCareerPuzzleQueries';
import { useCatalogDetailQuery } from '../../hooks/useCatalogSearch';
import { useOccupationLookupQuery } from '../../hooks/useOccupationSearch';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import { CareerStepRoleInlineBody } from '../common/CareerStepRoleSections';
import { getRoleTitleForLocale } from '../../utils/roleTitleDisplay';
import CatalogItemDetail from './CatalogItemDetail';
import PuzzleCoolButton, { PATH_ACTION_BTN_SX } from './PuzzleCoolButton';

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
 *   removing?: boolean,
 *   coolSelected?: boolean,
 *   coolPending?: boolean,
 *   onToggleCool?: () => void,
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
  removing = false,
  coolSelected = false,
  coolPending = false,
  onToggleCool,
}) {
  const { t } = useTranslation('dashboard');
  const lang = baseUILanguage();
  const detailQuery = usePuzzlePieceDetailQuery(pieceId, {
    enabled: open && Boolean(pieceId),
  });
  const piece = detailQuery.data?.piece || pieceFallback;
  const careerPath = detailQuery.data?.careerPath;
  const endpoint = firstCatalogEndpoint(catalogEndpoint, piece, pieceFallback);

  const escoId =
    piece?.escoId ||
    careerPath?.escoId ||
    (endpoint.entityType === 'role' ? endpoint.entityId : null);
  const careerPathId = piece?.careerPathId || careerPath?.id || null;
  const isDatabaseRole = Boolean(escoId || careerPathId);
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
  const roleTitle = occupation
    ? getRoleTitleForLocale(occupation.title, lang)
    : catalogItem?.title || pieceTitle;
  const studyDegreeLabel =
    endpoint.entityType === 'studyProgram' && catalogItem?.degreeLevel
      ? t(`careerPuzzle.editDialog.degreeLevels.${catalogItem.degreeLevel}`, {
          defaultValue: String(catalogItem.degreeLevel),
        })
      : '';
  const dialogTitle = roleTitle || t('careerPuzzle.pieceDetail');

  const showRoleBody = isDatabaseRole && Boolean(occupation);
  const showCatalogBody = !showRoleBody && Boolean(catalogItem);
  const plainCatalogLayout = isCatalogItem;
  const showActions = Boolean(showAdd || onRemove || onToggleCool);
  const loading =
    (detailQuery.isLoading && !piece && !isCatalogItem && !isDatabaseRole) ||
    (isDatabaseRole && occupationQuery.isLoading && !occupation) ||
    (isCatalogItem && catalogQuery.isLoading && !catalogItem);
  const loadFailed = !loading && !piece && !occupation && !catalogItem;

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
        dividers={!plainCatalogLayout}
        sx={
          plainCatalogLayout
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
          <CareerStepRoleInlineBody
            stepDetails={occupation}
            simulationScopeId="career-puzzle"
          />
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
            {onRemove ? (
              <Button
                variant="outlined"
                color="error"
                size="small"
                disabled={removing || adding || coolPending}
                onClick={onRemove}
                sx={PATH_ACTION_BTN_SX}
              >
                {removing ? <CircularProgress size={16} /> : t('careerPuzzle.removeFromPath')}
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
