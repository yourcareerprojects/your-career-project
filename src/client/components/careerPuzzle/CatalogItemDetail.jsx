import React from 'react';
import { Box, Chip, Divider, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import IndustrySectorChip from '../profile/IndustrySectorChip';
import { baseUILanguage } from '../../hooks/useProfileQueries';
import { WRAP_CHIP_LABEL_SX } from '../../constants/iconChipStyles';
import { RoleDescriptionContent } from '../common/CareerStepRoleSections';

function BulletList({ lines }) {
  if (!lines?.length) return null;
  return (
    <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
      {lines.map((line, index) => (
        <Box component="li" key={`${line}-${index}`} sx={{ mb: 0.5 }}>
          <Typography variant="body2">{line}</Typography>
        </Box>
      ))}
    </Box>
  );
}

function ChipRow({ children }) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
      {children}
    </Box>
  );
}

const MONTHS_PER_SEMESTER = 6;

function yearMonthLabel(t, totalMonths) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  const parts = [];
  if (years > 0) parts.push(t('careerPuzzle.catalogDetail.years', { count: years }));
  if (months > 0) parts.push(t('careerPuzzle.catalogDetail.months', { count: months }));
  return parts.join(' ');
}

/**
 * Apprenticeships are stored in months. Study programs are stored in semesters.
 * A semester is half a year. The stored count stays in brackets.
 */
function formatCatalogDuration(t, item) {
  if (!item || item.entityType === 'schoolform') return '';

  if (item.durationMonths) {
    const original = t('careerPuzzle.catalogDetail.months', { count: item.durationMonths });
    const duration = yearMonthLabel(t, item.durationMonths);
    if (!duration || duration === original) return original;
    return t('careerPuzzle.catalogDetail.durationWithOriginal', { duration, original });
  }

  if (item.standardSemesters) {
    const original = t('careerPuzzle.catalogDetail.semesters', { count: item.standardSemesters });
    const duration = yearMonthLabel(t, item.standardSemesters * MONTHS_PER_SEMESTER);
    if (!duration) return original;
    return t('careerPuzzle.catalogDetail.durationWithOriginal', { duration, original });
  }

  return '';
}

