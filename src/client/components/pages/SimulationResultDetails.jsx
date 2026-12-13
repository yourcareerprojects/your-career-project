import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Box,
  Typography,
  CircularProgress,
  Button,
  Alert,
  Paper,
  Chip,
  Divider,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
} from '@mui/material';
import {
  ArrowBack,
  RemoveCircleOutline as RemoveCircleOutlineIcon,
  Route as RouteIcon,
} from '@mui/icons-material';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { CareerStepRoleInlineBody, formatSeniorityChipLabel } from '../common/CareerStepRoleSections';
import { PATH_ACTION_BTN_SX } from '../careerPuzzle/PuzzleCoolButton';
import { getCategoryColors } from '../careerPuzzle/puzzleVisuals';
import { WRAP_CHIP_LABEL_SX } from '../../constants/iconChipStyles';
import { getSimulationResultDetails, storeSimulationResultDetails } from '../../utils/simulationResultSessionStore';
import {
  getRoleTitleForLocale,
  getRoleTitleEnglishForMatch,
  normalizeTextForI18nMatch,
} from '../../utils/roleTitleDisplay';
import { loadSimulationDetailContext, updateLatestSimulationSnapshot } from '../../utils/simulationPersistence';
import { hideRankedRoleOnOverview } from '../../utils/evaluationFlowWrites';
import { schedulePersistLastSimulationProgress } from '../../utils/persistLastSimulationProgress';
import { putPuzzleJobSave, usePuzzleJobSavesQuery, writePuzzleJobSaves } from '../../hooks/useCareerPuzzleQueries';
import { puzzleSaveKey } from '../../utils/puzzleJobSaves';
import { navigateToCareerPathPlanning } from '../../utils/careerPathPlanningSession';
import { useScrollDocumentToTop } from '../../utils/scrollDocumentToTop';

