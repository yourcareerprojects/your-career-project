import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Chip,
  Button,
  Tooltip,
  CircularProgress,
  Divider,
} from '@mui/material';
import { Insights, School, Work } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';
import { getRequiredSkillLabels, getOptionalSkillLabels } from '../../utils/requiredSkillsUtils';
import { mergeResponsibilityTranslations } from '../../utils/mergeResponsibilityTranslations';
import localizedContentService from '../../utils/localizedContentService';
import { WRAP_CHIP_LABEL_SX } from '../../constants/iconChipStyles';
import { getLocalizedAltTitles, getLocalizedHiddenTitles } from '../../utils/roleTitleDisplay';
import { splitDescriptionIntoParagraphs } from '../../utils/splitDescriptionIntoParagraphs';
import { useRoleFitExplanation } from '../../hooks/useRoleFitExplanation';
import IndustrySectorChip from '../profile/IndustrySectorChip';
import { UNASSIGNED_ROLE_DOMAIN } from '../../../constants/industries';

export const MAX_VISIBLE_REQUIRED_SKILLS = 5;
export const MAX_VISIBLE_ALT_TITLES = 5;
export const MAX_VISIBLE_OPTIONAL_SKILLS = 5;

function readSkillDomainItems(stepDetails) {
  const raw = Array.isArray(stepDetails?.skillDomains)
    ? stepDetails.skillDomains
    : Array.isArray(stepDetails?.skillDomains?.skill_domains)
      ? stepDetails.skillDomains.skill_domains
      : [];
  return [...raw];
}

function SkillDomainsSection({ items, visibleItems, unfolded, showAll, onToggle, t, sx }) {
  if (!items.length) return null;
  return (
    <Box sx={sx}>
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        {t('details.roleSections.skillDomains')}
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {visibleItems.map((domain, index) => (
          <Tooltip
            key={index}
            title={Array.isArray(domain.items) && domain.items.length > 0
              ? t('details.roleSections.includes', {
                items: domain.items.map((item) => item.label || item.key || '').filter(Boolean).join(', '),
              })
              : ''}
            arrow
          >
            <Chip
              label={domain.label || domain.domain}
              color="primary"
              variant="outlined"
              size="small"
              sx={WRAP_CHIP_LABEL_SX}
            />
          </Tooltip>
        ))}
      </Box>
      {onToggle ? (
        <Button size="small" onClick={onToggle} sx={{ mt: 1, textTransform: 'none' }}>
          {showAll ? t('details.roleSections.showLess') : t('details.roleSections.showMore')}
        </Button>
      ) : null}
    </Box>
  );
}

function AltTitlesSection({ titles, visibleTitles, showAll, onToggle, t, sx }) {
  if (!titles.length) return null;
  return (
    <Box sx={sx}>
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        {t('details.roleSections.alsoKnownAs')}
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {visibleTitles.map((title) => (
          <Chip key={title} label={title} variant="outlined" size="small" sx={WRAP_CHIP_LABEL_SX} />
        ))}
      </Box>
      {onToggle ? (
        <Button size="small" onClick={onToggle} sx={{ mt: 1, textTransform: 'none' }}>
          {showAll ? t('details.roleSections.showLess') : t('details.roleSections.showMore')}
        </Button>
      ) : null}
    </Box>
  );
}

export function formatSeniorityChipLabel(seniority) {
  if (!seniority?.seniority_label) return '';
  const level = typeof seniority.seniority_level === 'number'
    ? ` (Level ${seniority.seniority_level})`
    : '';
  return `${seniority.seniority_label}${level}`;
}

export const getSeniorityColor = (level) => {
  if (typeof level !== 'number') return 'default';
  if (level <= 1) return 'default';
  if (level <= 3) return 'info';
  if (level <= 5) return 'warning';
  return 'error';
};

/**
 * Role Insights card shared by role and simulation detail pages.
 * @param {object} props
 * @param {object} props.stepDetails — career step / result payload (seniority, keyResponsibilities, skillDomains)
 * @param {number|null} [props.maxVisibleSkillDomains] — if set, collapse skill domains with show more (simulation results)
 */
