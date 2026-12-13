const {
  shortlistSkillDomainsForCoaching,
  normalizeSkillDomainSelection,
  findBestSkillDomainMatch,
  searchSkillDomainCatalog,
  mergeSkillDomainCatalogResults,
  recommendationContextIsPersonalized,
  scoreSkillDomainAgainstText,
  attachSkillDomainScoringMetadata,
  buildSkillDomainScoringContext,
} = require('../services/careerPathSkillService');

const CATALOG = [
  { key: 'data_analysis', label: 'Data Analysis' },
  { key: 'communication', label: 'Communication' },
  { key: 'problem_solving', label: 'Problem Solving' },
  { key: 'team_leadership', label: 'Team Leadership' },
  { key: 'client_engagement', label: 'Client Engagement' },
  { key: 'mathematics_instruction', label: 'Mathematics Instruction' },
];

describe('skill domain shortlist + matching', () => {
  it('shortlists relevant domains ahead of unrelated ones', () => {
    const answers = ['I explain math problems clearly to classmates'];
    const shortlist = shortlistSkillDomainsForCoaching(CATALOG, answers, { limit: 3 });
    const labels = shortlist.map((item) => item.label);
    expect(labels).toContain('Mathematics Instruction');
  });

  it('ranks CV wording above unrelated domains, including the other catalog language', () => {
    const catalog = [
      {
        key: 'software',
        label: 'Software Development',
        domainI18n: { en: 'Software Development', de: 'Softwareentwicklung' },
      },
      {
        key: 'cooking',
        label: 'Cooking',
        domainI18n: { en: 'Cooking', de: 'Kochen' },
      },
    ];
    const shortlist = shortlistSkillDomainsForCoaching(
      catalog,
      ['Berufserfahrung in der Softwareentwicklung und Produktentwicklung'],
      { limit: 2, genericFallback: false }
    );
    expect(shortlist.map((item) => item.label)).toEqual(['Software Development']);
  });

  it('does not fill unmatched personalized context with a generic catalog sample', () => {
    const shortlist = shortlistSkillDomainsForCoaching(
      CATALOG,
      ['xyzzy plugh'],
      { limit: 3, genericFallback: false }
    );
    expect(shortlist).toEqual([]);
  });

  it('treats CV and free-text answers as personalized and seniority slugs as not', () => {
    expect(recommendationContextIsPersonalized(['employed', '6', 'mid_level', 'bachelors'])).toBe(false);
    expect(recommendationContextIsPersonalized(['employed', 'Driving instructor'])).toBe(true);
    expect(recommendationContextIsPersonalized(['Teach people to drive'])).toBe(true);
  });

  it('fuzzy-matches near-miss LLM labels to catalog entries', () => {
    const matched = normalizeSkillDomainSelection(['Math Instruction', 'Communication'], CATALOG, { maxItems: 5 });
    expect(matched).toContain('Communication');
    expect(matched).toContain('Mathematics Instruction');
  });

  it('findBestSkillDomainMatch prefers exact labels', () => {
    expect(findBestSkillDomainMatch('Data Analysis', CATALOG)?.label).toBe('Data Analysis');
  });

  it('dedupes normalized selections that map to the same German bucket', () => {
    const catalog = [
      {
        key: '3d_modeling',
        label: '3D-Modellierung',
        domainI18n: { en: '3D Modeling', de: '3D-Modellierung' },
        dedupeKey: '3d-modellierung',
      },
      {
        key: '3d_modelling_techniques',
        label: '3D-Modellierung',
        domainI18n: { en: '3D Modelling Techniques', de: '3D-Modellierung' },
        dedupeKey: '3d-modellierung',
      },
    ];
    const matched = normalizeSkillDomainSelection(
      ['3D Modeling', '3D Modelling Techniques'],
      catalog,
      { maxItems: 5 },
    );
    expect(matched).toEqual(['3D-Modellierung']);
  });

  it('searchSkillDomainCatalog returns prefix matches first and respects limit', () => {
    const catalog = [
      { key: 'data_analysis', label: 'Data Analysis' },
      { key: 'data_engineering', label: 'Data Engineering' },
      { key: 'communication', label: 'Communication' },
    ];
    const matches = searchSkillDomainCatalog(catalog, 'data', { limit: 2 });
    expect(matches.map((item) => item.label)).toEqual(['Data Analysis', 'Data Engineering']);
  });

  it('still matches a label hidden inside a longer word', () => {
    const catalog = [
      { key: 'science', label: 'Science', domainI18n: { en: 'Science', de: 'Wissenschaft' } },
      { key: 'cooking', label: 'Cooking', domainI18n: { en: 'Cooking', de: 'Kochen' } },
    ];
    const shortlist = shortlistSkillDomainsForCoaching(
      catalog,
      ['bioscience research'],
      { limit: 2, genericFallback: false }
    );
    expect(shortlist.map((item) => item.label)).toContain('Science');
    expect(shortlist.map((item) => item.label)).not.toContain('Cooking');
  });

  it('matches the German name when it is the ending of a longer word', () => {
    const catalog = [
      {
        key: 'development',
        label: 'Development',
        domainI18n: { en: 'Development', de: 'Entwicklung' },
      },
      {
        key: 'cooking',
        label: 'Cooking',
        domainI18n: { en: 'Cooking', de: 'Kochen' },
      },
    ];
    const shortlist = shortlistSkillDomainsForCoaching(
      catalog,
      ['Mehrjährige Produktentwicklung'],
      { limit: 2, genericFallback: false }
    );
    expect(shortlist.map((item) => item.label)).toEqual(['Development']);
  });

  it('keeps the same scores when label tokens and the profile index are precomputed', () => {
    const domains = [
      {
        key: 'math',
        label: 'Mathematics Instruction',
        domainI18n: { en: 'Mathematics Instruction', de: 'Mathematikunterricht' },
      },
      {
        key: 'dev',
        label: 'Development',
        domainI18n: { en: 'Development', de: 'Entwicklung' },
      },
      {
        key: 'soft',
        label: 'Software Development',
        domainI18n: { en: 'Software Development', de: 'Softwareentwicklung' },
      },
      { key: 'science', label: 'Science' },
      { key: 'art', label: 'Art' },
      { key: 'ware', label: 'Ware' },
      { key: 'ux', label: 'UX' },
      { key: 'cpp', label: 'C++' },
    ];
    const texts = [
      'I explain math problems clearly to classmates',
      'Mehrjährige Produktentwicklung und Softwareentwicklung',
      'bioscience research',
      'artificial floral design',
      'software engineering',
      'ux design leadership',
      'c++ programming',
      'Berufserfahrung in der Softwareentwicklung und Produktentwicklung',
      'xyzzy plugh',
      '',
    ];
    domains.forEach((domain) => {
      const prepared = attachSkillDomainScoringMetadata(domain);
      texts.forEach((text) => {
        const slow = scoreSkillDomainAgainstText(domain, text);
        const fast = scoreSkillDomainAgainstText(domain, text, buildSkillDomainScoringContext(text));
        const preparedSlow = scoreSkillDomainAgainstText(prepared, text);
        const preparedFast = scoreSkillDomainAgainstText(
          prepared,
          text,
          buildSkillDomainScoringContext(text)
        );
        expect(fast).toBe(slow);
        expect(preparedSlow).toBe(slow);
        expect(preparedFast).toBe(slow);
      });
    });
  });

  it('shortlists a large bilingual catalog against a long profile quickly', () => {
    const filler = Array.from({ length: 1500 }, (_, index) => ({
      key: `filler_${index}`,
      label: `Filler Domain ${index}`,
      domainI18n: { en: `Filler Domain ${index}`, de: `Füllbereich ${index} und Verwaltung` },
    }));
    const catalog = [
      ...filler,
      {
        key: 'mathematics_instruction',
        label: 'Mathematics Instruction',
        domainI18n: { en: 'Mathematics Instruction', de: 'Mathematikunterricht' },
      },
    ].map(attachSkillDomainScoringMetadata);
    const words = [];
    for (let index = 0; index < 4000; index += 1) {
      words.push(`projektwort${index}`);
    }
    words.push('math', 'problems', 'classmates');
    const started = Date.now();
    const shortlist = shortlistSkillDomainsForCoaching(catalog, [words.join(' ')], {
      limit: 5,
      genericFallback: false,
    });
    const elapsed = Date.now() - started;
    expect(shortlist.map((item) => item.label)).toContain('Mathematics Instruction');
    expect(elapsed).toBeLessThan(500);
  });

  it('mergeSkillDomainCatalogResults keeps selected entries and dedupes', () => {
    const selected = [{ key: 'communication', label: 'Communication' }];
    const recommendations = [
      { key: 'communication', label: 'Communication' },
      { key: 'problem_solving', label: 'Problem Solving' },
    ];
    const merged = mergeSkillDomainCatalogResults(selected, recommendations, 3);
    expect(merged.map((item) => item.label)).toEqual(['Communication', 'Problem Solving']);
  });
});