function FactStack({ facts }) {
  const visible = facts.filter(Boolean);
  return visible.map((fact, index) => (
    <Box key={fact.key} sx={{ mb: index === visible.length - 1 ? 0 : 3 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        {fact.title}
      </Typography>
      {fact.content}
    </Box>
  ));
}

/**
 * Detail body for a school form, apprenticeship, or study program.
 * School forms and study programs separate the areas with a line and omit
 * section titles. Apprenticeships omit section titles and keep a line only
 * under the description.
 * @param {{ item: object }} props
 */
export default function CatalogItemDetail({ item }) {
  const { t } = useTranslation(['dashboard', 'onboarding']);
  const lang = baseUILanguage();
  if (!item) return null;

  const categoryLabel =
    item.puzzleCategory && item.entityType !== 'apprenticeship'
      ? t(`careerPuzzle.categories.${item.puzzleCategory}`, {
          defaultValue: String(item.puzzleCategory).replace(/_/g, ' '),
        })
      : '';
  const schoolCategoryLabel = item.schoolCategory
    ? t(`careerPuzzle.catalogDetail.schoolCategories.${item.schoolCategory}`, {
        defaultValue: item.schoolCategory,
      })
    : '';
  const degreeLabel = item.degreeLevel
    ? t(`careerPuzzle.editDialog.degreeLevels.${item.degreeLevel}`, {
        defaultValue: item.degreeLevel,
      })
    : '';
  const entryLabels = (item.entryLevels || []).map((level) =>
    t(`careerPuzzle.catalogDetail.entryLevels.${level}`, { defaultValue: level })
  );
  const qualificationLabels = (item.qualifications || []).map((value) =>
    t(`profilePage.seniorityForm.options.highestDegree.${value}`, {
      ns: 'onboarding',
      defaultValue: value,
    })
  );
  const checkLabels = (item.checks || []).map((check) =>
    t(`careerPuzzle.catalogDetail.checksList.${check}`, { defaultValue: check })
  );
  const duration = formatCatalogDuration(t, item);
  const isApprenticeship = item.entityType === 'apprenticeship';

  const hasMeta = Boolean(categoryLabel || schoolCategoryLabel || degreeLabel);
  const overviewFacts = [
    item.highlights?.length
      ? {
          key: 'highlights',
          title: t('careerPuzzle.catalogDetail.highlights'),
          content: <BulletList lines={item.highlights} />,
        }
      : null,
    duration
      ? {
          key: 'duration',
          title: t('careerPuzzle.catalogDetail.duration'),
          content: <Typography variant="body2">{duration}</Typography>,
        }
      : null,
    item.usualCourse
      ? {
          key: 'usualCourse',
          title: t('careerPuzzle.catalogDetail.usualCourse'),
          content: <Typography variant="body2">{item.usualCourse}</Typography>,
        }
      : null,
    item.specialities?.length
      ? {
          key: 'specialities',
          title: t('careerPuzzle.catalogDetail.specialities'),
          content: <BulletList lines={item.specialities} />,
        }
      : null,
    item.domain
      ? {
          key: 'field',
          title: t('careerPuzzle.catalogDetail.field'),
          content: <IndustrySectorChip value={item.domain} lang={lang} size="small" />,
        }
      : null,
  ].filter(Boolean);

  const requirementFacts = [
    entryLabels.length
      ? {
          key: 'entry',
          title: t('careerPuzzle.catalogDetail.entry'),
          content: (
            <ChipRow>
              {entryLabels.map((label) => (
                <Chip key={label} label={label} variant="outlined" sx={WRAP_CHIP_LABEL_SX} />
              ))}
            </ChipRow>
          ),
        }
      : null,
    item.entryRequirement
      ? {
          key: 'entryRequirement',
          title: t('careerPuzzle.catalogDetail.entryRequirement'),
          content: <Typography variant="body2">{item.entryRequirement}</Typography>,
        }
      : null,
    qualificationLabels.length
      ? {
          key: 'qualifications',
          title: t('careerPuzzle.catalogDetail.qualifications'),
          content: (
            <ChipRow>
              {qualificationLabels.map((label) => (
                <Chip
                  key={label}
                  label={label}
                  variant="outlined"
                  size="small"
                  sx={WRAP_CHIP_LABEL_SX}
                />
              ))}
            </ChipRow>
          ),
        }
      : null,
    item.routes?.length
      ? {
          key: 'routes',
          title: t('careerPuzzle.catalogDetail.routes'),
          content: <BulletList lines={item.routes} />,
        }
      : null,
    checkLabels.length
      ? {
          key: 'checks',
          title: t('careerPuzzle.catalogDetail.checks'),
          content: (
            <ChipRow>
              {checkLabels.map((label) => (
                <Chip
                  key={label}
                  label={label}
                  variant="outlined"
                  size="small"
                  sx={WRAP_CHIP_LABEL_SX}
                />
              ))}
            </ChipRow>
          ),
        }
      : null,
  ].filter(Boolean);
  const showOverview = hasMeta || overviewFacts.length > 0;
  const showRequirements = requirementFacts.length > 0;
  const apprenticeshipFacts = isApprenticeship
    ? [
        ...overviewFacts.filter((fact) => fact.key !== 'field'),
        ...requirementFacts,
        ...overviewFacts.filter((fact) => fact.key === 'field'),
      ]
    : [];

  const sections = [
    item.description
      ? {
          key: 'about',
          node: (
            <RoleDescriptionContent
              description={item.description}
              variant="body2"
              firstParagraphWeight={600}
              color="text.secondary"
            />
          ),
        }
      : null,
    isApprenticeship && apprenticeshipFacts.length > 0
      ? {
          key: 'facts',
          node: <FactStack facts={apprenticeshipFacts} />,
        }
      : null,
    !isApprenticeship && showOverview
      ? {
          key: 'overview',
          node: (
            <>
              {hasMeta ? (
                <ChipRow>
                  {categoryLabel ? (
                    <Chip
                      label={categoryLabel}
                      color="primary"
                      sx={{ fontWeight: 600, ...WRAP_CHIP_LABEL_SX }}
                    />
                  ) : null}
                  {schoolCategoryLabel ? (
                    <Chip label={schoolCategoryLabel} variant="outlined" sx={WRAP_CHIP_LABEL_SX} />
                  ) : null}
                  {degreeLabel ? (
                    <Chip label={degreeLabel} variant="outlined" sx={WRAP_CHIP_LABEL_SX} />
                  ) : null}
                </ChipRow>
              ) : null}
              {overviewFacts.length > 0 ? (
                <Box sx={{ mt: hasMeta ? 3 : 0 }}>
                  <FactStack facts={overviewFacts} />
                </Box>
              ) : null}
            </>
          ),
        }
      : null,
    !isApprenticeship && showRequirements
      ? {
          key: 'requirements',
          node: <FactStack facts={requirementFacts} />,
        }
      : null,
  ].filter(Boolean);

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', mt: 1 }}>
      {sections.map((section, index) => (
        <React.Fragment key={section.key}>
          {index > 0 ? <Divider sx={{ my: 3 }} /> : null}
          {section.node}
        </React.Fragment>
      ))}
    </Box>
  );
}
