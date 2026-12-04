const CareerPath = require('../models/CareerPath');
const Apprenticeship = require('../models/Apprenticeship');
const SchoolForm = require('../models/SchoolForm');
const StudyProgram = require('../models/StudyProgram');
const Link = require('../models/Link');
const PuzzlePiece = require('../models/PuzzlePiece');
const PuzzleEdge = require('../models/PuzzleEdge');
const User = require('../models/User');
const { UNASSIGNED_ROLE_DOMAIN } = require('../../constants/industries');
const {
  appendPiece,
  deleteLockedProfileNode,
  getNextSteps,
  placeSearchedPiece,
  placementForFit,
  searchPathPieces,
  updatePathNode,
} = require('../services/careerPuzzle/puzzlePathService');
const {
  NEXT_STEPS_PER_CATEGORY,
  NEXT_STEPS_POOL_PER_CATEGORY,
} = require('../services/careerPuzzle/puzzleGraphService');
const { ensurePuzzleCatalogSeeded } = require('../services/careerPuzzle/puzzleCatalogService');
const { ensurePieceFromCareerPath } = require('../services/careerPuzzle/puzzleEscoMaterializer');
const { getOrCreateWorkspace } = require('../services/careerPuzzle/puzzleSeedService');
const {
  bestTargetLinks,
  catalogPieceKey,
  generateCredentialContinuations,
  generateLinkSteps,
  hasCatalogLink,
  readExplicitCredentials,
  qualificationsForPieceKey,
  resolveLinkSources,
  resolveSeed,
  selectLinkTargets,
} = require('../services/careerPuzzle/puzzleLinkWalk');

function role(escoId, title, extra = {}) {
  return {
    escoId,
    title: { en: title, de: title },
    domain: UNASSIGNED_ROLE_DOMAIN,
    ...extra,
  };
}

describe('puzzle link walk', () => {
  test('maps certificate seeds onto the qualifications those schools award', () => {
    expect(qualificationsForPieceKey('edu.abitur')).toEqual([
      'abitur',
      'fachgebundene_hochschulreife',
    ]);
    expect(qualificationsForPieceKey('edu.ausbildung')).toEqual([]);
    expect(qualificationsForPieceKey('edu.none')).toEqual([]);
  });

  test('uses the profile certificate instead of every qualification on the shared seed', () => {
    expect(resolveSeed({ pieceKey: 'edu.abitur', profileDegree: 'abitur' })).toEqual({
      kind: 'qualifications',
      qualifications: ['abitur'],
    });
    expect(resolveSeed({
      pieceKey: 'edu.abitur',
      profileDegree: 'fachgebundene_hochschulreife',
    })).toEqual({
      kind: 'qualifications',
      qualifications: ['fachgebundene_hochschulreife'],
    });
    expect(resolveSeed({ pieceKey: 'edu.professional', profileDegree: 'meister' })).toEqual({
      kind: 'qualifications',
      qualifications: ['meister'],
    });
    expect(resolveSeed({ pieceKey: 'edu.abitur' }).qualifications).toEqual([
      'abitur',
      'fachgebundene_hochschulreife',
    ]);
    expect(resolveSeed({ pieceKey: 'edu.ausbildung', profileDegree: 'anerkannter_ausbildungsberuf' })).toEqual({
      kind: 'choice',
      entityType: 'apprenticeship',
    });
    expect(resolveSeed({ pieceKey: 'edu.bachelors', profileDegree: 'bachelors' })).toEqual({
      kind: 'choice',
      entityType: 'studyProgram',
      degreeLevel: 'bachelor',
    });
    expect(resolveSeed({ pieceKey: 'edu.none', profileDegree: 'none' })).toEqual({
      kind: 'entrySchool',
    });
  });

  test('keeps the strongest forward link and ignores a link that runs backward', () => {
    const sources = [{ entityType: 'schoolform', entityId: 'school.gymnasium' }];
    const targets = bestTargetLinks([
      {
        fromType: 'schoolform',
        fromId: 'school.gymnasium',
        toType: 'apprenticeship',
        toId: 'appr.baker',
        relationType: 'adjacent',
        directed: true,
        strength: 3,
      },
      {
        fromType: 'schoolform',
        fromId: 'school.gymnasium',
        toType: 'apprenticeship',
        toId: 'appr.baker',
        relationType: 'leads_to',
        directed: true,
        strength: 2,
        reason: 'Certificate gate',
      },
      {
        fromType: 'role',
        fromId: 'esco-baker',
        toType: 'schoolform',
        toId: 'school.gymnasium',
        relationType: 'leads_to',
        directed: true,
        strength: 3,
      },
    ], sources);

    expect(targets).toEqual([
      expect.objectContaining({
        entityType: 'apprenticeship',
        entityId: 'appr.baker',
        relationType: 'leads_to',
        strength: 2,
        reason: 'Certificate gate',
      }),
    ]);
  });

  test('lets a sideways link fill an open category and a cool role win a tie', () => {
    const cool = new Set(['esco-cool']);
    const selected = selectLinkTargets([
      { entityType: 'role', entityId: 'esco-plain', category: 'occupation', relationType: 'advancement', strength: 2, sortTitle: 'Plain' },
      { entityType: 'role', entityId: 'esco-cool', category: 'occupation', relationType: 'advancement', strength: 2, sortTitle: 'Cool' },
      { entityType: 'role', entityId: 'esco-third', category: 'occupation', relationType: 'advancement', strength: 3, sortTitle: 'Third' },
      { entityType: 'role', entityId: 'esco-side', category: 'occupation', relationType: 'adjacent', strength: 3, sortTitle: 'Side' },
      { entityType: 'apprenticeship', entityId: 'appr.side', category: 'apprenticeship', relationType: 'lateral', strength: 1, sortTitle: 'Trade' },
    ], { perCategory: 3, coolEscoIds: cool });

    expect(selected.map((item) => item.entityId)).toEqual([
      'esco-third',
      'esco-cool',
      'esco-plain',
      'appr.side',
    ]);
    expect(catalogPieceKey('studyProgram', 'stud.informatik.bachelor')).toBe(
      'cat.studyProgram.stud.informatik.bachelor'
    );
  });

  test('walks certificate gates from an Abitur seed and skips deprecated targets', async () => {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      qualifications: ['abitur'],
      category: 'allgemeinbildend',
    });
    await Apprenticeship.create({
      key: 'appr.baker',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Bäckerei' },
    });
    await Apprenticeship.create({
      key: 'appr.old',
      title: { en: 'Old trade', de: 'Alter Beruf' },
      shortDescription: { en: 'Retired', de: 'Eingestellt' },
      status: 'deprecated',
    });
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Computer science', de: 'Informatik' },
    });
    await CareerPath.create(role('esco-side', 'Side role'));

    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'apprenticeship',
      toId: 'appr.baker',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
      reason: 'Abitur can start this apprenticeship.',
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'apprenticeship',
      toId: 'appr.old',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'studyProgram',
      toId: 'stud.informatik.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'role',
      toId: 'esco-side',
      relationType: 'adjacent',
      directed: true,
      strength: 1,
    });

    const path = {
      nodes: [
        {
          instanceId: 'edu',
          pieceKey: 'edu.abitur',
          parentInstanceId: null,
          snapshot: { category: 'school' },
        },
        {
          instanceId: 'exp',
          pieceKey: 'exp.none',
          parentInstanceId: 'edu',
          snapshot: { category: 'occupation' },
        },
      ],
    };
    const resolved = await resolveLinkSources({ path, tip: path.nodes[1] });
    expect(resolved.anchorKey).toBe('edu.abitur');
    expect(resolved.sources).toEqual([
      { entityType: 'schoolform', entityId: 'school.gymnasium' },
    ]);

    const steps = await generateLinkSteps({
      sources: resolved.sources,
      anchorKey: resolved.anchorKey,
      allowedCategories: ['school', 'apprenticeship', 'university'],
      stageCategory: 'school',
    });
    const ids = steps.map((step) => `${step.piece.entityType}:${step.piece.entityId}`).sort();
    expect(ids).toEqual([
      'apprenticeship:appr.baker',
      'studyProgram:stud.informatik.bachelor',
    ]);
    expect(steps.find((step) => step.piece.entityId === 'appr.baker').piece.category).toBe(
      'apprenticeship'
    );
    expect(steps.find((step) => step.piece.entityId === 'stud.informatik.bachelor').piece.category).toBe(
      'university'
    );

    await expect(hasCatalogLink(resolved.sources, {
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
    })).resolves.toBe(true);
    await expect(hasCatalogLink(resolved.sources, {
      entityType: 'role',
      entityId: 'esco-missing',
    })).resolves.toBe(false);
  });

  test('offers entry school forms when the profile has no certificate', async () => {
    await SchoolForm.create({
      key: 'school.foerderschule',
      title: { en: 'Special school', de: 'Förderschule' },
      entryLevel: ['none'],
      category: 'allgemeinbildend',
    });
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      entryLevel: ['hauptschule'],
      category: 'allgemeinbildend',
    });

    const steps = await generateLinkSteps({
      sources: [],
      anchorKey: 'edu.none',
      allowedCategories: ['school', 'apprenticeship', 'university'],
      stageCategory: 'school',
    });

    expect(steps.map((step) => step.piece.entityId)).toEqual(['school.foerderschule']);
    expect(steps[0].piece.category).toBe('school');
  });

  test('follows only the schools that award the profile certificate', async () => {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      qualifications: ['abitur'],
    });
    await SchoolForm.create({
      key: 'school.fachoberschule',
      title: { en: 'Fachoberschule', de: 'Fachoberschule' },
      qualifications: ['fachgebundene_hochschulreife'],
    });
    const path = {
      nodes: [{
        instanceId: 'edu',
        pieceKey: 'edu.abitur',
        parentInstanceId: null,
        snapshot: { category: 'school' },
      }],
    };

    const precise = await resolveLinkSources({
      path,
      tip: path.nodes[0],
      profileDegree: 'abitur',
    });
    expect(precise.sources.map((source) => source.entityId)).toEqual(['school.gymnasium']);
    expect(precise.seedChoice).toBeNull();

    const fallback = await resolveLinkSources({ path, tip: path.nodes[0] });
    expect(fallback.sources.map((source) => source.entityId).sort()).toEqual([
      'school.fachoberschule',
      'school.gymnasium',
    ]);
  });

  test('asks for a bachelor program and prefers one that leads onward', async () => {
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Computer science', de: 'Informatik' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.aaa',
      key: 'stud.aaa.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Aaa', de: 'Aaa' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.master',
      degreeLevel: 'master',
      title: { en: 'Computer science master', de: 'Informatik Master' },
    });
    await CareerPath.create(role('esco-dev', 'Developer'));
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.informatik.bachelor',
      toType: 'role',
      toId: 'esco-dev',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });

    const path = {
      nodes: [{
        instanceId: 'edu',
        pieceKey: 'edu.bachelors',
        parentInstanceId: null,
        snapshot: { category: 'university' },
      }],
    };
    const resolved = await resolveLinkSources({
      path,
      tip: path.nodes[0],
      profileDegree: 'bachelors',
    });
    expect(resolved.seedChoice).toEqual({
      entityType: 'studyProgram',
      degreeLevel: 'bachelor',
      anchorInstanceId: 'edu',
    });

    const steps = await generateLinkSteps({
      sources: resolved.sources,
      seedChoice: resolved.seedChoice,
      allowedCategories: ['university', 'occupation'],
      perCategory: 3,
    });
    expect(steps.map((step) => step.piece.entityId)).toEqual([
      'stud.informatik.bachelor',
      'stud.aaa.bachelor',
    ]);
  });

  test('keeps alphabetical bachelor titles when exits are equally strong', async () => {
    await StudyProgram.create({
      subjectKey: 'stud.zoo',
      key: 'stud.zoo.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Zoology', de: 'Zoologie' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.aaa',
      key: 'stud.aaa.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Aaa', de: 'Aaa' },
    });
    await CareerPath.create(role('esco-aaa', 'Aaa role'));
    await CareerPath.create(role('esco-zoo', 'Zoo role'));
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.aaa.bachelor',
      toType: 'role',
      toId: 'esco-aaa',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.zoo.bachelor',
      toType: 'role',
      toId: 'esco-zoo',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });

    const steps = await generateLinkSteps({
      seedChoice: { entityType: 'studyProgram', degreeLevel: 'bachelor' },
      allowedCategories: ['university'],
      perCategory: 2,
    });
    expect(steps.map((step) => step.piece.entityId)).toEqual([
      'stud.aaa.bachelor',
      'stud.zoo.bachelor',
    ]);
  });

  test('ranks a cool-role bachelor ahead of a profile-industry bachelor', async () => {
    await StudyProgram.create({
      subjectKey: 'stud.aaa',
      key: 'stud.aaa.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Aaa', de: 'Aaa' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.mmm',
      key: 'stud.mmm.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Mmm', de: 'Mmm' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.zoo',
      key: 'stud.zoo.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Zoology', de: 'Zoologie' },
    });
    await CareerPath.create(role('esco-aaa', 'Aaa role', { domain: 'Healthcare' }));
    await CareerPath.create(role('esco-mmm', 'Mmm role'));
    await CareerPath.create(role('esco-zoo', 'Zoo role'));
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.aaa.bachelor',
      toType: 'role',
      toId: 'esco-aaa',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.mmm.bachelor',
      toType: 'role',
      toId: 'esco-mmm',
      relationType: 'leads_to',
      directed: true,
      strength: 1,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.zoo.bachelor',
      toType: 'role',
      toId: 'esco-zoo',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });

    const steps = await generateLinkSteps({
      seedChoice: { entityType: 'studyProgram', degreeLevel: 'bachelor' },
      allowedCategories: ['university'],
      perCategory: 3,
      coolEscoIds: new Set(['ESCO-MMM']),
      profileDomains: ['Gesundheitswesen'],
    });
    expect(steps.map((step) => step.piece.entityId)).toEqual([
      'stud.mmm.bachelor',
      'stud.aaa.bachelor',
      'stud.zoo.bachelor',
    ]);
  });

  test('ranks a school-opened bachelor that leads to a cool role ahead of earlier titles', async () => {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      qualifications: ['abitur'],
      category: 'allgemeinbildend',
    });
    const programs = [];
    const schoolLinks = [];
    for (let index = 1; index <= 12; index += 1) {
      const number = String(index).padStart(2, '0');
      const key = `stud.alpha${number}.bachelor`;
      programs.push(StudyProgram.create({
        subjectKey: `stud.alpha${number}`,
        key,
        degreeLevel: 'bachelor',
        title: { en: `Alpha ${number}`, de: `Alpha ${number}` },
      }));
      schoolLinks.push({
        fromType: 'schoolform',
        fromId: 'school.gymnasium',
        toType: 'studyProgram',
        toId: key,
        relationType: 'leads_to',
        directed: true,
        strength: 1,
      });
    }
    programs.push(StudyProgram.create({
      subjectKey: 'stud.zoo',
      key: 'stud.zoo.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Zoology', de: 'Zoologie' },
    }));
    programs.push(CareerPath.create(role('esco-zoo', 'Zoo role')));
    await Promise.all(programs);
    await Link.create([
      ...schoolLinks,
      {
        fromType: 'schoolform',
        fromId: 'school.gymnasium',
        toType: 'studyProgram',
        toId: 'stud.zoo.bachelor',
        relationType: 'leads_to',
        directed: true,
        strength: 1,
      },
      {
        fromType: 'studyProgram',
        fromId: 'stud.zoo.bachelor',
        toType: 'role',
        toId: 'esco-zoo',
        relationType: 'leads_to',
        directed: true,
        strength: 2,
      },
    ]);

    const steps = await generateLinkSteps({
      sources: [{ entityType: 'schoolform', entityId: 'school.gymnasium' }],
      allowedCategories: ['university'],
      stageCategory: 'school',
      perCategory: 1,
      coolEscoIds: new Set(['esco-zoo']),
    });
    expect(steps.map((step) => step.piece.entityId)).toEqual(['stud.zoo.bachelor']);
  });

  test('ranks a school-opened bachelor in a profile industry ahead of an earlier title', async () => {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      qualifications: ['abitur'],
      category: 'allgemeinbildend',
    });
    await StudyProgram.create({
      subjectKey: 'stud.aaa',
      key: 'stud.aaa.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Aaa', de: 'Aaa' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.zoo',
      key: 'stud.zoo.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Zoology', de: 'Zoologie' },
    });
    await CareerPath.create(role('esco-aaa', 'Aaa role'));
    await CareerPath.create(role('esco-zoo', 'Zoo role', { domain: 'Healthcare' }));
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'studyProgram',
      toId: 'stud.aaa.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 1,
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'studyProgram',
      toId: 'stud.zoo.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 1,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.aaa.bachelor',
      toType: 'role',
      toId: 'esco-aaa',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.zoo.bachelor',
      toType: 'role',
      toId: 'esco-zoo',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });

    const steps = await generateLinkSteps({
      sources: [{ entityType: 'schoolform', entityId: 'school.gymnasium' }],
      allowedCategories: ['university'],
      stageCategory: 'school',
      perCategory: 1,
      profileDomains: ['Gesundheitswesen'],
    });
    expect(steps.map((step) => step.piece.entityId)).toEqual(['stud.zoo.bachelor']);
  });
});