export function CareerStepRoleInsightsCard({
  stepDetails,
  maxVisibleSkillDomains = null,
  unfolded = false,
  plain = false,
  showTitle = true,
  showSeniority = true,
  showSkillDomains = true,
  showAltTitles = false,
  dividerAfter = false,
}) {
  const { t, i18n } = useTranslation('dashboard');
  const [showAllSkillDomains, setShowAllSkillDomains] = useState(unfolded);

  const activeLang = i18n.resolvedLanguage || i18n.language || 'en';

  const seniorityData = useMemo(() => stepDetails?.seniority || null, [stepDetails]);

  const responsibilities = useMemo(() => {
    const kr = stepDetails?.keyResponsibilities;
    const enList = Array.isArray(kr?.responsibilities) ? kr.responsibilities : [];
    const isDe = String(activeLang).toLowerCase().startsWith('de');
    const deNested = Array.isArray(kr?.responsibilitiesDe) ? kr.responsibilitiesDe : null;
    const deTop = Array.isArray(stepDetails?.keyResponsibilitiesDe) ? stepDetails.keyResponsibilitiesDe : null;
    const deList = deNested && deNested.length > 0 ? deNested : deTop && deTop.length > 0 ? deTop : [];
    if (isDe && deList.length > 0) {
      return mergeResponsibilityTranslations(enList, deList);
    }
    if (!Array.isArray(enList)) return [];
    return enList.filter(Boolean);
  }, [stepDetails, activeLang]);

  const skillDomainItems = useMemo(() => readSkillDomainItems(stepDetails), [stepDetails]);
  const altTitles = useMemo(
    () => getLocalizedAltTitles(stepDetails, activeLang),
    [stepDetails, activeLang]
  );
  const [showAllAltTitles, setShowAllAltTitles] = useState(unfolded);

  const hasRoleInsights =
    seniorityData ||
    responsibilities.length > 0 ||
    skillDomainItems.length > 0;

  const visibleSkillDomains =
    unfolded || maxVisibleSkillDomains == null || showAllSkillDomains
      ? skillDomainItems
      : skillDomainItems.slice(0, maxVisibleSkillDomains);
  const showSeniorityBlock = showSeniority && Boolean(seniorityData?.seniority_label);
  const hasResponsibilities = responsibilities.length > 0;
  const showSkillDomainsHere = showSkillDomains && skillDomainItems.length > 0;
  const showAltTitlesHere = showAltTitles && altTitles.length > 0;
  const hasFollowingSection = showSkillDomainsHere || showAltTitlesHere;
  if (!showSeniorityBlock && !hasResponsibilities && !hasFollowingSection && (showSeniority === false || hasRoleInsights)) {
    return null;
  }

  return (
    <>
    <RoleSectionShell plain={plain}>
        {showTitle ? (
          <RoleSectionTitle
            plain={plain}
            icon={<Insights sx={{ mr: 1, verticalAlign: 'middle' }} />}
          >
            {t('details.roleSections.roleInsights')}
          </RoleSectionTitle>
        ) : null}

        {!hasRoleInsights && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0 }}>
            {t('details.roleSections.noRoleInsights')}
          </Typography>
        )}

        {showSeniorityBlock ? (
          <Box sx={{ mb: hasResponsibilities || hasFollowingSection ? 3 : 0 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              {t('details.roleSections.seniority')}
            </Typography>
            <Chip
              label={formatSeniorityChipLabel(seniorityData)}
              color={getSeniorityColor(seniorityData.seniority_level)}
              sx={{ mb: 1, ...WRAP_CHIP_LABEL_SX }}
            />
          </Box>
        ) : null}

        {hasRoleInsights && responsibilities.length > 0 && (
          <Box sx={{ mb: hasFollowingSection ? 3 : 0 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              {t('details.roleSections.keyResponsibilities')}
            </Typography>
            <Box component="ul" sx={{ m: 0, pl: 2.5 }}>
              {responsibilities.map((resp, idx) => (
                <Box component="li" key={idx} sx={{ mb: 0.5 }}>
                  <Typography variant="body2">{resp}</Typography>
                </Box>
              ))}
            </Box>
          </Box>
        )}

        {showSkillDomainsHere ? (
          <SkillDomainsSection
            items={skillDomainItems}
            visibleItems={visibleSkillDomains}
            unfolded={unfolded}
            showAll={showAllSkillDomains}
            onToggle={
              !unfolded && maxVisibleSkillDomains != null && skillDomainItems.length > maxVisibleSkillDomains
                ? () => setShowAllSkillDomains((value) => !value)
                : null
            }
            t={t}
          />
        ) : null}
        {showAltTitlesHere ? (
          <AltTitlesSection
            titles={altTitles}
            visibleTitles={unfolded || showAllAltTitles ? altTitles : altTitles.slice(0, MAX_VISIBLE_ALT_TITLES)}
            showAll={showAllAltTitles}
            onToggle={
              !unfolded && altTitles.length > MAX_VISIBLE_ALT_TITLES
                ? () => setShowAllAltTitles((value) => !value)
                : null
            }
            t={t}
          />
        ) : null}
    </RoleSectionShell>
    {dividerAfter ? <Divider sx={{ my: 3 }} /> : null}
    </>
  );
}

/**
 * Role Details card shared by role and simulation detail pages.
 */
export function CareerStepRoleDetailsCard({
  stepDetails,
  unfolded = false,
  plain = false,
  showTitle = true,
  showAltTitles = true,
  showSkillDomains = false,
}) {
  const { t, i18n } = useTranslation('dashboard');
  const [showAllAltTitles, setShowAllAltTitles] = useState(unfolded);
  const [showAllHiddenTitles, setShowAllHiddenTitles] = useState(unfolded);
  const [showAllRequiredSkills, setShowAllRequiredSkills] = useState(unfolded);
  const [showAllOptionalSkills, setShowAllOptionalSkills] = useState(unfolded);
  const [showAllSkillDomains, setShowAllSkillDomains] = useState(unfolded);

  const activeLang = i18n.resolvedLanguage || i18n.language || 'en';

  const requiredSkills = useMemo(() => {
    return getRequiredSkillLabels(stepDetails, activeLang);
  }, [stepDetails, activeLang]);

  const altTitles = useMemo(() => {
    return getLocalizedAltTitles(stepDetails, activeLang);
  }, [stepDetails, activeLang]);

  const hiddenTitles = useMemo(() => {
    return getLocalizedHiddenTitles(stepDetails, activeLang);
  }, [stepDetails, activeLang]);

  const optionalSkills = useMemo(() => {
    return getOptionalSkillLabels(stepDetails, activeLang);
  }, [stepDetails, activeLang]);
  const skillDomainItems = useMemo(() => readSkillDomainItems(stepDetails), [stepDetails]);
  const visibleSkillDomains = unfolded || showAllSkillDomains
    ? skillDomainItems
    : skillDomainItems.slice(0, MAX_VISIBLE_ALT_TITLES);

  return (
    <RoleSectionShell plain={plain}>
        {showTitle ? (
          <RoleSectionTitle
            plain={plain}
            icon={<School sx={{ mr: 1, verticalAlign: 'middle' }} />}
          >
            {t('details.roleSections.roleDetails')}
          </RoleSectionTitle>
        ) : null}

        {showSkillDomains ? (
          <SkillDomainsSection
            items={skillDomainItems}
            visibleItems={visibleSkillDomains}
            unfolded={unfolded}
            showAll={showAllSkillDomains}
            onToggle={null}
            t={t}
          />
        ) : null}

        <Box sx={{ mt: showSkillDomains && skillDomainItems.length > 0 ? 2 : 0 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
            {t('details.roleSections.requiredSkills')}
          </Typography>
          {requiredSkills.length > 0 ? (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {(unfolded || showAllRequiredSkills
                ? requiredSkills
                : requiredSkills.slice(0, MAX_VISIBLE_REQUIRED_SKILLS)
              ).map(
                (skill) => (
                  <Chip key={skill} label={skill} variant="outlined" sx={WRAP_CHIP_LABEL_SX} />
                )
              )}
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary">
              {t('details.roleSections.noRequiredSkills')}
            </Typography>
          )}
          {requiredSkills.length > MAX_VISIBLE_REQUIRED_SKILLS && !unfolded && (
            <Button
              size="small"
              onClick={() => setShowAllRequiredSkills((v) => !v)}
              sx={{ mt: 1, textTransform: 'none' }}
            >
              {showAllRequiredSkills ? t('details.roleSections.showLess') : t('details.roleSections.showMore')}
            </Button>
          )}
        </Box>

        {optionalSkills.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              {t('details.roleSections.optionalSkills')}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {(unfolded || showAllOptionalSkills
                ? optionalSkills
                : optionalSkills.slice(0, MAX_VISIBLE_OPTIONAL_SKILLS)
              ).map(
                (skill) => (
                  <Chip key={skill} label={skill} variant="outlined" size="small" sx={WRAP_CHIP_LABEL_SX} />
                )
              )}
            </Box>
            {optionalSkills.length > MAX_VISIBLE_OPTIONAL_SKILLS && !unfolded && (
              <Button
                size="small"
                onClick={() => setShowAllOptionalSkills((v) => !v)}
                sx={{ mt: 1, textTransform: 'none' }}
              >
                {showAllOptionalSkills ? t('details.roleSections.showLess') : t('details.roleSections.showMore')}
              </Button>
            )}
          </Box>
        )}

        {showAltTitles ? (
          <AltTitlesSection
            titles={altTitles}
            visibleTitles={unfolded || showAllAltTitles ? altTitles : altTitles.slice(0, MAX_VISIBLE_ALT_TITLES)}
            showAll={showAllAltTitles}
            onToggle={
              !unfolded && altTitles.length > MAX_VISIBLE_ALT_TITLES
                ? () => setShowAllAltTitles((value) => !value)
                : null
            }
            t={t}
            sx={{ mt: 2 }}
          />
        ) : null}

        {hiddenTitles.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              {t('details.roleSections.alsoKnownAsEscoHidden')}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {(unfolded || showAllHiddenTitles ? hiddenTitles : hiddenTitles.slice(0, MAX_VISIBLE_ALT_TITLES)).map((t) => (
                <Chip key={t} label={t} variant="outlined" size="small" sx={WRAP_CHIP_LABEL_SX} />
              ))}
            </Box>
            {hiddenTitles.length > MAX_VISIBLE_ALT_TITLES && !unfolded && (
              <Button
                size="small"
                onClick={() => setShowAllHiddenTitles((v) => !v)}
                sx={{ mt: 1, textTransform: 'none' }}
              >
                {showAllHiddenTitles ? t('details.roleSections.showLess') : t('details.roleSections.showMore')}
              </Button>
            )}
          </Box>
        )}
    </RoleSectionShell>
  );
}

export function RoleFitPreparingPlaceholder() {
  const { t } = useTranslation('dashboard');
  const loadingLabel = t('simulation.preparingRoleEvaluation');

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
        minHeight: 160,
      }}
      aria-busy="true"
      aria-live="polite"
      aria-label={loadingLabel}
    >
      <CircularProgress size={32} thickness={4} />
      <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
        {loadingLabel}
      </Typography>
    </Box>
  );
}

