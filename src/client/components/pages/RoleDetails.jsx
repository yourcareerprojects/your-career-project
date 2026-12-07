import React, { useState, useEffect } from 'react';
import {
  Box,
  CircularProgress,
  Button,
  Alert,
  Paper,
  Chip,
  Divider,
  Typography,
} from '@mui/material';
import { ArrowBack, Route as RouteIcon } from '@mui/icons-material';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CareerStepRoleInlineBody, formatSeniorityChipLabel } from '../common/CareerStepRoleSections';
import { PATH_ACTION_BTN_SX } from '../careerPuzzle/PuzzleCoolButton';
import { getCategoryColors } from '../careerPuzzle/puzzleVisuals';
import { WRAP_CHIP_LABEL_SX } from '../../constants/iconChipStyles';
import { getRoleTitleForLocale } from '../../utils/roleTitleDisplay';
import { navigateToCareerPathPlanning } from '../../utils/careerPathPlanningSession';
import { useScrollDocumentToTop } from '../../utils/scrollDocumentToTop';

const EXPLORE_ROLES_PATH = '/explore-roles';

const RoleDetails = () => {
  const { t } = useTranslation('dashboard');
  const { i18n } = useTranslation();
  const { escoId: escoIdParam } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const escoId = decodeURIComponent(escoIdParam || '');
  const currentLang = i18n.resolvedLanguage || i18n.language || 'en';

  const [occupation, setOccupation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useScrollDocumentToTop(escoId, !loading);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      if (!escoId) {
        setError(t('roleSearch.errors.roleNotFound'));
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const qs = new URLSearchParams({ escoId, lang: currentLang });
        const res = await fetch(`/api/occupations/lookup?${qs.toString()}`);
        const data = await res.json();
        if (cancelled) return;

        if (!res.ok || !data.success || !data.occupation) {
          setError(t('roleSearch.errors.roleNotFound'));
          setOccupation(null);
        } else {
          setOccupation({ ...data.occupation, _localizedLang: currentLang });
        }
      } catch {
        if (!cancelled) {
          setError(t('roleSearch.errors.loadFailed'));
          setOccupation(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
    };
  }, [escoId, currentLang, t]);

  const handleBack = () => {
    const returnTo = location.state?.returnTo;
    if (
      typeof returnTo === 'string' &&
      (returnTo === EXPLORE_ROLES_PATH || returnTo.startsWith(`${EXPLORE_ROLES_PATH}?`))
    ) {
      navigate(returnTo);
      return;
    }
    navigate(EXPLORE_ROLES_PATH);
  };

  const handlePlanPath = () => {
    if (!occupation) return;
    navigateToCareerPathPlanning({ role: occupation, navigate });
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || !occupation) {
    return (
      <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error || t('roleSearch.errors.roleNotFound')}
        </Alert>
        <Button variant="contained" startIcon={<ArrowBack />} onClick={handleBack}>
          {t('roleSearch.actions.backToExplore')}
        </Button>
      </Box>
    );
  }

  const titleText = getRoleTitleForLocale(occupation.title, currentLang);
  const occupationColor = getCategoryColors('occupation').accent;
  const seniorityLabel = formatSeniorityChipLabel(occupation.seniority);
  const backLabel = t('roleSearch.actions.backToExplore');

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 1,
          mb: 1,
        }}
      >
        <Button startIcon={<ArrowBack />} onClick={handleBack} aria-label={backLabel}>
          {backLabel}
        </Button>
      </Box>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 2, wordBreak: 'break-word' }}>
        {titleText}
      </Typography>
      <Paper sx={{ p: 3 }}>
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
              stepDetails={occupation}
              simulationScopeId={occupation.simulationId || 'explore'}
              plain
            />
          </Box>
          <Divider sx={{ my: 3 }} />
          <Box
            sx={{
              display: 'flex',
              flexWrap: 'nowrap',
              alignItems: 'stretch',
              gap: 0.75,
              width: '100%',
            }}
          >
            <Button
              variant="contained"
              color="primary"
              size="small"
              startIcon={<RouteIcon sx={{ fontSize: '1rem' }} />}
              onClick={handlePlanPath}
              sx={PATH_ACTION_BTN_SX}
            >
              {t('simulation.evaluationFlow.actions.planPath')}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
};

export default RoleDetails;