describe('appendPiece link check', () => {
  beforeEach(async () => {
    await ensurePuzzleCatalogSeeded();
  });

  async function userWithDegree(degree) {
    return User.create({
      email: `${degree}-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: degree } },
    });
  }

  async function abiturGate() {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      qualifications: ['abitur'],
      category: 'allgemeinbildend',
    });
    await Apprenticeship.create({
      key: 'appr.baker',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Bäckerei' },
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'apprenticeship',
      toId: 'appr.baker',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
  }

  test('adds a linked apprenticeship and stores its catalog endpoint', async () => {
    await abiturGate();
    const user = await userWithDegree('abitur');
    const steps = await generateLinkSteps({
      sources: [{ entityType: 'schoolform', entityId: 'school.gymnasium' }],
      allowedCategories: ['apprenticeship'],
      stageCategory: 'school',
    });
    const baker = steps.find((step) => step.piece.entityId === 'appr.baker');

    const workspace = await appendPiece(user._id, { pieceId: baker.piece.id });
    const tip = workspace.activePath.nodes[workspace.activePath.nodes.length - 1];
    expect(tip.entityType).toBe('apprenticeship');
    expect(tip.entityId).toBe('appr.baker');
    expect(tip.pieceKey).toBe(baker.piece.key);
  });

  test('rejects a curated puzzle piece that is only connected by a puzzle edge', async () => {
    await abiturGate();
    const user = await userWithDegree('abitur');
    const edu = await PuzzlePiece.findOne({ key: 'edu.abitur' }).lean();
    const demo = await PuzzlePiece.findOne({ key: 'appr.it_specialist' }).lean();
    const edge = await PuzzleEdge.findOne({
      fromPieceId: edu._id,
      toPieceId: demo._id,
      status: 'active',
    }).lean();
    expect(edge).toBeTruthy();

    await expect(appendPiece(user._id, { pieceId: String(demo._id) })).rejects.toMatchObject({
      status: 400,
      message: 'Selected piece is not a valid next step from the current tip',
    });
  });

  test('rejects a linked apprenticeship that has been deprecated', async () => {
    await abiturGate();
    await Apprenticeship.updateOne({ key: 'appr.baker' }, { status: 'deprecated' });
    const user = await userWithDegree('abitur');
    const piece = await PuzzlePiece.create({
      key: 'cat.apprenticeship.appr.baker',
      category: 'apprenticeship',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Bäckerei' },
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
    });

    await expect(appendPiece(user._id, { pieceId: String(piece._id) })).rejects.toMatchObject({
      status: 400,
      message: 'Selected piece is not a valid next step from the current tip',
    });
  });

  test('rejects a linked role while the path is still at a school certificate', async () => {
    await abiturGate();
    const careerPath = await CareerPath.create(role('esco-baker', 'Baker'));
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'role',
      toId: 'esco-baker',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });
    const piece = await ensurePieceFromCareerPath(careerPath);
    const user = await userWithDegree('abitur');

    await expect(appendPiece(user._id, { pieceId: String(piece._id) })).rejects.toMatchObject({
      status: 400,
      message: 'Selected piece is not a valid next-step category from the current path stage',
    });
  });

  test('adds an entry school form when the profile has no certificate', async () => {
    await SchoolForm.create({
      key: 'school.foerderschule',
      title: { en: 'Special school', de: 'Förderschule' },
      entryLevel: ['none'],
      category: 'allgemeinbildend',
    });
    const steps = await generateLinkSteps({
      sources: [],
      anchorKey: 'edu.none',
      allowedCategories: ['school'],
      stageCategory: 'school',
    });
    const user = await userWithDegree('none');
    const workspace = await appendPiece(user._id, { pieceId: steps[0].piece.id });
    const tip = workspace.activePath.nodes[workspace.activePath.nodes.length - 1];
    expect(tip.entityType).toBe('schoolform');
    expect(tip.entityId).toBe('school.foerderschule');
  });

  test('names a bachelor seed with a study program and rejects a master', async () => {
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Computer science', de: 'Informatik' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.master',
      degreeLevel: 'master',
      title: { en: 'Computer science master', de: 'Informatik Master' },
    });
    const steps = await generateLinkSteps({
      sources: [],
      seedChoice: { entityType: 'studyProgram', degreeLevel: 'bachelor' },
      allowedCategories: ['university'],
    });
    const bachelor = steps.find((step) => step.piece.entityId === 'stud.informatik.bachelor');
    const master = await PuzzlePiece.create({
      key: 'cat.studyProgram.stud.informatik.master',
      category: 'university',
      title: { en: 'Computer science master', de: 'Informatik Master' },
      shortDescription: { en: 'Master program', de: 'Master' },
      entityType: 'studyProgram',
      entityId: 'stud.informatik.master',
    });
    const user = await userWithDegree('bachelors');
    await expect(appendPiece(user._id, { pieceId: String(master._id) })).rejects.toMatchObject({
      status: 400,
      message: 'Selected piece is not a valid next step from the current tip',
    });

    const workspace = await appendPiece(user._id, { pieceId: bachelor.piece.id });
    const tip = workspace.activePath.nodes[workspace.activePath.nodes.length - 1];
    expect(tip.entityType).toBe('studyProgram');
    expect(tip.entityId).toBe('stud.informatik.bachelor');
  });

  test('offers the bachelor that leads to a cool role first', async () => {
    await StudyProgram.create({
      subjectKey: 'stud.puzzle-choice-alpha',
      key: 'stud.puzzle-choice-alpha.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Aaa probe', de: 'Aaa Probe' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.puzzle-choice-cool',
      key: 'stud.puzzle-choice-cool.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Cool probe', de: 'Cool Probe' },
    });
    await CareerPath.create(role('esco-puzzle-choice-alpha', 'Aaa role'));
    await CareerPath.create(role('esco-puzzle-choice-cool', 'Cool role'));
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.puzzle-choice-alpha.bachelor',
      toType: 'role',
      toId: 'esco-puzzle-choice-alpha',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.puzzle-choice-cool.bachelor',
      toType: 'role',
      toId: 'esco-puzzle-choice-cool',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });
    const user = await User.create({
      email: `cool-bachelor-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: {
        seniority: { highestDegree: 'bachelors' },
        structuredUserInfo: {
          domains: { raw_items: ['Healthcare'] },
        },
      },
      lastSimulationResult: {
        results: {
          evaluationFlow: {
            ranked: {
              nextSteps: [
                { userEvaluation: 'keep', step: { escoId: 'esco-puzzle-choice-cool' } },
              ],
              outsideTheBox: [],
            },
          },
        },
      },
    });

    const next = await getNextSteps(user._id);
    expect(next.steps[0].piece.entityId).toBe('stud.puzzle-choice-cool.bachelor');
  });

  test('adds a relevant bachelor still opened by Gymnasium after an apprenticeship', async () => {
    await SchoolForm.create({
      key: 'school.probe-realschule',
      title: { en: 'Realschule', de: 'Realschule' },
      qualifications: ['realschulabschluss'],
      category: 'allgemeinbildend',
    });
    await SchoolForm.create({
      key: 'school.probe-gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      qualifications: ['abitur'],
      category: 'allgemeinbildend',
    });
    await Apprenticeship.create({
      key: 'appr.probe-bank',
      title: { en: 'Bank clerk', de: 'Bankkauffrau' },
      shortDescription: { en: 'Bank training', de: 'Bankausbildung' },
    });
    const programs = ['stud.probe-alpha.bachelor', 'stud.probe-beta.bachelor', 'stud.probe-gamma.bachelor'];
    await Promise.all(programs.map((key, index) => StudyProgram.create({
      subjectKey: key.replace(/\.bachelor$/, ''),
      key,
      degreeLevel: 'bachelor',
      title: { en: `Alpha ${index}`, de: `Alpha ${index}` },
    })));
    await StudyProgram.create({
      subjectKey: 'stud.probe-zoo',
      key: 'stud.probe-zoo.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Zoology', de: 'Zoologie' },
    });
    await CareerPath.create(role('esco-probe-zoo', 'Zoo role'));
    await Link.create([
      ...programs.map((key) => ({
        fromType: 'schoolform',
        fromId: 'school.probe-gymnasium',
        toType: 'studyProgram',
        toId: key,
        relationType: 'leads_to',
        directed: true,
        strength: 1,
      })),
      {
        fromType: 'schoolform',
        fromId: 'school.probe-gymnasium',
        toType: 'studyProgram',
        toId: 'stud.probe-zoo.bachelor',
        relationType: 'leads_to',
        directed: true,
        strength: 1,
      },
      {
        fromType: 'studyProgram',
        fromId: 'stud.probe-zoo.bachelor',
        toType: 'role',
        toId: 'esco-probe-zoo',
        relationType: 'leads_to',
        directed: true,
        strength: 2,
      },
    ]);
    const [realschulePiece, gymnasiumPiece, bankPiece] = await Promise.all([
      PuzzlePiece.create({
        key: 'cat.schoolform.school.probe-realschule',
        category: 'school',
        title: { en: 'Realschule', de: 'Realschule' },
        shortDescription: { en: 'Realschule', de: 'Realschule' },
        entityType: 'schoolform',
        entityId: 'school.probe-realschule',
      }),
      PuzzlePiece.create({
        key: 'cat.schoolform.school.probe-gymnasium',
        category: 'school',
        title: { en: 'Gymnasium', de: 'Gymnasium' },
        shortDescription: { en: 'Gymnasium', de: 'Gymnasium' },
        entityType: 'schoolform',
        entityId: 'school.probe-gymnasium',
      }),
      PuzzlePiece.create({
        key: 'cat.apprenticeship.appr.probe-bank',
        category: 'apprenticeship',
        title: { en: 'Bank clerk', de: 'Bankkauffrau' },
        shortDescription: { en: 'Bank training', de: 'Bankausbildung' },
        entityType: 'apprenticeship',
        entityId: 'appr.probe-bank',
      }),
    ]);
    const user = await User.create({
      email: `bank-bachelor-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'realschulabschluss' } },
      lastSimulationResult: {
        results: {
          evaluationFlow: {
            ranked: {
              nextSteps: [
                { userEvaluation: 'keep', step: { escoId: 'esco-probe-zoo' } },
              ],
              outsideTheBox: [],
            },
          },
        },
      },
    });
    const puzzle = await getOrCreateWorkspace(user._id);
    const path = puzzle.paths[0];
    path.nodes = [
      {
        instanceId: 'real',
        pieceId: realschulePiece._id,
        pieceKey: 'edu.realschulabschluss',
        entityType: 'schoolform',
        entityId: 'school.probe-realschule',
        parentInstanceId: null,
        locked: true,
        source: 'profile',
        addedAt: new Date(),
        snapshot: { category: 'school', title: { en: 'Realschule', de: 'Realschule' } },
      },
      {
        instanceId: 'gym',
        pieceId: gymnasiumPiece._id,
        pieceKey: 'school.probe-gymnasium',
        entityType: 'schoolform',
        entityId: 'school.probe-gymnasium',
        parentInstanceId: 'real',
        locked: false,
        source: 'user',
        addedAt: new Date(),
        snapshot: { category: 'school', title: { en: 'Gymnasium', de: 'Gymnasium' } },
      },
      {
        instanceId: 'bank',
        pieceId: bankPiece._id,
        pieceKey: 'appr.probe-bank',
        entityType: 'apprenticeship',
        entityId: 'appr.probe-bank',
        parentInstanceId: 'gym',
        locked: false,
        source: 'user',
        addedAt: new Date(),
        snapshot: { category: 'apprenticeship', title: { en: 'Bank clerk', de: 'Bankkauffrau' } },
      },
    ];
    puzzle.markModified('paths');
    await puzzle.save();

    const next = await getNextSteps(user._id, { pathId: path.pathId });
    const bachelor = next.steps.find((step) => step.piece.entityId === 'stud.probe-zoo.bachelor');
    expect(bachelor).toBeTruthy();
    const added = await appendPiece(user._id, {
      pathId: path.pathId,
      pieceId: bachelor.piece.id,
    });
    const tip = added.activePath.nodes[added.activePath.nodes.length - 1];
    expect(tip.entityType).toBe('studyProgram');
    expect(tip.entityId).toBe('stud.probe-zoo.bachelor');
  });

  test('loads three roles at a time from a ranked pool of 99', async () => {
    const total = NEXT_STEPS_POOL_PER_CATEGORY + 1;
    const ranks = Array.from({ length: total }, (_, index) => index + 1);
    const idFor = (rank) => `esco-pool-${String(rank).padStart(3, '0')}`;
    await Apprenticeship.create({
      key: 'appr.pool-roles',
      title: { en: 'Pool trade', de: 'Pool-Ausbildung' },
      shortDescription: { en: 'Pool trade', de: 'Pool-Ausbildung' },
    });
    await Promise.all(ranks.map((rank) => (
      CareerPath.create(role(idFor(rank), `Role ${String(rank).padStart(3, '0')}`))
    )));
    await Promise.all(ranks.map((rank) => Link.create({
      fromType: 'apprenticeship',
      fromId: 'appr.pool-roles',
      toType: 'role',
      toId: idFor(rank),
      relationType: 'leads_to',
      directed: true,
      strength: rank <= NEXT_STEPS_POOL_PER_CATEGORY ? 3 : 1,
    })));
    const apprenticeshipPiece = await PuzzlePiece.create({
      key: 'cat.apprenticeship.appr.pool-roles',
      category: 'apprenticeship',
      title: { en: 'Pool trade', de: 'Pool-Ausbildung' },
      shortDescription: { en: 'Pool trade', de: 'Pool-Ausbildung' },
      entityType: 'apprenticeship',
      entityId: 'appr.pool-roles',
    });

    const user = await User.create({
      email: `pool-roles-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
    });
    const puzzle = await getOrCreateWorkspace(user._id);
    const path = puzzle.paths[0];
    path.nodes = [
      {
        instanceId: 'appr',
        pieceId: apprenticeshipPiece._id,
        pieceKey: apprenticeshipPiece.key,
        entityType: 'apprenticeship',
        entityId: 'appr.pool-roles',
        parentInstanceId: null,
        locked: false,
        source: 'user',
        addedAt: new Date(),
        snapshot: { category: 'apprenticeship', title: { en: 'Pool trade', de: 'Pool-Ausbildung' } },
      },
    ];
    puzzle.markModified('paths');
    await puzzle.save();

    const occupationIds = (result) => result.steps
      .filter((step) => step.piece.category === 'occupation')
      .map((step) => step.piece.entityId);

    const first = await getNextSteps(user._id, { pathId: path.pathId });
    expect(first.optionCounts.occupation).toBe(NEXT_STEPS_POOL_PER_CATEGORY);
    expect(occupationIds(first)).toEqual([idFor(1), idFor(2), idFor(3)]);

    const second = await getNextSteps(user._id, {
      pathId: path.pathId,
      pages: { occupation: NEXT_STEPS_PER_CATEGORY },
    });
    expect(occupationIds(second)).toEqual([idFor(4), idFor(5), idFor(6)]);

    const last = await getNextSteps(user._id, {
      pathId: path.pathId,
      pages: { occupation: NEXT_STEPS_POOL_PER_CATEGORY - NEXT_STEPS_PER_CATEGORY },
    });
    expect(occupationIds(last)).toEqual([
      idFor(NEXT_STEPS_POOL_PER_CATEGORY - 2),
      idFor(NEXT_STEPS_POOL_PER_CATEGORY - 1),
      idFor(NEXT_STEPS_POOL_PER_CATEGORY),
    ]);
    expect(occupationIds(last)).not.toContain(idFor(total));
  });
});