export function CareerStepRoleFitCard({
  stepDetails,
  simulationScopeId = null,
  plain = false,
}) {
  const { t } = useTranslation('dashboard');
  const { bullets, isLoading, isReady } = useRoleFitExplanation(stepDetails, simulationScopeId);
  const title = t('details.roleSections.whyThisRoleFitsYou');

  if (!isLoading && (!isReady || bullets.length === 0)) return null;

  const heading = plain ? (
    <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
      {title}
    </Typography>
  ) : (
    <Typography variant="h6" sx={{ fontWeight: 600, mb: 1.5 }}>
      {title}
    </Typography>
  );
  const body = isLoading ? (
    <RoleFitPreparingPlaceholder />
  ) : (
    <Box component="ul" sx={{ m: 0, pl: plain ? 2.5 : 2.25, '& li': { mb: plain ? 0.5 : 1 } }}>
      {bullets.map((bullet, index) => (
        <Box component="li" key={`${index}-${bullet.slice(0, 24)}`}>
          <Typography variant="body2" sx={{ lineHeight: 1.55, fontWeight: plain ? 400 : 500 }}>
            {bullet}
          </Typography>
        </Box>
      ))}
    </Box>
  );

  if (plain) {
    return (
      <>
        {heading}
        {body}
        <Divider sx={{ my: 3 }} />
      </>
    );
  }

  return (
    <Card
      sx={{
        mb: 3,
        border: '1px solid',
        borderColor: 'primary.light',
        backgroundColor: 'var(--color-primary-muted-bg)',
      }}
    >
      <CardContent>
        {heading}
        {body}
      </CardContent>
    </Card>
  );
}

