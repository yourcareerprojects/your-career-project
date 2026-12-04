import { useEffect } from 'react';
import { Box, Button, Alert, CircularProgress, Paper } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import PageHeader from '../common/PageHeader';
import CatalogItemDetail from '../careerPuzzle/CatalogItemDetail';
import { useCatalogDetailQuery } from '../../hooks/useCatalogSearch';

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

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [entityType, entityId]);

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

  return (
    <Box sx={{ maxWidth: 900, mx: 'auto' }}>
      <Button startIcon={<ArrowBack />} onClick={handleBack} sx={{ mb: 1 }}>
        {t('roleSearch.actions.backToExplore')}
      </Button>
      <PageHeader
        title={item.title}
        description={t(`roleSearch.typeSingular.${entityType}`)}
      />
      <Paper sx={{ p: 3 }}>
        <CatalogItemDetail item={item} />
      </Paper>
    </Box>
  );
};

export default ExploreCatalogDetail;
