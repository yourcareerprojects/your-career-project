const request = require('supertest');
const app = require('../app');
const CareerPath = require('../models/CareerPath');
const Skill = require('../models/Skill');
const CareerPathSkill = require('../models/CareerPathSkill');
const { MAX_OCCUPATION_CARD_LOOKUP } = require('../services/occupations/occupationCardLookup');

describe('POST /api/occupations/lookup-batch', () => {
  test('returns lean cards in request order and matches single-lookup skills', async () => {
    const alpha = await CareerPath.create({
      escoId: 'http://data.europa.eu/esco/occupation/batch-alpha',
      title: { en: 'project manager', de: 'Projektmanager' },
      description: { en: 'Coordinates projects', de: 'Koordiniert Projekte' },
      requiredSkills: ['communication'],
      requiredSkillUris: [],
      requiredSkillKeys: ['communication'],
      skillModel: {
        core_skills: ['communication'],
        optional_skills: ['stakeholder management'],
      },
      skillDomains: {
        skill_domains: [
          {
            domain: { en: 'Communication', de: 'Kommunikation' },
            importance: 'core',
            mapped_items: ['communication'],
          },
        ],
      },
      keyResponsibilities: { responsibilities: ['Plan the work'] },
      keyResponsibilitiesDe: ['Plane die Arbeit'],
      importedFrom: 'test',
      source: 'ESCO',
      sourceVersion: 'test',
    });

    await CareerPath.create({
      escoId: 'http://data.europa.eu/esco/occupation/batch-beta',
      title: { en: 'beta role', de: 'Beta-Rolle' },
      description: { en: 'Beta description', de: 'Beta-Beschreibung' },
      roleIdentity: { role_identity_text: 'should-not-ship' },
      roleVectors: {
        identity_vector: [0.25, 0.5, 0.75],
        hybrid_vector: [0.1, 0.2, 0.3],
      },
      importedFrom: 'test',
      source: 'ESCO',
      sourceVersion: 'test',
    });

    await CareerPath.create({
      escoId: 'http://data.europa.eu/esco/occupation/batch-excluded',
      title: { en: 'excluded batch role', de: null },
      description: { en: 'Hidden from pools', de: null },
      simulationExcluded: true,
      importedFrom: 'test',
      source: 'ESCO',
      sourceVersion: 'test',
    });

    const communication = await Skill.create({
      key: 'communication',
      label: { en: 'Communication', de: 'Kommunikation' },
    });
    const stakeholder = await Skill.create({
      key: 'stakeholder_management',
      label: { en: 'Stakeholder Management', de: 'Stakeholder-Management' },
    });
    await CareerPathSkill.create([
      { careerPathId: alpha._id, skillId: communication._id, type: 'required', order_index: 0 },
      { careerPathId: alpha._id, skillId: stakeholder._id, type: 'optional', order_index: 0 },
    ]);

    const batch = await request(app)
      .post('/api/occupations/lookup-batch')
      .send({
        lang: 'de',
        items: [
          { escoId: 'http://data.europa.eu/esco/occupation/batch-beta' },
          { escoId: 'http://data.europa.eu/esco/occupation/batch-excluded' },
          { careerPathId: String(alpha._id) },
          { escoId: 'http://data.europa.eu/esco/occupation/missing' },
        ],
      });

    expect(batch.status).toBe(200);
    expect(batch.body.success).toBe(true);
    expect(batch.body.occupations).toHaveLength(4);

    const beta = batch.body.occupations[0].occupation;
    expect(beta.title).toBe('Beta-Rolle');
    expect(beta.description).toBe('Beta-Beschreibung');
    expect(beta.roleVectors).toBeUndefined();
    expect(beta.roleIdentity).toBeUndefined();
    expect(JSON.stringify(beta)).not.toContain('should-not-ship');
    expect(JSON.stringify(beta)).not.toContain('0.25');

    expect(batch.body.occupations[1].occupation).toBeNull();
    expect(batch.body.occupations[3].occupation).toBeNull();

    const single = await request(app)
      .get('/api/occupations/lookup')
      .query({ careerPathId: String(alpha._id), lang: 'de' });
    expect(single.status).toBe(200);

    const alphaCard = batch.body.occupations[2].occupation;
    expect(alphaCard.title).toBe(single.body.occupation.title);
    expect(alphaCard.description).toBe(single.body.occupation.description);
    expect(alphaCard.requiredSkills).toEqual(single.body.occupation.requiredSkills);
    expect(alphaCard.optionalSkills).toEqual(single.body.occupation.optionalSkills);
    expect(alphaCard.skillDomains).toEqual(single.body.occupation.skillDomains);
    expect(alphaCard.keyResponsibilities.responsibilities).toEqual(
      single.body.occupation.keyResponsibilities.responsibilities
    );
    expect(alphaCard.requiredSkills[0]).toMatchObject({
      key: 'communication',
      label: 'Kommunikation',
    });
    expect(alphaCard.careerPathId).toBe(String(alpha._id));
  });

  test('rejects a missing items array and batches above the cap', async () => {
    const missing = await request(app)
      .post('/api/occupations/lookup-batch')
      .send({ lang: 'en' });
    expect(missing.status).toBe(400);
    expect(missing.body.success).toBe(false);

    const tooMany = await request(app)
      .post('/api/occupations/lookup-batch')
      .send({
        lang: 'en',
        items: Array.from({ length: MAX_OCCUPATION_CARD_LOOKUP + 1 }, (_, index) => ({
          escoId: `http://data.europa.eu/esco/occupation/too-many-${index}`,
        })),
      });
    expect(tooMany.status).toBe(400);
    expect(tooMany.body.error).toMatch(/At most/);
  });
});