describe('credential continuations', () => {
  function schoolForm(key, name, category, qualifications) {
    return SchoolForm.create({
      key,
      title: { en: name, de: name },
      category,
      qualifications,
    });
  }

  function schoolLink(fromId, toId, relationType, strength) {
    return Link.create({
      fromType: 'schoolform',
      fromId,
      toType: 'schoolform',
      toId,
      relationType,
      directed: true,
      strength,
    });
  }

  async function realschuleLadder() {
    await Promise.all([
      schoolForm('school.realschule', 'Realschule', 'allgemeinbildend', ['realschulabschluss']),
      schoolForm('school.gymnasium', 'Gymnasium', 'allgemeinbildend', [
        'realschulabschluss',
        'fachabitur',
        'abitur',
      ]),
      schoolForm('school.abendgymnasium', 'Abendgymnasium', 'zweiter_bildungsweg', [
        'fachabitur',
        'abitur',
      ]),
      schoolForm('school.kolleg', 'Kolleg', 'zweiter_bildungsweg', ['fachabitur', 'abitur']),
      schoolForm(
        'school.berufliches-gymnasium-bzw-fachgymnasium',
        'Berufliches Gymnasium',
        'beruflich',
        ['fachabitur', 'abitur']
      ),
      schoolForm('school.fachoberschule', 'Fachoberschule', 'beruflich', [
        'fachabitur',
        'fachgebundene_hochschulreife',
        'abitur',
      ]),
      schoolForm('school.berufsoberschule', 'Berufsoberschule', 'beruflich', [
        'fachgebundene_hochschulreife',
        'abitur',
      ]),
      schoolForm('school.berufsfachschule', 'Berufsfachschule', 'beruflich', [
        'hauptschulabschluss',
        'realschulabschluss',
        'schulischer_berufsabschluss',
        'fachabitur',
      ]),
      schoolForm('school.fachschule', 'Fachschule', 'beruflich', [
        'fachabitur',
        'techniker',
        'meister',
        'staatlich_gepruefter_betriebswirt',
        'staatlich_anerkannter_erzieher',
      ]),
      schoolForm('school.abendrealschule', 'Abendrealschule', 'zweiter_bildungsweg', [
        'realschulabschluss',
      ]),
      schoolForm('school.berufsvorbereitungsjahr', 'Berufsvorbereitungsjahr', 'beruflich', [
        'none',
        'hauptschulabschluss',
      ]),
      schoolForm('school.berufsschule', 'Berufsschule', 'beruflich', [
        'hauptschulabschluss',
        'realschulabschluss',
        'anerkannter_ausbildungsberuf',
      ]),
      schoolForm('school.hauptschule', 'Hauptschule', 'allgemeinbildend', ['hauptschulabschluss']),
    ]);

    await Promise.all([
      schoolLink('school.realschule', 'school.gymnasium', 'advancement', 2),
      schoolLink('school.realschule', 'school.berufliches-gymnasium-bzw-fachgymnasium', 'advancement', 3),
      schoolLink('school.realschule', 'school.fachoberschule', 'advancement', 3),
      schoolLink('school.realschule', 'school.berufsfachschule', 'alternative', 2),
      schoolLink('school.realschule', 'school.berufsoberschule', 'alternative', 2),
      schoolLink('school.realschule', 'school.abendgymnasium', 'alternative', 2),
      schoolLink('school.realschule', 'school.kolleg', 'alternative', 2),
      schoolLink('school.realschule', 'school.abendrealschule', 'alternative', 1),
      schoolLink('school.realschule', 'school.berufsvorbereitungsjahr', 'alternative', 1),
      schoolLink('school.berufsschule', 'school.fachschule', 'advancement', 3),
      schoolLink('school.berufsschule', 'school.berufsoberschule', 'advancement', 3),
      schoolLink('school.berufsschule', 'school.fachoberschule', 'alternative', 2),
      schoolLink('school.gymnasium', 'school.abendgymnasium', 'alternative', 2),
      schoolLink('school.gymnasium', 'school.fachoberschule', 'alternative', 2),
      schoolLink('school.gymnasium', 'school.berufsoberschule', 'alternative', 2),
    ]);

    await Apprenticeship.create({
      key: 'appr.baker',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Bäckerei' },
    });
    await Apprenticeship.create({
      key: 'appr.other',
      title: { en: 'Other trade', de: 'Anderer Beruf' },
      shortDescription: { en: 'Another training', de: 'Andere Ausbildung' },
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.realschule',
      toType: 'apprenticeship',
      toId: 'appr.baker',
      relationType: 'leads_to',
      directed: true,
      strength: 1,
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.realschule',
      toType: 'apprenticeship',
      toId: 'appr.other',
      relationType: 'leads_to',
      directed: true,
      strength: 1,
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'apprenticeship',
      toId: 'appr.other',
      relationType: 'leads_to',
      directed: true,
      strength: 1,
    });
    await CareerPath.create(role('esco-baker', 'Baker'));
    await Link.create({
      fromType: 'apprenticeship',
      fromId: 'appr.baker',
      toType: 'role',
      toId: 'esco-baker',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
  }

  function rsaThenApprenticeship() {
    return {
      nodes: [
        {
          instanceId: 'edu',
          pieceKey: 'edu.realschulabschluss',
          parentInstanceId: null,
          snapshot: { category: 'school' },
        },
        {
          instanceId: 'appr',
          pieceKey: 'cat.apprenticeship.appr.baker',
          parentInstanceId: 'edu',
          entityType: 'apprenticeship',
          entityId: 'appr.baker',
          snapshot: { category: 'apprenticeship' },
        },
      ],
    };
  }

  test('keeps school routes open after a Realschulabschluss and an apprenticeship', async () => {
    await realschuleLadder();
    const path = rsaThenApprenticeship();
    const steps = await generateCredentialContinuations({
      path,
      tip: path.nodes[1],
      profileDegree: 'realschulabschluss',
      stageCategory: 'apprenticeship',
      excludeKeys: new Set(['apprenticeship:appr.baker']),
    });
    const ids = steps.map((step) => step.piece.entityId).sort();
    expect(ids).toEqual([
      'school.abendgymnasium',
      'school.berufliches-gymnasium-bzw-fachgymnasium',
      'school.berufsfachschule',
      'school.berufsoberschule',
      'school.fachoberschule',
      'school.fachschule',
      'school.gymnasium',
      'school.kolleg',
    ]);
    expect(ids).not.toContain('appr.other');
    expect(ids).not.toContain('school.abendrealschule');
    expect(ids).not.toContain('school.berufsvorbereitungsjahr');

    const categoryOf = (entityId) => steps.find((step) => step.piece.entityId === entityId).piece.category;
    expect(categoryOf('school.gymnasium')).toBe('school');
    expect(categoryOf('school.abendgymnasium')).toBe('school');
    expect(categoryOf('school.kolleg')).toBe('school');
    expect(categoryOf('school.fachoberschule')).toBe('further_education');
    expect(categoryOf('school.fachschule')).toBe('further_education');
    expect(steps.every((step) => step.edge.metadata.credentialContinuation === true)).toBe(true);
  });

  test('drops routes to a certificate the path already holds and keeps Fachschule', async () => {
    await realschuleLadder();
    const programs = ['aaa', 'bbb', 'ccc', 'ddd'];
    await Promise.all(programs.map((name) => StudyProgram.create({
      subjectKey: `stud.${name}`,
      key: `stud.${name}.bachelor`,
      degreeLevel: 'bachelor',
      title: { en: name, de: name },
    })));
    await Promise.all(programs.map((name) => Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'studyProgram',
      toId: `stud.${name}.bachelor`,
      relationType: 'leads_to',
      directed: true,
      strength: 1,
    })));

    const path = {
      nodes: [
        {
          instanceId: 'edu',
          pieceKey: 'edu.abitur',
          parentInstanceId: null,
          snapshot: { category: 'school' },
        },
        {
          instanceId: 'appr',
          pieceKey: 'cat.apprenticeship.appr.baker',
          parentInstanceId: 'edu',
          entityType: 'apprenticeship',
          entityId: 'appr.baker',
          snapshot: { category: 'apprenticeship' },
        },
      ],
    };
    const steps = await generateCredentialContinuations({
      path,
      tip: path.nodes[1],
      profileDegree: 'abitur',
      stageCategory: 'apprenticeship',
    });
    const ids = steps.map((step) => step.piece.entityId);
    expect(ids).not.toContain('school.gymnasium');
    expect(ids).not.toContain('school.abendgymnasium');
    expect(ids).not.toContain('school.fachoberschule');
    expect(ids).not.toContain('school.berufsoberschule');
    expect(ids).not.toContain('appr.other');
    expect(ids).toContain('school.fachschule');
    const programsOffered = ids.filter((id) => id.startsWith('stud.'));
    expect(programsOffered).toHaveLength(3);
    expect(steps.find((step) => step.piece.entityId === 'school.fachschule').piece.category)
      .toBe('further_education');
  });

  test('reads a named Realschule even when the profile piece key is still a degree', async () => {
    await realschuleLadder();
    const path = {
      nodes: [
        {
          instanceId: 'edu',
          pieceKey: 'edu.masters',
          entityType: 'schoolform',
          entityId: 'school.realschule',
          parentInstanceId: null,
          snapshot: { category: 'school' },
        },
        {
          instanceId: 'appr',
          pieceKey: 'cat.apprenticeship.appr.baker',
          parentInstanceId: 'edu',
          entityType: 'apprenticeship',
          entityId: 'appr.baker',
          snapshot: { category: 'apprenticeship' },
        },
      ],
    };
    const steps = await generateCredentialContinuations({
      path,
      tip: path.nodes[1],
      profileDegree: 'masters',
      stageCategory: 'apprenticeship',
    });
    const ids = steps.map((step) => step.piece.entityId);
    expect(ids).toContain('school.gymnasium');
    expect(ids).toContain('school.abendgymnasium');
    expect(ids).toContain('school.kolleg');
    expect(ids).toContain('school.fachoberschule');
    expect(ids).toContain('school.fachschule');
    expect(ids).not.toContain('appr.other');
  });

  test('offers nothing further from earlier certificates once a degree is on the path', async () => {
    await realschuleLadder();
    const path = rsaThenApprenticeship();
    path.nodes.push({
      instanceId: 'degree',
      pieceKey: 'edu.bachelors',
      parentInstanceId: 'appr',
      snapshot: { category: 'university' },
    });
    const steps = await generateCredentialContinuations({
      path,
      tip: path.nodes[2],
      profileDegree: 'realschulabschluss',
      stageCategory: 'university',
    });
    expect(steps).toEqual([]);
  });

  test('stops using an earlier school certificate once a degree is on the path', async () => {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      category: 'allgemeinbildend',
      qualifications: ['abitur'],
    });
    await Apprenticeship.create({
      key: 'appr.baker',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery', de: 'Bäckerei' },
      entryLevel: ['abitur'],
    });
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Computer science', de: 'Informatik' },
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
    });
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.master',
      degreeLevel: 'master',
      title: { en: 'Computer science master', de: 'Informatik Master' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.other',
      key: 'stud.other.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Other bachelor', de: 'Anderer Bachelor' },
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.informatik.bachelor',
      toType: 'studyProgram',
      toId: 'stud.informatik.master',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });

    const school = {
      instanceId: 'school',
      pieceKey: 'profile.custom',
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
      parentInstanceId: null,
      locked: true,
      snapshot: {
        category: 'school',
        credential: { qualification: 'abitur', orientation: null },
      },
    };
    const degree = {
      instanceId: 'degree',
      pieceKey: 'cat.studyProgram.stud.informatik.bachelor',
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
      parentInstanceId: 'school',
      snapshot: { category: 'university' },
    };
    const path = { nodes: [school, degree] };

    expect(readExplicitCredentials(path, school).map((item) => item.qualification)).toEqual(['abitur']);
    expect(readExplicitCredentials(path, degree)).toEqual([]);

    const steps = await generateLinkSteps({
      sources: [{ entityType: 'studyProgram', entityId: 'stud.informatik.bachelor' }],
      allowedCategories: ['university', 'occupation', 'further_education', 'apprenticeship'],
      stageCategory: 'university',
      credentials: readExplicitCredentials(path, degree),
    });
    const ids = steps.map((step) => step.piece.entityId);
    expect(ids).toContain('stud.informatik.master');
    expect(ids).not.toContain('stud.other.bachelor');
    expect(ids).not.toContain('appr.baker');
  });

  test('offers a master after a bachelor and a later role, and the next stage after a Staatsexamen', async () => {
    await Promise.all([
      StudyProgram.create({
        subjectKey: 'stud.informatik',
        key: 'stud.informatik.bachelor',
        degreeLevel: 'bachelor',
        title: { en: 'Computer science', de: 'Informatik' },
      }),
      StudyProgram.create({
        subjectKey: 'stud.informatik',
        key: 'stud.informatik.master',
        degreeLevel: 'master',
        title: { en: 'Computer science master', de: 'Informatik Master' },
      }),
      ...['alfa', 'bravo', 'charlie'].map((name) => StudyProgram.create({
        subjectKey: `stud.${name}`,
        key: `stud.${name}.master`,
        degreeLevel: 'master',
        title: { en: name, de: name },
      })),
      StudyProgram.create({
        subjectKey: 'stud.rechtswissenschaft',
        key: 'stud.rechtswissenschaft.staatsexamen',
        degreeLevel: 'staatsexamen',
        title: { en: 'Law', de: 'Rechtswissenschaft' },
      }),
      StudyProgram.create({
        subjectKey: 'stud.rechtswissenschaft',
        key: 'stud.rechtswissenschaft.staatsexamen-2',
        degreeLevel: 'staatsexamen-2',
        title: { en: 'Law second exam', de: 'Zweites Staatsexamen' },
      }),
      StudyProgram.create({
        subjectKey: 'stud.wirtschaftsrecht',
        key: 'stud.wirtschaftsrecht.master',
        degreeLevel: 'master',
        title: { en: 'Business law', de: 'Wirtschaftsrecht' },
      }),
      StudyProgram.create({
        subjectKey: 'stud.wirtschaftsrecht',
        key: 'stud.wirtschaftsrecht.bachelor',
        degreeLevel: 'bachelor',
        title: { en: 'Business law bachelor', de: 'Wirtschaftsrecht Bachelor' },
      }),
    ]);
    await CareerPath.create(role('esco-dev', 'Developer'));
    await Promise.all([
      Link.create({
        fromType: 'studyProgram',
        fromId: 'stud.informatik.bachelor',
        toType: 'studyProgram',
        toId: 'stud.informatik.master',
        relationType: 'leads_to',
        directed: true,
        strength: 3,
      }),
      ...['alfa', 'bravo', 'charlie'].map((name) => Link.create({
        fromType: 'studyProgram',
        fromId: 'stud.informatik.bachelor',
        toType: 'studyProgram',
        toId: `stud.${name}.master`,
        relationType: 'leads_to',
        directed: true,
        strength: 1,
      })),
      Link.create({
        fromType: 'studyProgram',
        fromId: 'stud.informatik.bachelor',
        toType: 'role',
        toId: 'esco-dev',
        relationType: 'leads_to',
        directed: true,
        strength: 3,
      }),
      Link.create({
        fromType: 'studyProgram',
        fromId: 'stud.rechtswissenschaft.staatsexamen',
        toType: 'studyProgram',
        toId: 'stud.rechtswissenschaft.staatsexamen-2',
        relationType: 'leads_to',
        directed: true,
        strength: 3,
      }),
      Link.create({
        fromType: 'studyProgram',
        fromId: 'stud.rechtswissenschaft.staatsexamen',
        toType: 'studyProgram',
        toId: 'stud.wirtschaftsrecht.master',
        relationType: 'leads_to',
        directed: true,
        strength: 2,
      }),
      Link.create({
        fromType: 'studyProgram',
        fromId: 'stud.rechtswissenschaft.staatsexamen',
        toType: 'studyProgram',
        toId: 'stud.wirtschaftsrecht.bachelor',
        relationType: 'leads_to',
        directed: true,
        strength: 2,
      }),
    ]);

    const bachelorPath = {
      nodes: [
        {
          instanceId: 'degree',
          pieceKey: 'cat.studyProgram.stud.informatik.bachelor',
          parentInstanceId: null,
          entityType: 'studyProgram',
          entityId: 'stud.informatik.bachelor',
          snapshot: { category: 'university' },
        },
        {
          instanceId: 'job',
          pieceKey: 'esco.esco-dev',
          parentInstanceId: 'degree',
          entityType: 'role',
          entityId: 'esco-dev',
          snapshot: { category: 'occupation' },
        },
      ],
    };
    const whileStudying = await generateCredentialContinuations({
      path: { nodes: [bachelorPath.nodes[0]] },
      tip: bachelorPath.nodes[0],
      stageCategory: 'university',
    });
    expect(whileStudying).toEqual([]);

    const afterWork = await generateCredentialContinuations({
      path: bachelorPath,
      tip: bachelorPath.nodes[1],
      stageCategory: 'occupation',
      excludeKeys: new Set(['studyProgram:stud.informatik.bachelor', 'role:esco-dev']),
    });
    const masterIds = afterWork.map((step) => step.piece.entityId);
    expect(masterIds).toHaveLength(3);
    expect(masterIds).toContain('stud.informatik.master');
    expect(masterIds.every((id) => id.endsWith('.master'))).toBe(true);
    expect(afterWork.every((step) => step.piece.category === 'university')).toBe(true);
    expect(afterWork.every((step) => step.edge.metadata.credentialContinuation === true)).toBe(true);

    const examPath = {
      nodes: [
        {
          instanceId: 'exam',
          pieceKey: 'cat.studyProgram.stud.rechtswissenschaft.staatsexamen',
          parentInstanceId: null,
          entityType: 'studyProgram',
          entityId: 'stud.rechtswissenschaft.staatsexamen',
          snapshot: { category: 'university' },
        },
        {
          instanceId: 'job',
          pieceKey: 'esco.esco-dev',
          parentInstanceId: 'exam',
          entityType: 'role',
          entityId: 'esco-dev',
          snapshot: { category: 'occupation' },
        },
      ],
    };
    const afterExam = await generateCredentialContinuations({
      path: examPath,
      tip: examPath.nodes[1],
      stageCategory: 'occupation',
      excludeKeys: new Set(['studyProgram:stud.rechtswissenschaft.staatsexamen', 'role:esco-dev']),
    });
    const examIds = afterExam.map((step) => step.piece.entityId).sort();
    expect(examIds).toEqual([
      'stud.rechtswissenschaft.staatsexamen-2',
      'stud.wirtschaftsrecht.master',
    ]);
  });

  test('adds that master after the role', async () => {
    await ensurePuzzleCatalogSeeded();
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Computer science', de: 'Informatik' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.master',
      degreeLevel: 'master',
      title: { en: 'Computer science master', de: 'Informatik Master' },
    });
    await CareerPath.create(role('esco-dev', 'Developer'));
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.informatik.bachelor',
      toType: 'studyProgram',
      toId: 'stud.informatik.master',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.informatik.bachelor',
      toType: 'role',
      toId: 'esco-dev',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    const degreePiece = await PuzzlePiece.create({
      key: 'cat.studyProgram.stud.informatik.bachelor',
      category: 'university',
      title: { en: 'Computer science', de: 'Informatik' },
      shortDescription: { en: 'Bachelor', de: 'Bachelor' },
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
    });
    const rolePiece = await ensurePieceFromCareerPath(
      await CareerPath.findOne({ escoId: 'esco-dev' }).lean()
    );
    const user = await User.create({
      email: `master-after-role-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'bachelors' } },
    });
    const puzzle = await getOrCreateWorkspace(user._id);
    const path = puzzle.paths[0];
    path.nodes = [
      {
        instanceId: 'degree',
        pieceId: degreePiece._id,
        pieceKey: degreePiece.key,
        parentInstanceId: null,
        entityType: 'studyProgram',
        entityId: 'stud.informatik.bachelor',
        locked: true,
        source: 'profile',
        addedAt: new Date(),
        snapshot: {
          category: 'university',
          title: degreePiece.title,
          shortDescription: degreePiece.shortDescription,
        },
      },
      {
        instanceId: 'job',
        pieceId: rolePiece._id,
        pieceKey: rolePiece.key,
        parentInstanceId: 'degree',
        entityType: 'role',
        entityId: 'esco-dev',
        locked: false,
        source: 'user',
        addedAt: new Date(),
        snapshot: {
          category: 'occupation',
          title: rolePiece.title,
          shortDescription: rolePiece.shortDescription,
        },
      },
    ];
    path.gapBeforeInstanceId = null;
    path.gapAfterInstanceId = null;
    puzzle.markModified('paths');
    await puzzle.save();

    const next = await getNextSteps(user._id, { pathId: path.pathId });
    const master = next.steps.find((step) => step.piece.entityId === 'stud.informatik.master');
    expect(master.piece.category).toBe('university');
    expect(master.edge.metadata.credentialContinuation).toBe(true);
    const added = await appendPiece(user._id, { pathId: path.pathId, pieceId: master.piece.id });
    const tip = added.activePath.nodes[added.activePath.nodes.length - 1];
    expect(tip.entityType).toBe('studyProgram');
    expect(tip.entityId).toBe('stud.informatik.master');
  });

  test('does not add credential routes while a gap is open', async () => {
    await ensurePuzzleCatalogSeeded();
    await realschuleLadder();
    const user = await User.create({
      email: `gap-lookback-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'realschulabschluss' } },
    });
    const edu = await PuzzlePiece.findOne({ key: 'edu.realschulabschluss' }).lean();
    const baker = await PuzzlePiece.create({
      key: 'cat.apprenticeship.appr.baker',
      category: 'apprenticeship',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Bäckerei' },
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
    });
    const rolePiece = await ensurePieceFromCareerPath(
      await CareerPath.findOne({ escoId: 'esco-baker' }).lean()
    );
    const puzzle = await getOrCreateWorkspace(user._id);
    const path = puzzle.paths[0];
    path.nodes = [
      {
        instanceId: 'edu',
        pieceId: edu._id,
        pieceKey: edu.key,
        parentInstanceId: null,
        locked: true,
        source: 'profile',
        addedAt: new Date(),
        snapshot: { category: 'school', title: edu.title, shortDescription: edu.shortDescription },
      },
      {
        instanceId: 'appr',
        pieceId: baker._id,
        pieceKey: baker.key,
        entityType: 'apprenticeship',
        entityId: 'appr.baker',
        parentInstanceId: 'edu',
        locked: true,
        source: 'profile',
        addedAt: new Date(),
        snapshot: {
          category: 'apprenticeship',
          title: baker.title,
          shortDescription: baker.shortDescription,
        },
      },
      {
        instanceId: 'job',
        pieceId: rolePiece._id,
        pieceKey: rolePiece.key,
        entityType: 'role',
        entityId: 'esco-baker',
        parentInstanceId: 'appr',
        locked: false,
        source: 'user',
        addedAt: new Date(),
        snapshot: {
          category: 'occupation',
          title: rolePiece.title,
          shortDescription: rolePiece.shortDescription,
        },
      },
    ];
    path.gapBeforeInstanceId = null;
    path.gapAfterInstanceId = null;
    puzzle.markModified('paths');
    await puzzle.save();

    const open = await getNextSteps(user._id, { pathId: path.pathId });
    expect(open.steps.map((step) => step.piece.entityId)).toContain('school.gymnasium');

    path.gapBeforeInstanceId = 'job';
    path.gapAfterInstanceId = 'appr';
    puzzle.markModified('paths');
    await puzzle.save();

    const bridged = await getNextSteps(user._id, { pathId: path.pathId });
    expect(bridged.steps.map((step) => step.piece.entityId)).not.toContain('school.gymnasium');
    expect(bridged.gap).toEqual({ targetInstanceId: 'job', fromInstanceId: 'appr' });

    const gymnasium = open.steps.find((step) => step.piece.entityId === 'school.gymnasium');
    await expect(
      appendPiece(user._id, {
        pathId: path.pathId,
        pieceId: gymnasium.piece.id,
        credential: { qualification: 'abitur' },
      })
    ).rejects.toMatchObject({ status: 400 });
  });

  test('offers an Abitur school in the hole before a bachelor and closes it', async () => {
    await ensurePuzzleCatalogSeeded();
    await realschuleLadder();
    await StudyProgram.create({
      subjectKey: 'stud.biotechnologie',
      key: 'stud.biotechnologie.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Biotechnology', de: 'Biotechnologie' },
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
    });
    const user = await User.create({
      email: `gap-abitur-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'realschulabschluss' } },
    });
    const edu = await PuzzlePiece.findOne({ key: 'edu.realschulabschluss' }).lean();
    const baker = await PuzzlePiece.create({
      key: 'cat.apprenticeship.appr.baker.gap',
      category: 'apprenticeship',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Bäckerei' },
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
    });
    const gymPiece = await PuzzlePiece.create({
      key: 'cat.schoolform.school.gymnasium.gap',
      category: 'school',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      shortDescription: { en: 'Gymnasium', de: 'Gymnasium' },
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
    });
    const programPiece = await PuzzlePiece.create({
      key: 'cat.studyProgram.stud.biotechnologie.bachelor',
      category: 'university',
      title: { en: 'Biotechnology', de: 'Biotechnologie' },
      shortDescription: { en: 'Bachelor', de: 'Bachelor' },
      entityType: 'studyProgram',
      entityId: 'stud.biotechnologie.bachelor',
    });
    const puzzle = await getOrCreateWorkspace(user._id);
    const path = puzzle.paths[0];
    path.nodes = [
      {
        instanceId: 'edu',
        pieceId: edu._id,
        pieceKey: edu.key,
        parentInstanceId: null,
        locked: true,
        source: 'profile',
        addedAt: new Date(),
        snapshot: { category: 'school', title: edu.title, shortDescription: edu.shortDescription },
      },
      {
        instanceId: 'appr',
        pieceId: baker._id,
        pieceKey: baker.key,
        entityType: 'apprenticeship',
        entityId: 'appr.baker',
        parentInstanceId: 'edu',
        locked: true,
        source: 'profile',
        addedAt: new Date(),
        snapshot: {
          category: 'apprenticeship',
          title: baker.title,
          shortDescription: baker.shortDescription,
        },
      },
      {
        instanceId: 'gym',
        pieceId: gymPiece._id,
        pieceKey: gymPiece.key,
        entityType: 'schoolform',
        entityId: 'school.gymnasium',
        parentInstanceId: 'appr',
        locked: false,
        source: 'user',
        addedAt: new Date(),
        snapshot: {
          category: 'school',
          title: gymPiece.title,
          shortDescription: gymPiece.shortDescription,
          credential: { qualification: 'abitur', orientation: null },
        },
      },
      {
        instanceId: 'degree',
        pieceId: programPiece._id,
        pieceKey: programPiece.key,
        entityType: 'studyProgram',
        entityId: 'stud.biotechnologie.bachelor',
        parentInstanceId: 'gym',
        locked: false,
        source: 'user',
        addedAt: new Date(),
        snapshot: {
          category: 'university',
          title: programPiece.title,
          shortDescription: programPiece.shortDescription,
        },
      },
    ];
    path.gapBeforeInstanceId = null;
    path.gapAfterInstanceId = null;
    puzzle.markModified('paths');
    await puzzle.save();

    const opened = await deleteLockedProfileNode(user._id, path.pathId, 'gym');
    expect(opened.activePath.gapBeforeInstanceId).toBe('degree');
    expect(opened.activePath.gapAfterInstanceId).toBe('appr');
    expect(opened.activePath.nodes.map((item) => item.instanceId)).toEqual(['edu', 'appr', 'degree']);

    const next = await getNextSteps(user._id, { pathId: path.pathId });
    const offered = next.steps.map((step) => step.piece.entityId).sort();
    expect(offered).toEqual([
      'school.abendgymnasium',
      'school.berufliches-gymnasium-bzw-fachgymnasium',
      'school.berufsoberschule',
      'school.fachoberschule',
      'school.gymnasium',
      'school.kolleg',
    ]);

    const gymnasium = next.steps.find((step) => step.piece.entityId === 'school.gymnasium');
    const closed = await appendPiece(user._id, {
      pathId: path.pathId,
      pieceId: gymnasium.piece.id,
      credential: { qualification: 'abitur' },
    });
    expect(closed.activePath.gapBeforeInstanceId).toBeNull();
    expect(closed.activePath.gapAfterInstanceId).toBeNull();
    const closedNodes = closed.activePath.nodes;
    expect(closedNodes.map((item) => item.entityId || item.pieceKey)).toEqual([
      'edu.realschulabschluss',
      'appr.baker',
      'school.gymnasium',
      'stud.biotechnologie.bachelor',
    ]);
    expect(closedNodes[2].snapshot.credential).toEqual({
      qualification: 'abitur',
      orientation: null,
    });
    expect(closedNodes[3].parentInstanceId).toBe(closedNodes[2].instanceId);
  });

  test('keeps the hole open when the school certificate does not open the bachelor', async () => {
    await ensurePuzzleCatalogSeeded();
    await realschuleLadder();
    await StudyProgram.create({
      subjectKey: 'stud.biotechnologie.fach',
      key: 'stud.biotechnologie.fach.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Biotechnology', de: 'Biotechnologie' },
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
    });
    const user = await User.create({
      email: `gap-fachabitur-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'realschulabschluss' } },
    });
    const edu = await PuzzlePiece.findOne({ key: 'edu.realschulabschluss' }).lean();
    const baker = await PuzzlePiece.create({
      key: 'cat.apprenticeship.appr.baker.fachgap',
      category: 'apprenticeship',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Bäckerei' },
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
    });
    const programPiece = await PuzzlePiece.create({
      key: 'cat.studyProgram.stud.biotechnologie.fach.bachelor',
      category: 'university',
      title: { en: 'Biotechnology', de: 'Biotechnologie' },
      shortDescription: { en: 'Bachelor', de: 'Bachelor' },
      entityType: 'studyProgram',
      entityId: 'stud.biotechnologie.fach.bachelor',
    });
    const puzzle = await getOrCreateWorkspace(user._id);
    const path = puzzle.paths[0];
    path.nodes = [
      {
        instanceId: 'edu',
        pieceId: edu._id,
        pieceKey: edu.key,
        parentInstanceId: null,
        locked: true,
        source: 'profile',
        addedAt: new Date(),
        snapshot: { category: 'school', title: edu.title, shortDescription: edu.shortDescription },
      },
      {
        instanceId: 'appr',
        pieceId: baker._id,
        pieceKey: baker.key,
        entityType: 'apprenticeship',
        entityId: 'appr.baker',
        parentInstanceId: 'edu',
        locked: true,
        source: 'profile',
        addedAt: new Date(),
        snapshot: {
          category: 'apprenticeship',
          title: baker.title,
          shortDescription: baker.shortDescription,
        },
      },
      {
        instanceId: 'degree',
        pieceId: programPiece._id,
        pieceKey: programPiece.key,
        entityType: 'studyProgram',
        entityId: 'stud.biotechnologie.fach.bachelor',
        parentInstanceId: 'appr',
        locked: false,
        source: 'user',
        addedAt: new Date(),
        snapshot: {
          category: 'university',
          title: programPiece.title,
          shortDescription: programPiece.shortDescription,
        },
      },
    ];
    path.gapBeforeInstanceId = 'degree';
    path.gapAfterInstanceId = 'appr';
    puzzle.markModified('paths');
    await puzzle.save();

    const next = await getNextSteps(user._id, { pathId: path.pathId });
    const gymnasium = next.steps.find((step) => step.piece.entityId === 'school.gymnasium');
    const leftOpen = await appendPiece(user._id, {
      pathId: path.pathId,
      pieceId: gymnasium.piece.id,
      credential: { qualification: 'fachabitur' },
    });
    expect(leftOpen.activePath.gapBeforeInstanceId).toBe('degree');
    const nodes = leftOpen.activePath.nodes;
    expect(nodes.map((item) => item.entityId || item.pieceKey)).toEqual([
      'edu.realschulabschluss',
      'appr.baker',
      'school.gymnasium',
      'stud.biotechnologie.fach.bachelor',
    ]);
    expect(nodes[2].snapshot.credential.qualification).toBe('fachabitur');
    expect(nodes[3].parentInstanceId).toBe(nodes[2].instanceId);
  });

  test('adds a Gymnasium continuation and rejects a school form the certificate no longer opens', async () => {
    await ensurePuzzleCatalogSeeded();
    await realschuleLadder();
    const user = await User.create({
      email: `append-lookback-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'realschulabschluss' } },
    });
    const bakerSteps = await generateLinkSteps({
      sources: [{ entityType: 'schoolform', entityId: 'school.realschule' }],
      allowedCategories: ['apprenticeship'],
      stageCategory: 'school',
    });
    const baker = bakerSteps.find((step) => step.piece.entityId === 'appr.baker');
    const withApprenticeship = await appendPiece(user._id, { pieceId: baker.piece.id });
    const pathId = withApprenticeship.activePath.pathId;

    const next = await getNextSteps(user._id, { pathId });
    const offered = next.steps.map((step) => step.piece.entityId);
    expect(offered).toContain('school.gymnasium');
    expect(offered).toContain('school.abendgymnasium');
    expect(offered).toContain('school.fachschule');
    expect(offered).toContain('esco-baker');
    expect(offered).not.toContain('appr.other');

    const hauptschule = await PuzzlePiece.create({
      key: 'cat.schoolform.school.hauptschule',
      category: 'school',
      title: { en: 'Hauptschule', de: 'Hauptschule' },
      shortDescription: { en: 'Hauptschule', de: 'Hauptschule' },
      entityType: 'schoolform',
      entityId: 'school.hauptschule',
    });
    await expect(
      appendPiece(user._id, { pathId, pieceId: String(hauptschule._id) })
    ).rejects.toMatchObject({
      status: 400,
      message: 'Selected piece is not a valid next step from the current tip',
    });

    const gymnasium = next.steps.find((step) => step.piece.entityId === 'school.gymnasium');
    const added = await appendPiece(user._id, {
      pathId,
      pieceId: gymnasium.piece.id,
      credential: { qualification: 'abitur' },
    });
    const tip = added.activePath.nodes[added.activePath.nodes.length - 1];
    expect(tip.entityType).toBe('schoolform');
    expect(tip.entityId).toBe('school.gymnasium');
    expect(tip.snapshot.credential).toEqual({ qualification: 'abitur', orientation: null });
  });

  function gymnasiumAfterApprenticeship() {
    const path = rsaThenApprenticeship();
    path.nodes.push({
      instanceId: 'school',
      pieceKey: 'cat.schoolform.school.gymnasium',
      parentInstanceId: 'appr',
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
      snapshot: { category: 'school' },
    });
    return path;
  }

  test('offers the trained occupation after a later school form and caps it at three', async () => {
    await realschuleLadder();
    const extras = ['alfa', 'bravo', 'charlie', 'delta'];
    await Promise.all(extras.map((name) => CareerPath.create(role(`esco-${name}`, name))));
    await Promise.all(extras.map((name) => Link.create({
      fromType: 'apprenticeship',
      fromId: 'appr.baker',
      toType: 'role',
      toId: `esco-${name}`,
      relationType: 'leads_to',
      directed: true,
      strength: 1,
    })));

    const path = gymnasiumAfterApprenticeship();
    const steps = await generateCredentialContinuations({
      path,
      tip: path.nodes[2],
      profileDegree: 'realschulabschluss',
      stageCategory: 'school',
      excludeKeys: new Set(['apprenticeship:appr.baker', 'schoolform:school.gymnasium']),
    });
    const occupations = steps.filter((step) => step.piece.category === 'occupation');
    const occupationIds = occupations.map((step) => step.piece.entityId);
    expect(occupationIds).toHaveLength(3);
    expect(occupationIds).toContain('esco-baker');
    expect(occupationIds.every((id) => id.startsWith('esco-'))).toBe(true);
    expect(steps.every((step) => step.edge.metadata.credentialContinuation === true)).toBe(true);

    const heldBack = await generateCredentialContinuations({
      path,
      tip: path.nodes[2],
      profileDegree: 'realschulabschluss',
      stageCategory: 'school',
      excludeKeys: new Set(['role:esco-baker']),
    });
    expect(heldBack.map((step) => step.piece.entityId)).not.toContain('esco-baker');
  });

  test('offers Fachschule after Gymnasium and skips routes that only repeat the Abitur', async () => {
    await realschuleLadder();
    const path = gymnasiumAfterApprenticeship();
    const steps = await generateCredentialContinuations({
      path,
      tip: path.nodes[2],
      profileDegree: 'realschulabschluss',
      stageCategory: 'school',
    });
    const fachschule = steps.find((step) => step.piece.entityId === 'school.fachschule');
    expect(fachschule.piece.category).toBe('further_education');
    expect(fachschule.edge.metadata.credentialContinuation).toBe(true);
    const ids = steps.map((step) => step.piece.entityId);
    expect(ids).not.toContain('school.berufsoberschule');
    expect(ids).not.toContain('school.fachoberschule');
    expect(ids).not.toContain('school.abendgymnasium');

    path.nodes.splice(2, 0, {
      instanceId: 'fachschule',
      pieceKey: 'cat.schoolform.school.fachschule',
      parentInstanceId: 'appr',
      entityType: 'schoolform',
      entityId: 'school.fachschule',
      snapshot: { category: 'further_education' },
    });
    path.nodes[3].parentInstanceId = 'fachschule';
    const heldTitles = await generateCredentialContinuations({
      path,
      tip: path.nodes[3],
      profileDegree: 'realschulabschluss',
      stageCategory: 'school',
    });
    expect(heldTitles.map((step) => step.piece.entityId)).not.toContain('school.fachschule');
  });

  test('adds Fachschule from Gymnasium when the apprenticeship is already held', async () => {
    await ensurePuzzleCatalogSeeded();
    await realschuleLadder();
    const user = await User.create({
      email: `fachschule-after-gymnasium-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'realschulabschluss' } },
    });
    const bakerSteps = await generateLinkSteps({
      sources: [{ entityType: 'schoolform', entityId: 'school.realschule' }],
      allowedCategories: ['apprenticeship'],
      stageCategory: 'school',
    });
    const baker = bakerSteps.find((step) => step.piece.entityId === 'appr.baker');
    const withApprenticeship = await appendPiece(user._id, { pieceId: baker.piece.id });
    const pathId = withApprenticeship.activePath.pathId;
    const beforeSchool = await getNextSteps(user._id, { pathId });
    const gymnasium = beforeSchool.steps.find((step) => step.piece.entityId === 'school.gymnasium');
    await appendPiece(user._id, {
      pathId,
      pieceId: gymnasium.piece.id,
      credential: { qualification: 'abitur' },
    });

    const next = await getNextSteps(user._id, { pathId });
    const fachschule = next.steps.find((step) => step.piece.entityId === 'school.fachschule');
    const added = await appendPiece(user._id, {
      pathId,
      pieceId: fachschule.piece.id,
      credential: { qualification: 'meister', orientation: 'ernaehrung' },
    });
    const tip = added.activePath.nodes[added.activePath.nodes.length - 1];
    expect(tip.entityType).toBe('schoolform');
    expect(tip.entityId).toBe('school.fachschule');
    expect(tip.snapshot.category).toBe('further_education');
  });

  test('stops offering the trained occupation once a degree is on the path', async () => {
    await realschuleLadder();
    const path = gymnasiumAfterApprenticeship();
    path.nodes.push({
      instanceId: 'degree',
      pieceKey: 'edu.bachelors',
      parentInstanceId: 'school',
      snapshot: { category: 'university' },
    });
    const steps = await generateCredentialContinuations({
      path,
      tip: path.nodes[3],
      profileDegree: 'realschulabschluss',
      stageCategory: 'university',
    });
    expect(steps).toEqual([]);
  });

  test('offers the trained occupation beside bachelor programs after Gymnasium', async () => {
    await ensurePuzzleCatalogSeeded();
    await realschuleLadder();
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Computer science', de: 'Informatik' },
      routes: [{
        type: 'abitur',
        label: { en: 'Abitur', de: 'Abitur' },
        qualifications: ['abitur'],
      }],
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'studyProgram',
      toId: 'stud.informatik.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });

    const user = await User.create({
      email: `occupation-after-gymnasium-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'realschulabschluss' } },
    });
    const bakerSteps = await generateLinkSteps({
      sources: [{ entityType: 'schoolform', entityId: 'school.realschule' }],
      allowedCategories: ['apprenticeship'],
      stageCategory: 'school',
    });
    const baker = bakerSteps.find((step) => step.piece.entityId === 'appr.baker');
    const withApprenticeship = await appendPiece(user._id, { pieceId: baker.piece.id });
    const pathId = withApprenticeship.activePath.pathId;
    const beforeSchool = await getNextSteps(user._id, { pathId });
    const gymnasium = beforeSchool.steps.find((step) => step.piece.entityId === 'school.gymnasium');
    await appendPiece(user._id, {
      pathId,
      pieceId: gymnasium.piece.id,
      credential: { qualification: 'abitur' },
    });

    const next = await getNextSteps(user._id, { pathId });
    const offered = next.steps.map((step) => step.piece.entityId);
    expect(offered).toContain('stud.informatik.bachelor');
    expect(offered).toContain('esco-baker');
    expect(offered).toContain('school.fachschule');
    expect(offered).not.toContain('appr.other');
    const fachschule = next.steps.find((step) => step.piece.entityId === 'school.fachschule');
    expect(fachschule.piece.category).toBe('further_education');
    expect(fachschule.edge.metadata.credentialContinuation).toBe(true);
    const otherSteps = await generateLinkSteps({
      sources: [{ entityType: 'schoolform', entityId: 'school.gymnasium' }],
      allowedCategories: ['apprenticeship'],
      stageCategory: 'school',
    });
    const other = otherSteps.find((step) => step.piece.entityId === 'appr.other');
    await expect(
      appendPiece(user._id, { pathId, pieceId: other.piece.id })
    ).rejects.toMatchObject({
      status: 400,
      message: 'Selected piece is not a valid next step from the current tip',
    });
    const job = next.steps.find((step) => step.piece.entityId === 'esco-baker');
    expect(job.piece.category).toBe('occupation');
    expect(job.edge.metadata.credentialContinuation).toBe(true);

    const added = await appendPiece(user._id, { pathId, pieceId: job.piece.id });
    const tip = added.activePath.nodes[added.activePath.nodes.length - 1];
    expect(tip.entityType).toBe('role');
    expect(tip.entityId).toBe('esco-baker');
  });

  test('still offers a first apprenticeship from Gymnasium when none is on the path', async () => {
    await ensurePuzzleCatalogSeeded();
    await realschuleLadder();
    const user = await User.create({
      email: `first-apprenticeship-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'realschulabschluss' } },
    });
    const schoolSteps = await generateLinkSteps({
      sources: [{ entityType: 'schoolform', entityId: 'school.realschule' }],
      allowedCategories: ['school'],
      stageCategory: 'school',
    });
    const gymnasium = schoolSteps.find((step) => step.piece.entityId === 'school.gymnasium');
    const withSchool = await appendPiece(user._id, {
      pieceId: gymnasium.piece.id,
      credential: { qualification: 'abitur' },
    });
    const pathId = withSchool.activePath.pathId;

    const next = await getNextSteps(user._id, { pathId });
    expect(next.steps.map((step) => step.piece.entityId)).toContain('appr.other');
  });

  test('asks for a Fachabitur field and drops later steps when that field changes', async () => {
    await ensurePuzzleCatalogSeeded();
    await realschuleLadder();
    await Apprenticeship.create({
      key: 'appr.trade',
      title: { en: 'Trade', de: 'Beruf' },
      shortDescription: { en: 'Trade training', de: 'Ausbildung' },
      entryLevel: ['hauptschule'],
      status: 'active',
    });
    const user = await User.create({
      email: `fos-credential-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'realschulabschluss' } },
    });
    const open = await getNextSteps(user._id);
    const fos = open.steps.find((step) => step.piece.entityId === 'school.fachoberschule');
    expect(fos.piece.qualifications).toEqual(expect.arrayContaining([
      'fachabitur',
      'fachgebundene_hochschulreife',
      'abitur',
    ]));
    await expect(appendPiece(user._id, { pieceId: fos.piece.id })).rejects.toMatchObject({
      status: 400,
    });

    const added = await appendPiece(user._id, {
      pieceId: fos.piece.id,
      credential: { qualification: 'fachabitur', orientation: 'technik' },
    });
    const pathId = added.activePath.pathId;
    const school = added.activePath.nodes[added.activePath.nodes.length - 1];
    expect(school.snapshot.credential).toEqual({
      qualification: 'fachabitur',
      orientation: 'technik',
    });
    expect(school.qualifications).toEqual(expect.arrayContaining(['fachabitur', 'abitur']));

    const afterSchool = await getNextSteps(user._id, { pathId });
    const trade = afterSchool.steps.find((step) => step.piece.entityId === 'appr.trade');
    expect(trade).toBeTruthy();
    const withTrade = await appendPiece(user._id, { pathId, pieceId: trade.piece.id });
    expect(withTrade.activePath.nodes).toHaveLength(added.activePath.nodes.length + 1);

    await expect(updatePathNode(user._id, pathId, school.instanceId, {
      credential: { qualification: 'fachabitur', orientation: 'wirtschaft' },
    })).rejects.toMatchObject({ status: 409 });

    const changed = await updatePathNode(user._id, pathId, school.instanceId, {
      credential: { qualification: 'fachabitur', orientation: 'wirtschaft' },
      removeFollowing: true,
    });
    const nodes = changed.activePath.nodes;
    expect(nodes[nodes.length - 1].instanceId).toBe(school.instanceId);
    expect(nodes[nodes.length - 1].snapshot.credential).toEqual({
      qualification: 'fachabitur',
      orientation: 'wirtschaft',
    });
    expect(nodes.some((node) => node.entityId === 'appr.trade')).toBe(false);
  });

  test('a Berufsfachschule does not offer a Hauptschulabschluss the path already holds', async () => {
    await ensurePuzzleCatalogSeeded();
    await realschuleLadder();
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.hauptschule',
      toType: 'schoolform',
      toId: 'school.berufsfachschule',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });
    const user = await User.create({
      email: `bfs-attainable-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'hauptschulabschluss' } },
    });
    const open = await getNextSteps(user._id);
    const school = open.steps.find((step) => step.piece.entityId === 'school.berufsfachschule');
    expect(school).toBeTruthy();
    expect(school.piece.qualifications).toEqual([
      'realschulabschluss',
      'schulischer_berufsabschluss',
      'fachabitur',
    ]);
    await expect(appendPiece(user._id, {
      pieceId: school.piece.id,
      credential: { qualification: 'hauptschulabschluss' },
    })).rejects.toMatchObject({ status: 400 });
    const added = await appendPiece(user._id, {
      pieceId: school.piece.id,
      credential: { qualification: 'realschulabschluss' },
    });
    const tip = added.activePath.nodes[added.activePath.nodes.length - 1];
    expect(tip.snapshot.credential).toEqual({
      qualification: 'realschulabschluss',
      orientation: null,
    });
    expect(tip.attainableQualifications).not.toContain('hauptschulabschluss');
  });
});

