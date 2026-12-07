import React, { useEffect, useMemo, useState } from 'react';
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  IconButton,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import { useTranslation } from 'react-i18next';
import { readPathEndpoint } from '../../../constants/catalogEndpoint';
import {
  attainableQualifications,
  implicitOrientation,
  orientationChoices,
  orientationLabel,
} from '../../../constants/studyCredentials';
import { fosDirectEntry } from '../../../constants/apprenticeshipFields';
import { localizedPuzzleText } from '../../hooks/useCareerPuzzleQueries';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import { useDebounce } from '../../hooks/useDebounce';
import { useOccupationSearch } from '../../hooks/useOccupationSearch';
import { lookupCatalogItem, useCatalogSearch } from '../../hooks/useCatalogSearch';

const LABEL_SX = {
  color: '#950202',
  fontWeight: 600,
  mb: 1,
  lineHeight: 1.35,
};

const FIELD_GAP = 2.5;

const FOOTER_BUTTON_SX = {
  whiteSpace: 'nowrap',
  flexShrink: 0,
  minWidth: 0,
  px: { xs: 1.25, sm: 2 },
};

const CATALOG_KINDS = ['schoolform', 'apprenticeship', 'studyProgram', 'role'];

function buildMonthOptions(t) {
  return Array.from({ length: 12 }, (_, index) => {
    const month = index + 1;
    return {
      value: String(month),
      label: t(`careerPuzzle.editDialog.months.${month}`),
    };
  });
}

function buildYearOptions() {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let year = currentYear + 3; year >= 1950; year -= 1) {
    years.push(String(year));
  }
  return years;
}

function catalogKindFromNode(node) {
  const endpoint = readPathEndpoint(node);
  if (CATALOG_KINDS.includes(endpoint.entityType)) return endpoint.entityType;
  const category = node?.snapshot?.category || node?.piece?.category || '';
  if (category === 'school' || category === 'further_education') return 'schoolform';
  if (category === 'apprenticeship') return 'apprenticeship';
  if (category === 'university') return 'studyProgram';
  if (category === 'occupation') return 'role';
  return '';
}

function emptyForm() {
  return {
    catalogKind: '',
    qualification: '',
    orientation: '',
    includesFachabitur: false,
    endMonth: '',
    endYear: '',
  };
}

function initialFormFromNode(node) {
  if (!node) return emptyForm();
  const endDate = node?.snapshot?.endDate || null;
  const month =
    endDate?.month != null && endDate?.month !== ''
      ? String(endDate.month)
      : '';
  const year =
    endDate?.year != null && endDate?.year !== ''
      ? String(endDate.year)
      : '';
  const credential = node?.snapshot?.credential || {};
  return {
    catalogKind: catalogKindFromNode(node),
    qualification: credential.qualification || '',
    orientation: credential.orientation || '',
    includesFachabitur: Boolean(credential.includesFachabitur),
    endMonth: month,
    endYear: year,
  };
}

function itemKey(item) {
  if (!item?.entityType || !item?.entityId) return '';
  return `${item.entityType}:${item.entityId}`;
}

function optionLabel(option, t) {
  const title = option?.title || '';
  if (option?.entityType === 'studyProgram' && option?.degreeLevel) {
    const degree = t(`careerPuzzle.editDialog.degreeLevels.${option.degreeLevel}`, {
      defaultValue: String(option.degreeLevel),
    });
    return title ? `${title} (${degree})` : degree;
  }
  return title;
}

/**
 * Create or edit a locked profile step. The step must be a catalog item:
 * school, apprenticeship, study program, or role.
 * @param {{
 *   open: boolean,
 *   node?: object|null,
 *   mode?: 'edit'|'create',
 *   saving?: boolean,
 *   canDelete?: boolean,
 *   deleting?: boolean,
 *   excludedItemKeys?: string[],
 *   fieldContext?: object|null,
 *   onClose: () => void,
 *   onSave: (payload: {
 *     category: string,
 *     title: string,
 *     shortDescription: string,
 *     endDate: {month: number, year: number}|null,
 *     endpoint: { entityType: string, entityId: string },
 *     credential: { qualification: string, orientation: string|null }|null,
 *   }) => void|Promise<void>,
 *   onDelete?: () => void,
 * }} props
 */
