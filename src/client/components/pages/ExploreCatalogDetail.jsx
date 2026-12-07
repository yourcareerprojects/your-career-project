import { Box, Button, Alert, CircularProgress, Paper, Typography } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import CatalogItemDetail from '../careerPuzzle/CatalogItemDetail';
import { degreeLevelLabel, titleWithDegree } from '../careerPuzzle/studyProgramTitle';
import { useCatalogDetailQuery } from '../../hooks/useCatalogSearch';
import { useScrollDocumentToTop } from '../../utils/scrollDocumentToTop';

const EXPLORE_ROLES_PATH = '/explore-roles';

/**
 * Read-only page for a school form, apprenticeship, or study program opened from Explore.
 * @param {{ entityType: 'schoolform'|'apprenticeship'|'studyProgram' }} props
 */
const ExploreCatalogDetail = ({ entityType }) => {
  const { t } = useTranslation('dashboard');
  const { entityId: entityIdParam } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const entityId = decodeURIComponent(entityIdParam || '');
  const detailQuery = useCatalogDetailQuery(entityType, entityId);
  useScrollDocumentToTop(`${entityType}:${entityId}`, !detailQuery.isLoading);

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

  if (detailQuery.isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (detailQuery.isError || !detailQuery.data) {
    const notFound = /not found/i.test(detailQuery.error?.message || '');
    return (
      <Box sx={{ maxWidth: 800, mx: 'auto', p: 3 }}>
        <Alert severity="error" sx={{ mb: 3 }}>
          {notFound || !detailQuery.error
            ? t('roleSearch.errors.itemNotFound')
            : t('roleSearch.errors.itemLoadFailed')}
        </Alert>
        <Button variant="contained" startIcon={<ArrowBack />} onClick={handleBack}>
          {t('roleSearch.actions.backToExplore')}
        </Button>
      </Box>
    );
  }

  const item = detailQuery.data;
  const degreeLabel = entityType === 'studyProgram' ? degreeLevelLabel(t, item.degreeLevel) : '';
  const titleText = titleWithDegree(item.title, degreeLabel);
  const backLabel = t('roleSearch.actions.backToExplore');

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto' }}>
      <Box sx={{ mb: 1 }}>
        <Button startIcon={<ArrowBack />} onClick={handleBack} aria-label={backLabel}>
          {backLabel}
        </Button>
      </Box>
      <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 2, wordBreak: 'break-word' }}>
        {titleText}
      </Typography>
      <Paper sx={{ p: 3 }}>
        <CatalogItemDetail item={item} />
      </Paper>
    </Box>
  );
};

export default ExploreCatalogDetail;