describe('placementForFit', () => {
  test('places a later piece behind a gap only when a bridge fits', () => {
    expect(placementForFit({
      freeSlots: 3,
      direct: false,
      bridgeWithinBudget: true,
    })).toEqual({ placement: 'gap', reason: null });
    expect(placementForFit({
      freeSlots: 1,
      direct: false,
      bridgeWithinBudget: true,
    })).toEqual({ placement: 'gap', reason: null });
    expect(placementForFit({
      freeSlots: 1,
      direct: false,
      bridgeWithinBudget: false,
    })).toEqual({ placement: 'blocked', reason: 'no_route' });
    expect(placementForFit({
      freeSlots: 0,
      direct: true,
    })).toEqual({ placement: 'blocked', reason: 'step_limit' });
    expect(placementForFit({
      freeSlots: 3,
      already: true,
      direct: true,
    })).toEqual({ placement: 'blocked', reason: 'already_on_path' });
    expect(placementForFit({
      freeSlots: 2,
      openGap: true,
      direct: false,
      bridgeWithinBudget: true,
    })).toEqual({ placement: 'blocked', reason: 'no_route' });
  });
});

describe('piece search', () => {
  beforeEach(async () => {
    await ensurePuzzleCatalogSeeded();
  });

  async function userWithDegree(degree) {
    return User.create({
      email: `${degree}-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: degree } },
    });
  }

  test('adds a matching apprenticeship directly and a later job behind a gap', async () => {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      qualifications: ['abitur'],
      category: 'allgemeinbildend',
    });
    await Apprenticeship.create({
      key: 'appr.baker',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Bäckerei' },
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'apprenticeship',
      toId: 'appr.baker',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    const careerPath = await CareerPath.create(role('esco-baker-job', 'Baker job'));
    await Link.create({
      fromType: 'apprenticeship',
      fromId: 'appr.baker',
      toType: 'role',
      toId: 'esco-baker-job',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    const user = await userWithDegree('abitur');

    const apprenticeships = await searchPathPieces(user._id, {
      q: 'Baker',
      category: 'apprenticeship',
      lang: 'en',
    });
    const baker = apprenticeships.results.find((row) => row.piece.entityId === 'appr.baker');
    expect(baker?.placement).toBe('direct');
    expect(apprenticeships.categories).toContain('apprenticeship');
    expect(apprenticeships.categories).not.toContain('school');
    expect(apprenticeships.categories).not.toContain('university');
    expect(apprenticeships.categories).not.toContain('further_education');

    const fromSchool = await searchPathPieces(user._id, {
      q: 'Baker',
      category: 'school',
      lang: 'en',
    });
    expect(fromSchool.category).not.toBe('school');
    expect(fromSchool.categories).not.toContain('school');
    expect(fromSchool.results.some((row) => row.piece.entityId === 'appr.baker')).toBe(true);

    const jobs = await searchPathPieces(user._id, {
      q: 'Baker job',
      category: 'occupation',
      lang: 'en',
    });
    const job = jobs.results.find((row) => row.piece.entityId === 'esco-baker-job');
    expect(job?.placement).toBe('gap');

    const placed = await placeSearchedPiece(user._id, { pieceId: job.piece.id });
    expect(placed.activePath.gapBeforeInstanceId).toBeTruthy();
    const tip = placed.activePath.nodes[placed.activePath.nodes.length - 1];
    expect(tip.entityId).toBe('esco-baker-job');
    expect(placed.activePath.gapBeforeInstanceId).toBe(tip.instanceId);
    expect(String(tip.pieceId)).toBe(String(careerPath && job.piece.id));

    const next = await getNextSteps(user._id);
    expect(next.gap?.targetInstanceId).toBe(tip.instanceId);
    expect(next.steps.some((step) => step.piece.entityId === 'appr.baker')).toBe(true);
  });

  test('a degree holder can search another bachelor or an apprenticeship that suggestions omit', async () => {
    await StudyProgram.create({
      subjectKey: 'stud.lateral-info',
      key: 'stud.lateral-info.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Lateral informatics', de: 'Laterale Informatik' },
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
    });
    await StudyProgram.create({
      subjectKey: 'stud.lateral-info',
      key: 'stud.lateral-info.master',
      degreeLevel: 'master',
      title: { en: 'Lateral informatics master', de: 'Laterale Informatik Master' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.lateral-other',
      key: 'stud.lateral-other.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Lateral other field', de: 'Laterales anderes Fach' },
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
    });
    await StudyProgram.create({
      subjectKey: 'stud.lateral-other',
      key: 'stud.lateral-other.master',
      degreeLevel: 'master',
      title: { en: 'Lateral other master', de: 'Laterales anderes Master' },
    });
    await Apprenticeship.create({
      key: 'appr.ribbon',
      title: { en: 'Ribbonmaker', de: 'Bänderhersteller' },
      shortDescription: { en: 'Ribbon training', de: 'Bänder' },
      entryLevel: ['abitur'],
    });
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      qualifications: ['abitur'],
      category: 'allgemeinbildend',
    });
    await CareerPath.create(role('esco-lateral-dev', 'Lateral developer'));
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'studyProgram',
      toId: 'stud.lateral-info.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.lateral-info.bachelor',
      toType: 'studyProgram',
      toId: 'stud.lateral-info.master',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.lateral-info.master',
      toType: 'role',
      toId: 'esco-lateral-dev',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });

    const bachelorPiece = await PuzzlePiece.create({
      key: 'cat.studyProgram.stud.lateral-info.bachelor',
      category: 'university',
      title: { en: 'Lateral informatics', de: 'Laterale Informatik' },
      shortDescription: { en: 'Bachelor', de: 'Bachelor' },
      entityType: 'studyProgram',
      entityId: 'stud.lateral-info.bachelor',
    });
    const user = await userWithDegree('abitur');
    await appendPiece(user._id, { pieceId: String(bachelorPiece._id) });

    const suggested = await getNextSteps(user._id);
    const suggestedIds = suggested.steps.map((step) => step.piece.entityId);
    expect(suggestedIds).toContain('stud.lateral-info.master');
    expect(suggestedIds).not.toContain('stud.lateral-other.bachelor');
    expect(suggestedIds).not.toContain('appr.ribbon');

    const otherBachelors = await searchPathPieces(user._id, {
      q: 'Lateral other field',
      category: 'university',
      lang: 'en',
    });
    const otherBachelor = otherBachelors.results.find(
      (row) => row.piece.entityId === 'stud.lateral-other.bachelor'
    );
    expect(otherBachelor?.placement).toBe('direct');

    const apprenticeships = await searchPathPieces(user._id, {
      q: 'Ribbonmaker',
      category: 'apprenticeship',
      lang: 'en',
    });
    const ribbon = apprenticeships.results.find((row) => row.piece.entityId === 'appr.ribbon');
    expect(ribbon?.placement).toBe('direct');

    const otherMasters = await searchPathPieces(user._id, {
      q: 'Lateral other master',
      category: 'university',
      lang: 'en',
    });
    const otherMaster = otherMasters.results.find(
      (row) => row.piece.entityId === 'stud.lateral-other.master'
    );
    expect(otherMaster?.placement).not.toBe('direct');

    const added = await appendPiece(user._id, { pieceId: otherBachelor.piece.id });
    const tip = added.activePath.nodes[added.activePath.nodes.length - 1];
    expect(tip.entityId).toBe('stud.lateral-other.bachelor');

    const degreeHolder = await userWithDegree('bachelors');
    const heldSuggestions = await getNextSteps(degreeHolder._id);
    expect(heldSuggestions.steps.map((step) => step.piece.entityId)).not.toContain('appr.ribbon');
    const heldSearch = await searchPathPieces(degreeHolder._id, {
      q: 'Ribbonmaker',
      category: 'apprenticeship',
      lang: 'en',
    });
    expect(
      heldSearch.results.find((row) => row.piece.entityId === 'appr.ribbon')?.placement
    ).toBe('direct');
  });

  test('an open gap does not accept another bachelor just because a degree is held', async () => {
    await StudyProgram.create({
      subjectKey: 'stud.lateral-info',
      key: 'stud.lateral-info.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Lateral informatics', de: 'Laterale Informatik' },
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
    });
    await StudyProgram.create({
      subjectKey: 'stud.lateral-info',
      key: 'stud.lateral-info.master',
      degreeLevel: 'master',
      title: { en: 'Lateral informatics master', de: 'Laterale Informatik Master' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.lateral-other',
      key: 'stud.lateral-other.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Lateral other field', de: 'Laterales anderes Fach' },
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
    });
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      qualifications: ['abitur'],
      category: 'allgemeinbildend',
    });
    await CareerPath.create(role('esco-lateral-dev', 'Lateral developer'));
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'studyProgram',
      toId: 'stud.lateral-info.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.lateral-info.bachelor',
      toType: 'studyProgram',
      toId: 'stud.lateral-info.master',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.lateral-info.master',
      toType: 'role',
      toId: 'esco-lateral-dev',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    const bachelorPiece = await PuzzlePiece.create({
      key: 'cat.studyProgram.stud.lateral-info.bachelor',
      category: 'university',
      title: { en: 'Lateral informatics', de: 'Laterale Informatik' },
      shortDescription: { en: 'Bachelor', de: 'Bachelor' },
      entityType: 'studyProgram',
      entityId: 'stud.lateral-info.bachelor',
    });
    const user = await userWithDegree('abitur');
    await appendPiece(user._id, { pieceId: String(bachelorPiece._id) });
    const jobs = await searchPathPieces(user._id, {
      q: 'Lateral developer',
      category: 'occupation',
      lang: 'en',
    });
    const job = jobs.results.find((row) => row.piece.entityId === 'esco-lateral-dev');
    expect(job?.placement).toBe('gap');
    await placeSearchedPiece(user._id, { pieceId: job.piece.id });

    const duringGap = await searchPathPieces(user._id, {
      q: 'Lateral other field',
      category: 'university',
      lang: 'en',
    });
    const otherBachelor = duringGap.results.find(
      (row) => row.piece.entityId === 'stud.lateral-other.bachelor'
    );
    expect(otherBachelor?.placement).toBe('blocked');
    expect(otherBachelor?.reason).toBe('no_route');
  });

  test('a searched goal can sit behind three planned steps', async () => {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      qualifications: ['abitur'],
      category: 'allgemeinbildend',
    });
    await Apprenticeship.create({
      key: 'appr.goal-one',
      title: { en: 'Goal step one', de: 'Ziel Schritt eins' },
      shortDescription: { en: 'First bridge', de: 'Erste Brücke' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.goal-two',
      key: 'stud.goal-two.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Goal step two', de: 'Ziel Schritt zwei' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.goal-three',
      key: 'stud.goal-three.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Goal step three', de: 'Ziel Schritt drei' },
    });
    await Apprenticeship.create({
      key: 'appr.far-one',
      title: { en: 'Far step one', de: 'Ferner Schritt eins' },
      shortDescription: { en: 'Too far', de: 'Zu weit' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.far-two',
      key: 'stud.far-two.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Far step two', de: 'Ferner Schritt zwei' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.far-three',
      key: 'stud.far-three.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Far step three', de: 'Ferner Schritt drei' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.far-four',
      key: 'stud.far-four.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Far step four', de: 'Ferner Schritt vier' },
    });
    await CareerPath.create(role('esco-goal-director', 'Goal director'));
    await CareerPath.create(role('esco-far-director', 'Far director'));
    const links = [
      ['schoolform', 'school.gymnasium', 'apprenticeship', 'appr.goal-one'],
      ['apprenticeship', 'appr.goal-one', 'studyProgram', 'stud.goal-two.bachelor'],
      ['studyProgram', 'stud.goal-two.bachelor', 'studyProgram', 'stud.goal-three.bachelor'],
      ['studyProgram', 'stud.goal-three.bachelor', 'role', 'esco-goal-director'],
      ['schoolform', 'school.gymnasium', 'apprenticeship', 'appr.far-one'],
      ['apprenticeship', 'appr.far-one', 'studyProgram', 'stud.far-two.bachelor'],
      ['studyProgram', 'stud.far-two.bachelor', 'studyProgram', 'stud.far-three.bachelor'],
      ['studyProgram', 'stud.far-three.bachelor', 'studyProgram', 'stud.far-four.bachelor'],
      ['studyProgram', 'stud.far-four.bachelor', 'role', 'esco-far-director'],
    ];
    await Link.create(links.map(([fromType, fromId, toType, toId]) => ({
      fromType,
      fromId,
      toType,
      toId,
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    })));

    const user = await userWithDegree('abitur');
    const found = await searchPathPieces(user._id, {
      q: 'Goal director',
      category: 'occupation',
      lang: 'en',
    });
    const goal = found.results.find((row) => row.piece.entityId === 'esco-goal-director');
    expect(goal?.placement).toBe('gap');

    const placed = await placeSearchedPiece(user._id, { pieceId: goal.piece.id });
    expect(placed.activePath.atStepLimit).toBe(false);
    expect(placed.activePath.userStepCount).toBe(0);
    const next = await getNextSteps(user._id);
    expect(next.atStepLimit).toBe(false);
    expect(next.steps.some((step) => step.piece.entityId === 'appr.goal-one')).toBe(true);

    const farUser = await userWithDegree('abitur');
    const tooFar = await searchPathPieces(farUser._id, {
      q: 'Far director',
      category: 'occupation',
      lang: 'en',
    });
    const far = tooFar.results.find((row) => row.piece.entityId === 'esco-far-director');
    expect(far?.placement).toBe('blocked');
    expect(far?.reason).toBe('no_route');
  });

  test('a domain browse keeps applicable schools and pages three options', async () => {
    await SchoolForm.create({
      key: 'school.realschule',
      title: { en: 'Realschule', de: 'Realschule' },
      qualifications: ['realschulabschluss'],
      category: 'allgemeinbildend',
    });
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      qualifications: ['abitur'],
      category: 'allgemeinbildend',
    });
    await Apprenticeship.create({
      key: 'appr.domain-nurse',
      title: { en: 'Domain nurse training', de: 'Pflegeausbildung' },
      shortDescription: { en: 'Care training', de: 'Pflege' },
    });
    await Apprenticeship.create({
      key: 'appr.domain-bank',
      title: { en: 'Domain bank training', de: 'Bankausbildung' },
      shortDescription: { en: 'Bank training', de: 'Bank' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.domain-care',
      key: 'stud.domain-care.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Domain care bachelor', de: 'Pflege Bachelor' },
    });
    const nurseTitles = ['Alpha nurse', 'Beta nurse', 'Delta nurse', 'Gamma nurse'];
    await Promise.all(nurseTitles.map((title, index) => (
      CareerPath.create(role(`esco-domain-nurse-${index}`, title, { domain: 'Healthcare' }))
    )));
    await CareerPath.create(role('esco-domain-finance', 'Finance clerk', { domain: 'Finance' }));
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.realschule',
      toType: 'schoolform',
      toId: 'school.gymnasium',
      relationType: 'advancement',
      directed: true,
      strength: 3,
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.realschule',
      toType: 'apprenticeship',
      toId: 'appr.domain-nurse',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.realschule',
      toType: 'apprenticeship',
      toId: 'appr.domain-bank',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    await Link.create(nurseTitles.map((_title, index) => ({
      fromType: 'apprenticeship',
      fromId: 'appr.domain-nurse',
      toType: 'role',
      toId: `esco-domain-nurse-${index}`,
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    })));
    await Link.create({
      fromType: 'apprenticeship',
      fromId: 'appr.domain-bank',
      toType: 'role',
      toId: 'esco-domain-finance',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.domain-care.bachelor',
      toType: 'role',
      toId: 'esco-domain-nurse-0',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });

    const user = await userWithDegree('realschulabschluss');
    const schools = await searchPathPieces(user._id, {
      q: '',
      category: 'school',
      domain: 'Healthcare',
      lang: 'en',
    });
    expect(schools.categories).toContain('school');
    expect(schools.categories).toContain('occupation');
    expect(schools.results.some((row) => row.piece.entityId === 'school.gymnasium')).toBe(true);
    expect(schools.results.every((row) => row.placement !== 'blocked')).toBe(true);

    const jobs = await searchPathPieces(user._id, {
      q: '',
      category: 'occupation',
      domain: 'Healthcare',
      lang: 'en',
    });
    expect(jobs.total).toBe(4);
    expect(jobs.results).toHaveLength(3);
    expect(jobs.results.map((row) => row.piece.entityId)).not.toContain('esco-domain-finance');
    const nextPage = await searchPathPieces(user._id, {
      q: '',
      category: 'occupation',
      domain: 'Healthcare',
      lang: 'en',
      offset: 3,
    });
    expect(nextPage.results).toHaveLength(1);

    const training = await searchPathPieces(user._id, {
      q: '',
      category: 'apprenticeship',
      domain: 'Healthcare',
      lang: 'en',
    });
    expect(training.results.map((row) => row.piece.entityId)).toContain('appr.domain-nurse');
    expect(training.results.map((row) => row.piece.entityId)).not.toContain('appr.domain-bank');

    const programs = await searchPathPieces(user._id, {
      q: '',
      category: 'university',
      domain: 'Healthcare',
      lang: 'en',
    });
    expect(programs.results.map((row) => row.piece.entityId)).toContain('stud.domain-care.bachelor');

    const namedSchool = await searchPathPieces(user._id, {
      q: 'Gymnasium',
      category: 'school',
      domain: 'Healthcare',
      lang: 'en',
    });
    expect(namedSchool.results.some((row) => row.piece.entityId === 'school.gymnasium')).toBe(true);

    await expect(searchPathPieces(user._id, {
      q: '',
      category: 'occupation',
      domain: 'Not a domain',
      lang: 'en',
    })).rejects.toMatchObject({ status: 400 });
  });
});