export default function PuzzlePieceEditDialog({
  open,
  node = null,
  mode = 'edit',
  saving = false,
  canDelete = false,
  deleting = false,
  excludedItemKeys = [],
  fieldContext = null,
  onClose,
  onSave,
  onDelete,
}) {
  const { t } = useTranslation(['dashboard', 'onboarding']);
  const lang = baseUILanguage();
  const isCreate = mode === 'create';
  const [form, setForm] = useState(() =>
    isCreate ? emptyForm() : initialFormFromNode(node)
  );
  const [fieldErrors, setFieldErrors] = useState({});
  const [query, setQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [detail, setDetail] = useState(null);
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [previousTitle, setPreviousTitle] = useState('');

  const monthOptions = useMemo(() => buildMonthOptions(t), [t]);
  const yearOptions = useMemo(() => buildYearOptions(), []);
  const nodeKey = node?.instanceId || '';
  const isRole = form.catalogKind === 'role';
  const busy = saving || deleting || lookupLoading;
  const debouncedQuery = useDebounce(query, 300);
  const selectedType = selectedItem?.entityType || '';
  const selectedId = selectedItem?.entityId || '';
  const scopedContext = fieldContext && selectedId
    ? { ...fieldContext, formId: selectedId }
    : null;
  const qualificationOptions = detail?.entityType === 'schoolform'
    ? attainableQualifications(
      detail.qualifications || [],
      [],
      node?.snapshot?.credential?.qualification || '',
      scopedContext
    )
    : [];
  const orientationOptions = orientationChoices(selectedId, form.qualification, scopedContext);
  const fachabiturAddon = selectedId === 'school.fachschule'
    && (form.qualification === 'techniker' || form.qualification === 'staatlich_gepruefter_betriebswirt');
  const showFosEntry = Boolean(
    fieldContext?.known
    && fieldContext?.hasApprenticeship
    && selectedId === 'school.fachoberschule'
    && form.orientation
  );
  const orientationIsImplicit = Boolean(implicitOrientation(form.qualification));

  const roleSearchQuery = useOccupationSearch(debouncedQuery, {
    enabled: open && isRole && !selectedId,
    limit: 12,
  });
  const catalogSearchQuery = useCatalogSearch(form.catalogKind, debouncedQuery, {
    enabled: open && !isRole && Boolean(form.catalogKind) && !selectedId,
    limit: 12,
  });

  const excludedKeys = useMemo(
    () => new Set(excludedItemKeys.filter(Boolean)),
    [excludedItemKeys]
  );
  const options = useMemo(() => {
    const listed = isRole
      ? (roleSearchQuery.data || []).map((role) => ({
          entityType: 'role',
          entityId: role.escoId,
          title: role.title,
          degreeLevel: null,
          puzzleCategory: 'occupation',
        }))
      : (catalogSearchQuery.data || []);
    return listed.filter((item) => !excludedKeys.has(itemKey(item)));
  }, [isRole, roleSearchQuery.data, catalogSearchQuery.data, excludedKeys]);

  const searchFetching = isRole
    ? roleSearchQuery.isFetching
    : catalogSearchQuery.isFetching;

  useEffect(() => {
    if (!open) return;
    const nextForm = isCreate ? emptyForm() : initialFormFromNode(node);
    setForm(nextForm);
    setFieldErrors({});
    setLookupError('');
    setDetail(null);
    setLookupLoading(false);
    const endpoint = readPathEndpoint(node);
    const title = localizedPuzzleText(node?.snapshot?.title, lang);
    if (!isCreate && endpoint.entityType && endpoint.entityId) {
      setSelectedItem({
        entityType: endpoint.entityType,
        entityId: endpoint.entityId,
        title,
        degreeLevel: null,
      });
      setQuery(title);
      setPreviousTitle('');
    } else {
      setSelectedItem(null);
      setQuery('');
      setPreviousTitle(!isCreate && title ? title : '');
    }
  }, [open, nodeKey, lang, node, isCreate]);

  useEffect(() => {
    if (!open || !selectedType || !selectedId) {
      setDetail(null);
      setLookupLoading(false);
      return undefined;
    }
    let cancelled = false;
    setLookupLoading(true);
    setLookupError('');
    setDetail(null);
    lookupCatalogItem(selectedType, selectedId, lang)
      .then((item) => {
        if (cancelled) return;
        setDetail(item);
        setSelectedItem((current) => {
          if (!current || current.entityType !== item.entityType || current.entityId !== item.entityId) {
            return current;
          }
          if (
            current.title === item.displayTitle &&
            current.degreeLevel === item.degreeLevel
          ) {
            return current;
          }
          return {
            ...current,
            title: item.displayTitle,
            degreeLevel: item.degreeLevel,
            puzzleCategory: item.puzzleCategory,
          };
        });
        setQuery(optionLabel({
          entityType: item.entityType,
          title: item.displayTitle,
          degreeLevel: item.degreeLevel,
        }, t));
      })
      .catch(() => {
        if (cancelled) return;
        setDetail(null);
        setLookupError(t('careerPuzzle.editDialog.errors.catalogLookupFailed'));
      })
      .finally(() => {
        if (!cancelled) setLookupLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [open, selectedType, selectedId, lang, t]);

  useEffect(() => {
    if (!open || detail?.entityType !== 'schoolform' || detail.entityId !== selectedId) return;
    const options = attainableQualifications(
      detail.qualifications || [],
      [],
      node?.snapshot?.credential?.qualification || '',
      fieldContext ? { ...fieldContext, formId: detail.entityId } : null
    );
    setForm((prev) => {
      const stillValid = options.includes(prev.qualification);
      const qualification = stillValid
        ? prev.qualification
        : (options.length === 1 ? options[0] : '');
      const choices = orientationChoices(
        detail.entityId,
        qualification,
        fieldContext ? { ...fieldContext, formId: detail.entityId } : null
      );
      const implicit = implicitOrientation(qualification);
      let orientation = prev.orientation;
      if (implicit) orientation = implicit;
      else if (!choices.includes(orientation)) orientation = '';
      if (qualification === prev.qualification && orientation === prev.orientation) return prev;
      return { ...prev, qualification, orientation };
    });
  }, [open, detail, selectedId, fieldContext, node]);

  const handleKindChange = (event) => {
    const catalogKind = event.target.value;
    setForm((prev) => ({
      ...prev,
      catalogKind,
      qualification: '',
      orientation: '',
      includesFachabitur: false,
    }));
    setSelectedItem(null);
    setDetail(null);
    setQuery('');
    setLookupError('');
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.catalogKind;
      delete next.catalogItem;
      return next;
    });
  };

  const handleDateChange = (field) => (event) => {
    const value = event.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    setFieldErrors((prev) => {
      if (!prev.endDate) return prev;
      const next = { ...prev };
      delete next.endDate;
      return next;
    });
  };

  const handleInputChange = (_event, value, reason) => {
    // Typing replaces the current selection. Autocomplete then emits a reset
    // with an empty string, which would drop the character just typed.
    if (reason === 'reset' && value === '') return;
    setQuery(value);
    if (reason === 'input' || reason === 'clear') {
      setSelectedItem(null);
      setDetail(null);
      setLookupError('');
    }
  };

  const handleQualificationChange = (event) => {
    const qualification = event.target.value;
    const implicit = implicitOrientation(qualification);
    const choices = orientationChoices(selectedId, qualification, scopedContext);
    setForm((prev) => ({
      ...prev,
      qualification,
      orientation: implicit || (choices.includes(prev.orientation) ? prev.orientation : ''),
    }));
    setFieldErrors((prev) => {
      if (!prev.qualification && !prev.orientation) return prev;
      const next = { ...prev };
      delete next.qualification;
      delete next.orientation;
      return next;
    });
  };

  const handleOrientationChange = (event) => {
    const orientation = event.target.value;
    setForm((prev) => ({ ...prev, orientation }));
    setFieldErrors((prev) => {
      if (!prev.orientation) return prev;
      const next = { ...prev };
      delete next.orientation;
      return next;
    });
  };

  const handleSelect = (_event, value) => {
    setSelectedItem(value);
    setForm((prev) => ({
      ...prev,
      qualification: '',
      orientation: '',
      includesFachabitur: false,
    }));
    setLookupError('');
    setFieldErrors((prev) => {
      if (!prev.catalogItem) return prev;
      const next = { ...prev };
      delete next.catalogItem;
      return next;
    });
  };

  const validate = () => {
    const errs = {};
    if (!form.catalogKind) {
      errs.catalogKind = t('careerPuzzle.editDialog.errors.categoryRequired');
    }
    if (
      !selectedItem ||
      !detail ||
      detail.entityType !== selectedItem.entityType ||
      detail.entityId !== selectedItem.entityId
    ) {
      errs.catalogItem = t('careerPuzzle.editDialog.errors.catalogRequired');
    }
    const hasMonth = Boolean(form.endMonth);
    const hasYear = Boolean(form.endYear);
    if (qualificationOptions.length && !form.qualification) {
      errs.qualification = t('careerPuzzle.editDialog.errors.qualificationRequired');
    }
    if (orientationOptions.length && !orientationIsImplicit && !form.orientation) {
      errs.orientation = t('careerPuzzle.editDialog.errors.orientationRequired');
    }
    if (hasMonth !== hasYear) {
      errs.endDate = t('careerPuzzle.editDialog.errors.endDateIncomplete');
    }
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleClose = () => {
    if (busy) return;
    onClose?.();
  };

  const handleSave = async () => {
    if (busy || !validate()) return;
    const endDate =
      form.endMonth && form.endYear
        ? { month: Number(form.endMonth), year: Number(form.endYear) }
        : null;

    await onSave?.({
      category: detail.puzzleCategory,
      title: detail.displayTitle,
      shortDescription: detail.displayDescription,
      endDate,
      endpoint: {
        entityType: detail.entityType,
        entityId: detail.entityId,
      },
      credential: detail.entityType === 'schoolform'
        ? {
            qualification: form.qualification,
            orientation: form.orientation || null,
            includesFachabitur: fachabiturAddon && form.includesFachabitur,
          }
        : null,
    });
  };

  const handleDelete = () => {
    if (busy || !canDelete || !onDelete) return;
    onDelete();
  };

  const canSave = Boolean(
    form.catalogKind &&
    selectedItem &&
    detail &&
    detail.entityType === selectedItem.entityType &&
    detail.entityId === selectedItem.entityId &&
    !lookupError
  );

  const searchError = (isRole ? roleSearchQuery.error : catalogSearchQuery.error)?.message;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          width: { xs: 'calc(100% - 16px)', sm: 'calc(100% - 64px)' },
          m: { xs: 1, sm: 4 },
          maxHeight: { xs: 'calc(100% - 16px)', sm: 'calc(100% - 64px)' },
        },
      }}
    >
      <DialogTitle
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          pr: 1,
        }}
      >
        {isCreate
          ? t('careerPuzzle.editDialog.createTitle')
          : t('careerPuzzle.editDialog.title')}
        <IconButton
          onClick={handleClose}
          disabled={busy}
          aria-label={t('careerPuzzle.editDialog.closeAria')}
          size="small"
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>
      <DialogContent dividers>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: FIELD_GAP, pt: 0.5 }}>
          <Box>
            <Typography variant="body1" component="label" htmlFor="puzzle-edit-category" sx={LABEL_SX}>
              {t('careerPuzzle.editDialog.categoryLabel')}
            </Typography>
            <TextField
              id="puzzle-edit-category"
              select
              fullWidth
              hiddenLabel
              value={form.catalogKind}
              onChange={handleKindChange}
              disabled={busy}
              error={Boolean(fieldErrors.catalogKind)}
              helperText={fieldErrors.catalogKind || undefined}
              SelectProps={{ displayEmpty: true }}
            >
              {CATALOG_KINDS.map((kind) => (
                <MenuItem key={kind} value={kind}>
                  {t(`careerPuzzle.editDialog.catalogKinds.${kind}`)}
                </MenuItem>
              ))}
            </TextField>
          </Box>

          <Box>
            <Typography
              variant="body1"
              component="label"
              htmlFor="puzzle-edit-catalog-search"
              sx={LABEL_SX}
            >
              {t('careerPuzzle.editDialog.catalogSearchLabel')}
            </Typography>
            {previousTitle && !selectedItem ? (
              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                {t('careerPuzzle.editDialog.previousTitleHint', { title: previousTitle })}
              </Typography>
            ) : null}
            <Autocomplete
              id="puzzle-edit-catalog-search"
              key={form.catalogKind || 'none'}
              options={options}
              value={selectedItem}
              inputValue={query}
              onInputChange={handleInputChange}
              onChange={handleSelect}
              getOptionLabel={(option) => optionLabel(option, t)}
              isOptionEqualToValue={(option, value) => itemKey(option) === itemKey(value)}
              filterOptions={(listed) => listed}
              loading={searchFetching || lookupLoading}
              disabled={busy || !form.catalogKind}
              noOptionsText={
                debouncedQuery.trim().length < 2
                  ? t('careerPuzzle.editDialog.catalogSearchMinLength')
                  : t('careerPuzzle.editDialog.catalogSearchEmpty')
              }
              renderInput={(params) => (
                <TextField
                  {...params}
                  hiddenLabel
                  placeholder={t('careerPuzzle.editDialog.catalogSearchPlaceholder')}
                  error={Boolean(fieldErrors.catalogItem || lookupError)}
                  helperText={fieldErrors.catalogItem || lookupError || searchError || undefined}
                  InputProps={{
                    ...params.InputProps,
                    startAdornment: (
                      <>
                        <SearchIcon color="action" sx={{ ml: 0.5, mr: 0.5 }} />
                        {params.InputProps.startAdornment}
                      </>
                    ),
                    endAdornment: (
                      <>
                        {searchFetching || lookupLoading ? (
                          <CircularProgress color="inherit" size={18} />
                        ) : null}
                        {params.InputProps.endAdornment}
                      </>
                    ),
                  }}
                />
              )}
            />
          </Box>

          {qualificationOptions.length ? (
            <Box>
              <Typography variant="body1" component="div" sx={LABEL_SX}>
                {t('careerPuzzle.editDialog.qualificationLabel')}
              </Typography>
              <TextField
                select
                fullWidth
                hiddenLabel
                value={form.qualification}
                onChange={handleQualificationChange}
                disabled={busy}
                error={Boolean(fieldErrors.qualification)}
                helperText={fieldErrors.qualification || undefined}
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" sx={{ display: 'none' }} />
                {qualificationOptions.map((qualification) => (
                  <MenuItem key={qualification} value={qualification}>
                    {t(`profilePage.seniorityForm.options.highestDegree.${qualification}`, {
                      ns: 'onboarding',
                      defaultValue: qualification,
                    })}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          ) : null}

          {orientationOptions.length && !orientationIsImplicit ? (
            <Box>
              <Typography variant="body1" component="div" sx={LABEL_SX}>
                {t('careerPuzzle.editDialog.orientationLabel')}
              </Typography>
              <TextField
                select
                fullWidth
                hiddenLabel
                value={form.orientation}
                onChange={handleOrientationChange}
                disabled={busy || !form.qualification}
                error={Boolean(fieldErrors.orientation)}
                helperText={fieldErrors.orientation || undefined}
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" sx={{ display: 'none' }} />
                {orientationOptions.map((orientation) => (
                  <MenuItem key={orientation} value={orientation}>
                    {orientationLabel(orientation, lang)}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          ) : null}

          {fachabiturAddon ? (
            <FormControlLabel
              control={(
                <Checkbox
                  checked={Boolean(form.includesFachabitur)}
                  onChange={(event) => setForm((prev) => ({
                    ...prev,
                    includesFachabitur: event.target.checked,
                  }))}
                  disabled={busy}
                />
              )}
              label={t('careerPuzzle.credentialDialog.fachabiturAddon')}
            />
          ) : null}
          {showFosEntry ? (
            <Typography variant="body2" color="text.secondary">
              {fosDirectEntry(form.orientation, fieldContext)
                ? t('careerPuzzle.credentialDialog.fosDirect')
                : t('careerPuzzle.credentialDialog.fosInternship')}
            </Typography>
          ) : null}

          {detail?.displayDescription ? (
            <Box>
              <Typography variant="body1" component="div" sx={LABEL_SX}>
                {t('careerPuzzle.editDialog.descriptionLabel')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {detail.displayDescription}
              </Typography>
            </Box>
          ) : null}

          <Box>
            <Typography variant="body1" component="div" sx={LABEL_SX}>
              {t('careerPuzzle.editDialog.endDateLabel')}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
              {t('careerPuzzle.editDialog.endDateHint')}
            </Typography>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                gap: 1.5,
              }}
            >
              <TextField
                select
                fullWidth
                hiddenLabel
                value={form.endMonth}
                onChange={handleDateChange('endMonth')}
                disabled={busy}
                error={Boolean(fieldErrors.endDate)}
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" sx={{ display: 'none' }} />
                {monthOptions.map((opt) => (
                  <MenuItem key={opt.value} value={opt.value}>
                    {opt.label}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                select
                fullWidth
                hiddenLabel
                value={form.endYear}
                onChange={handleDateChange('endYear')}
                disabled={busy}
                error={Boolean(fieldErrors.endDate)}
                helperText={fieldErrors.endDate || undefined}
                SelectProps={{ displayEmpty: true }}
              >
                <MenuItem value="" sx={{ display: 'none' }} />
                {yearOptions.map((year) => (
                  <MenuItem key={year} value={year}>
                    {year}
                  </MenuItem>
                ))}
              </TextField>
            </Box>
          </Box>
        </Box>
      </DialogContent>
      <DialogActions
        sx={{
          px: { xs: 1.5, sm: 3 },
          py: { xs: 1.5, sm: 2 },
          flexWrap: 'nowrap',
          alignItems: 'center',
          justifyContent: canDelete ? 'space-between' : 'flex-end',
          gap: 1,
          '& > :not(:first-of-type)': { ml: 0 },
        }}
      >
        {canDelete ? (
          <Button
            color="error"
            onClick={handleDelete}
            disabled={busy}
            sx={FOOTER_BUTTON_SX}
          >
            {t('careerPuzzle.editDialog.delete')}
          </Button>
        ) : null}
        <Box sx={{ display: 'flex', flexWrap: 'nowrap', gap: 1, ml: canDelete ? 'auto' : 0 }}>
          <Button onClick={handleClose} disabled={busy} sx={FOOTER_BUTTON_SX}>
            {t('profilePage.actions.cancel', { ns: 'onboarding' })}
          </Button>
          <Button
            onClick={handleSave}
            variant="contained"
            color="primary"
            disabled={busy || !canSave}
            sx={FOOTER_BUTTON_SX}
          >
            {saving ? (
              <CircularProgress size={20} />
            ) : (
              t('profilePage.actions.save', { ns: 'onboarding' })
            )}
          </Button>
        </Box>
      </DialogActions>
    </Dialog>
  );
}