function RoleSectionShell({ plain, children }) {
  if (plain) return <Box>{children}</Box>;
  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function RoleSectionTitle({ plain, icon, children }) {
  if (plain) {
    return (
      <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
        {children}
      </Typography>
    );
  }
  return (
    <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
      {icon}
      {children}
    </Typography>
  );
}

export const NESTED_SECTION_CARD_SX = {
  mb: 2,
  boxShadow: 'none',
  border: '1px solid',
  borderColor: 'divider',
};

/**
 * Role description body with first paragraph visible and optional expand for the rest.
 */
export function RoleDescriptionContent({
  description,
  defaultExpanded = false,
  variant = 'body1',
  emphasizeFirstParagraph = true,
  firstParagraphWeight,
  color,
  paragraphSx,
}) {
  const { t } = useTranslation('dashboard');
  const [expanded, setExpanded] = useState(defaultExpanded);
  const paragraphs = useMemo(() => splitDescriptionIntoParagraphs(description), [description]);

  useEffect(() => {
    setExpanded(defaultExpanded);
  }, [description, defaultExpanded]);

  if (paragraphs.length === 0) {
    return (
      <Typography variant={variant} color={color} sx={{ mb: 2, ...paragraphSx }}>
        {t('details.labels.noDetailedDescription')}
      </Typography>
    );
  }

  const resolvedFirstWeight = firstParagraphWeight ?? (emphasizeFirstParagraph ? 700 : 400);
  const visibleParagraphs = expanded ? paragraphs : paragraphs.slice(0, 1);
  const canToggle = paragraphs.length > 1;

  return (
    <>
      {visibleParagraphs.map((paragraph, index) => (
        <Typography
          key={index}
          variant={variant}
          color={color}
          paragraph={variant === 'body1' && !emphasizeFirstParagraph}
          sx={{
            mb: variant === 'body2' ? 1.5 : 2,
            fontWeight: index === 0 ? resolvedFirstWeight : 400,
            lineHeight: variant === 'body1' && !emphasizeFirstParagraph ? 1.7 : undefined,
            ...paragraphSx,
          }}
        >
          {paragraph}
        </Typography>
      ))}
      {canToggle && (
        <Button
          size="small"
          onClick={() => setExpanded((value) => !value)}
          sx={{ mt: -0.5, mb: 1, textTransform: 'none', px: 0, minWidth: 0 }}
        >
          {expanded ? t('details.roleSections.showLess') : t('details.roleSections.more')}
        </Button>
      )}
    </>
  );
}

/**
 * Role Description card — shared across career step detail pages.
 */
export function CareerStepRoleDescriptionCard({
  description,
  title,
  unfolded = false,
  sx,
  showWorkIcon = true,
  variant = 'body1',
  emphasizeFirstParagraph = true,
  firstParagraphWeight,
  color,
  paragraphSx,
  nested = false,
  plain = false,
  children,
}) {
  const { t } = useTranslation('dashboard');
  const heading = title ?? t('details.labels.roleDescription');

  if (plain) {
    return (
      <Box sx={sx}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
          {heading}
        </Typography>
        <RoleDescriptionContent
          description={description}
          defaultExpanded={unfolded}
          variant={variant}
          emphasizeFirstParagraph={emphasizeFirstParagraph}
          firstParagraphWeight={firstParagraphWeight}
          color={color}
          paragraphSx={paragraphSx}
        />
        {children}
      </Box>
    );
  }

  return (
    <Card sx={{ ...(nested ? NESTED_SECTION_CARD_SX : { mb: 3 }), ...sx }}>
      <CardContent>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          {showWorkIcon ? <Work sx={{ mr: 1, verticalAlign: 'middle' }} /> : null}
          {heading}
        </Typography>
        <RoleDescriptionContent
          description={description}
          defaultExpanded={unfolded}
          variant={variant}
          emphasizeFirstParagraph={emphasizeFirstParagraph}
          firstParagraphWeight={firstParagraphWeight}
          color={color}
          paragraphSx={paragraphSx}
        />
        {children}
      </CardContent>
    </Card>
  );
}

/**
 * Full role detail sections stacked for inline scroll in the simulation ranking wizard.
 */
export function CareerStepRoleInlineBody({
  stepDetails,
  simulationScopeId = null,
  plain = false,
}) {
  const { t, i18n } = useTranslation('dashboard');
  const uiLang = i18n.resolvedLanguage || i18n.language || 'en';
  const description = localizedContentService.getLocalizedWithFallback(
    stepDetails?.description,
    uiLang,
    ''
  );
  const fitScope = simulationScopeId || stepDetails?.simulationId || 'local';
  const domain = String(stepDetails?.domain || '').trim();
  const showDomain = Boolean(domain) && domain !== UNASSIGNED_ROLE_DOMAIN;
  const domainLang = String(uiLang).toLowerCase().split('-')[0] || 'de';

  if (plain) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column' }}>
        <CareerStepRoleFitCard
          stepDetails={stepDetails}
          simulationScopeId={fitScope}
          plain
        />
        <CareerStepRoleDescriptionCard
          description={description}
          title={t('careerPuzzle.catalogDetail.highlights')}
          plain
          variant="body2"
          firstParagraphWeight={600}
          color="text.primary"
        />
        {showDomain ? (
          <Box sx={{ mt: 3 }}>
            <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 1 }}>
              {t('careerPuzzle.catalogDetail.field')}
            </Typography>
            <IndustrySectorChip value={domain} lang={domainLang} size="small" />
          </Box>
        ) : null}
        <Divider sx={{ my: 3 }} />
        <CareerStepRoleInsightsCard
          stepDetails={stepDetails}
          unfolded
          plain
          showTitle={false}
          showSeniority={false}
          showSkillDomains={false}
          showAltTitles
          dividerAfter
        />
        <CareerStepRoleDetailsCard
          stepDetails={stepDetails}
          unfolded
          plain
          showTitle={false}
          showAltTitles={false}
          showSkillDomains
        />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0, mt: 1 }}>
      <Box sx={{ '& > .MuiCard-root': NESTED_SECTION_CARD_SX }}>
        <CareerStepRoleFitCard
          stepDetails={stepDetails}
          simulationScopeId={fitScope}
        />
      </Box>

      <CareerStepRoleDescriptionCard
        description={description}
        nested
        variant="body2"
        firstParagraphWeight={600}
        color="text.secondary"
      />

      <Box sx={{ '& .MuiCard-root': NESTED_SECTION_CARD_SX }}>
        <CareerStepRoleInsightsCard stepDetails={stepDetails} unfolded />
        <CareerStepRoleDetailsCard stepDetails={stepDetails} unfolded />
      </Box>
    </Box>
  );
}