const SimulationResultDetails = () => {
  const { t } = useTranslation(['dashboard', 'common']);
  const { i18n } = useTranslation();
  const { resultId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [resultDetails, setResultDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [canonicalEscoByKey, setCanonicalEscoByKey] = useState({});
  const [removeConfirmOpen, setRemoveConfirmOpen] = useState(false);
  const savesQuery = usePuzzleJobSavesQuery();
  const currentLang = i18n.resolvedLanguage || i18n.language || 'en';
  // The ranking list is scrolled on a phone. Reset after the detail content replaces the loader.
  useScrollDocumentToTop(resultId, !loading);

  // Re-fetch occupation details in active UI language for consistent backend-localized fields.
  useEffect(() => {
    const enrich = async () => {
      if (!resultDetails) return;
      const activeLang = i18n.resolvedLanguage || i18n.language || 'en';
      if (resultDetails._localizedLang === activeLang) return;

      const escoId = resultDetails.escoId;
      const title = resultDetails.title;
      if (!escoId && !title) return;

      try {
        const qs = new URLSearchParams();
        if (escoId) qs.set('escoId', escoId);
        else qs.set('title', title);
        qs.set('lang', activeLang);

        const res = await fetch(`/api/occupations/lookup?${qs.toString()}`);
        const data = await res.json();
        if (res.ok && data?.success && data?.occupation) {
          const occ = data.occupation;
          setResultDetails(prev => {
            const occHasRequired =
              Array.isArray(occ.requiredSkills) && occ.requiredSkills.length > 0;
            const occHasOptional =
              Array.isArray(occ.optionalSkills) && occ.optionalSkills.length > 0;

            let skillModel = prev.skillModel;
            if (skillModel && typeof skillModel === 'object') {
              skillModel = {
                ...skillModel,
                ...(occHasRequired ? { core_skills: [] } : {}),
                ...(occHasOptional ? { optional_skills: [] } : {}),
              };
            }

            const mergedDescription =
              occ.description != null && String(occ.description).trim() !== ''
                ? occ.description
                : prev.description ?? '';

            const mergedRequiredSkills =
              Array.isArray(occ.requiredSkills) && occ.requiredSkills.length > 0
                ? occ.requiredSkills
                : prev.requiredSkills || [];
            const mergedOptionalSkills =
              Array.isArray(occ.optionalSkills) && occ.optionalSkills.length > 0
                ? occ.optionalSkills
                : prev.optionalSkills || [];

            return {
              ...prev,
              // Occupation lookup is authoritative for the requested UI language — do not keep
              // German simulation strings when switching to English (prev||occ was wrong).
              title: occ.title != null ? occ.title : prev.title,
              description: mergedDescription,
              requiredSkills: mergedRequiredSkills,
              optionalSkills: mergedOptionalSkills,
              requiredSkillUris: occ.requiredSkillUris || prev?.requiredSkillUris,
              altTitles: Array.isArray(occ.altTitles) ? occ.altTitles : prev?.altTitles || [],
              hiddenTitles: Array.isArray(occ.hiddenTitles) ? occ.hiddenTitles : prev?.hiddenTitles || [],
              seniority: occ.seniority ?? prev.seniority ?? null,
              domain: occ.domain != null ? occ.domain : prev.domain ?? '',
              keyResponsibilities: occ.keyResponsibilities ?? prev.keyResponsibilities ?? null,
              skillDomains:
                occ.skillDomains != null ? occ.skillDomains : prev.skillDomains ?? [],
              skillModel,
              _localizedLang: activeLang,
            };
          });
        }
      } catch (err) {
        // Silent; UI will just show fallback text
        console.warn('Failed to enrich required skills:', err);
      }
    };

    enrich();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resultDetails, i18n.language, i18n.resolvedLanguage]);

  const normalizeStorageId = (value) => {
    if (value == null) return '';
    try {
      return decodeURIComponent(String(value)).trim().toLowerCase();
    } catch {
      return String(value).trim().toLowerCase();
    }
  };

  const candidateMatchesRoute = useCallback((candidate, routeId) => {
    if (!candidate || !routeId) return false;
    const candidateIds = [
      candidate.resultId,
      candidate.stepId,
      candidate.id,
      getRoleTitleEnglishForMatch(candidate.title),
    ];
    return candidateIds.some((id) => normalizeStorageId(id) === routeId);
  }, []);

  const fetchResultDetails = useCallback(async () => {
    try {
      setLoading(true);

      const routeId = normalizeStorageId(resultId);
      const storedResultDataRaw = sessionStorage.getItem('currentResultDetails');
      const storedStepDataRaw = sessionStorage.getItem('currentStepDetails');
      const storedMappedData = getSimulationResultDetails(routeId);

      if (!storedMappedData && !storedResultDataRaw && !storedStepDataRaw) {
        throw new Error(t('details.resultNotFound', { ns: 'dashboard' }));
      }

      const storedResultData = storedResultDataRaw ? JSON.parse(storedResultDataRaw) : null;
      const storedStepData = storedStepDataRaw ? JSON.parse(storedStepDataRaw) : null;

      let data = null;
      if (candidateMatchesRoute(storedMappedData, routeId)) {
        data = storedMappedData;
      } else if (candidateMatchesRoute(storedStepData, routeId)) {
        data = storedStepData;
      } else if (candidateMatchesRoute(storedResultData, routeId)) {
        data = storedResultData;
      } else if (storedStepData) {
        data = storedStepData;
      } else {
        data = storedResultData;
      }

      if (!data) {
        throw new Error(t('details.resultNotFound', { ns: 'dashboard' }));
      }

      setResultDetails(data);
      storeSimulationResultDetails(data, [resultId]);
    } catch (err) {
      setError(t('details.errors.loadResultDetailsFailed', { ns: 'dashboard' }));
      console.error('Error fetching result details:', err);
    } finally {
      setLoading(false);
    }
  }, [candidateMatchesRoute, resultId, t]);

  useEffect(() => {
    fetchResultDetails();
  }, [fetchResultDetails]);

  const roleIdentityKey = useCallback((role) => {
    const esco = String(role?.escoId || '').trim().toLowerCase();
    if (esco) return `esco:${esco}`;
    const titleKey = normalizeTextForI18nMatch(role?.title);
    if (titleKey) return `title:${titleKey}`;
    return '';
  }, []);

  const resolveCanonicalEscoIdFromCache = useCallback(
    (role) => {
      const direct = String(role?.escoId || '').trim().toLowerCase();
      if (direct) return direct;
      const key = roleIdentityKey(role);
      if (!key) return '';
      return String(canonicalEscoByKey[key] || '').trim().toLowerCase();
    },
    [canonicalEscoByKey, roleIdentityKey]
  );

  const resolveCanonicalEscoId = useCallback(
    async (role) => {
      const direct = String(role?.escoId || '').trim().toLowerCase();
      if (direct) return direct;

      const key = roleIdentityKey(role);
      if (!key) return '';
      if (Object.prototype.hasOwnProperty.call(canonicalEscoByKey, key)) {
        return String(canonicalEscoByKey[key] || '').trim().toLowerCase();
      }

      const titleForLookup = normalizeTextForI18nMatch(role?.title);
      if (!titleForLookup) {
        setCanonicalEscoByKey((prev) => ({ ...prev, [key]: '' }));
        return '';
      }

      try {
        const qs = new URLSearchParams();
        qs.set('title', titleForLookup);
        qs.set('lang', 'en');
        const res = await fetch(`/api/occupations/lookup?${qs.toString()}`);
        const data = await res.json().catch(() => ({}));
        const escoId = String(data?.occupation?.escoId || '').trim().toLowerCase();
        setCanonicalEscoByKey((prev) => {
          if (prev[key] === escoId) return prev;
          return { ...prev, [key]: escoId };
        });
        return escoId;
      } catch (_err) {
        setCanonicalEscoByKey((prev) => {
          if (Object.prototype.hasOwnProperty.call(prev, key)) return prev;
          return { ...prev, [key]: '' };
        });
        return '';
      }
    },
    [canonicalEscoByKey, roleIdentityKey]
  );

  useEffect(() => {
    if (!resultDetails) return;
    void resolveCanonicalEscoId(resultDetails);
  }, [resultDetails, resolveCanonicalEscoId]);

  const handleBack = () => {
    const locationState = location.state;
    const savedSimulationId = loadSimulationDetailContext().savedSimulationId;
    
    console.log('handleBack called with location state:', locationState);
    console.log('savedSimulationId from sessionStorage:', savedSimulationId);
    
    // Check navigation context from location state first, then fallback to sessionStorage
    if (locationState && locationState.returnTo === 'saved') {
      console.log('Returning to saved simulation:', locationState.simulationId);
      // Return to saved simulation results
      const simulationId = locationState.simulationId || savedSimulationId;
      navigate('/puzzle-job', { state: { simulationId, fromSaved: true } });
    } else if (locationState && locationState.returnTo === 'unsaved') {
      console.log('Returning to unsaved simulation results');
      // Return to unsaved simulation results
      navigate('/puzzle-job', { state: { refresh: true } });
    } else if (savedSimulationId) {
      console.log('Fallback: returning to saved simulation from sessionStorage');
      // Fallback: check sessionStorage for saved simulation
      navigate('/puzzle-job', { state: { simulationId: savedSimulationId, fromSaved: true } });
    } else {
      console.log('Default: returning to general simulation page');
      // Default: return to general simulation page
      navigate('/puzzle-job', { state: { refresh: true } });
    }
  };

  const resolvedPlanEscoId = useMemo(
    () =>
      resultDetails
        ? String(resultDetails.escoId || '').trim().toLowerCase() ||
          resolveCanonicalEscoIdFromCache(resultDetails)
        : '',
    [resultDetails, resolveCanonicalEscoIdFromCache]
  );

  const handlePlanPath = () => {
    if (!resultDetails) return;
    const savedSimulationId =
      location.state?.returnTo === 'saved'
        ? location.state?.simulationId || loadSimulationDetailContext().savedSimulationId
        : null;
    navigateToCareerPathPlanning({
      role: resolvedPlanEscoId
        ? { ...resultDetails, escoId: resolvedPlanEscoId }
        : resultDetails,
      savedSimulationId,
    navigate,
  });
  };

  const confirmRemove = () => {
    if (!resultDetails) return;
    setRemoveConfirmOpen(false);
    const updated = updateLatestSimulationSnapshot((results) => {
      if (!results?.evaluationFlow) return results;
      const nextFlow = hideRankedRoleOnOverview(results.evaluationFlow, {
        ...resultDetails,
        step: resultDetails,
      });
      if (!nextFlow || nextFlow === results.evaluationFlow) return results;
      return { ...results, evaluationFlow: nextFlow };
    }, { state: 'modified' });
    if (updated?.results) {
      schedulePersistLastSimulationProgress(updated.results);
    }
    const esco = String(resultDetails.escoId || '').trim().toLowerCase();
    if (esco) {
      const save = (savesQuery.data || []).find((item) => (
        item?.entityType === 'role'
        && item.origin === 'manual'
        && String(item.entityId).toLowerCase() === esco
      ));
      if (save) {
        void putPuzzleJobSave({
          entityType: 'role',
          entityId: save.entityId,
          saved: false,
          syncRanking: false,
        }).then((result) => {
          const key = puzzleSaveKey('role', save.entityId);
          const saves = (result?.saves || []).filter(
            (row) => puzzleSaveKey(row?.entityType, row?.entityId) !== key
          );
          writePuzzleJobSaves(saves);
        }).catch(() => {});
      }
    }
    handleBack();
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
        <Button variant="contained" onClick={handleBack}>
          {t('details.actions.backToResults', { ns: 'dashboard' })}
        </Button>
      </Box>
    );
  }

  if (!resultDetails) {
    return (
      <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
        <Typography variant="h6" color="error">
          {t('details.resultNotFound', { ns: 'dashboard' })}
        </Typography>
        <Button variant="contained" onClick={handleBack} sx={{ mt: 2 }}>
          {t('details.actions.backToResults', { ns: 'dashboard' })}
        </Button>
      </Box>
    );
  }

  const titleText = getRoleTitleForLocale(resultDetails.title, currentLang);
  const occupationColor = getCategoryColors('occupation').accent;
  const seniorityLabel = formatSeniorityChipLabel(resultDetails.seniority);
  const backLabel = t('details.actions.backToResults', { ns: 'dashboard' });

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
              label={t('careerPuzzle.categories.occupation', { ns: 'dashboard' })}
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
              stepDetails={resultDetails}
              simulationScopeId={
                resultDetails?.simulationId ||
                loadSimulationDetailContext().savedSimulationId ||
                'local'
              }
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
              {t('simulation.evaluationFlow.actions.planPath', { ns: 'dashboard' })}
            </Button>
            <Button
              variant="outlined"
              color="error"
              size="small"
              startIcon={<RemoveCircleOutlineIcon sx={{ fontSize: '1rem' }} />}
              onClick={() => setRemoveConfirmOpen(true)}
              sx={PATH_ACTION_BTN_SX}
            >
              {t('simulation.addToPuzzleJob.remove', { ns: 'dashboard' })}
            </Button>
          </Box>
        </Box>
      </Paper>
      <Dialog
        open={removeConfirmOpen}
        onClose={() => setRemoveConfirmOpen(false)}
        aria-labelledby="role-detail-remove-title"
      >
        <DialogTitle id="role-detail-remove-title">
          {t('simulation.addToPuzzleJob.removeDialog.title', { ns: 'dashboard' })}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {titleText
              ? t('simulation.addToPuzzleJob.removeDialog.message', { ns: 'dashboard', title: titleText })
              : t('simulation.addToPuzzleJob.removeDialog.messageFallback', { ns: 'dashboard' })}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRemoveConfirmOpen(false)} variant="outlined" color="primary">
            {t('simulation.addToPuzzleJob.removeDialog.cancel', { ns: 'dashboard' })}
          </Button>
          <Button onClick={confirmRemove} variant="contained" color="error">
            {t('simulation.addToPuzzleJob.removeDialog.confirm', { ns: 'dashboard' })}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SimulationResultDetails; 