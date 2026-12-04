const User = require('../models/User');
const SchoolForm = require('../models/SchoolForm');
const Apprenticeship = require('../models/Apprenticeship');
const StudyProgram = require('../models/StudyProgram');
const CareerPath = require('../models/CareerPath');
const Link = require('../models/Link');
const PuzzlePiece = require('../models/PuzzlePiece');
const { UNASSIGNED_ROLE_DOMAIN } = require('../../constants/industries');
const { ensurePuzzleCatalogSeeded } = require('../services/careerPuzzle/puzzleCatalogService');
const { getOrCreateWorkspace } = require('../services/careerPuzzle/puzzleSeedService');
const {
  getNextSteps,
  appendPiece,
  undoTip,
  deleteLockedProfileNode,
  appendLockedProfileNode,
  getWorkspace,
} = require('../services/careerPuzzle/puzzlePathService');

function node({ instanceId, piece, parentInstanceId, locked, category, entityType, entityId }) {
  return {
    instanceId,
    pieceId: piece._id,
    pieceKey: piece.key,
    entityType,
    entityId,
    parentInstanceId,
    locked,
    source: locked ? 'profile' : 'user',
    addedAt: new Date(),
    snapshot: {
      title: piece.title,
      shortDescription: { en: 'Catalog step', de: null },
      category,
    },
  };
}

describe('an open step when a required piece is removed', () => {
  beforeEach(async () => {
    await ensurePuzzleCatalogSeeded();
  });

  async function workspaceWith(nodes) {
    const user = await User.create({
      email: `gap-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'abitur' } },
    });
    const puzzle = await getOrCreateWorkspace(user._id);
    const path = puzzle.paths[0];
    path.nodes = nodes;
    path.gapBeforeInstanceId = null;
    path.gapAfterInstanceId = null;
    puzzle.markModified('paths');
    await puzzle.save();
    return { user, pathId: path.pathId };
  }

  test('keeps the later step and only offers pieces that can still reach it', async () => {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      category: 'allgemeinbildend',
    });
    await StudyProgram.create({
      subjectKey: 'stud.afrikanistik',
      key: 'stud.afrikanistik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'African studies', de: 'Afrikanistik' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.bridge',
      key: 'stud.bridge.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Bridge studies', de: 'Brückenstudium' },
    });
    await Apprenticeship.create({
      key: 'appr.baker',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Bäckerei' },
    });
    await CareerPath.create({
      escoId: 'esco-translator',
      title: { en: 'Translator', de: 'Übersetzer' },
      domain: UNASSIGNED_ROLE_DOMAIN,
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'studyProgram',
      toId: 'stud.afrikanistik.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'studyProgram',
      toId: 'stud.bridge.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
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
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.bridge.bachelor',
      toType: 'studyProgram',
      toId: 'stud.afrikanistik.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.afrikanistik.bachelor',
      toType: 'role',
      toId: 'esco-translator',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });

    const schoolPiece = await PuzzlePiece.create({
      key: 'gap.school',
      category: 'school',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      shortDescription: { en: 'School', de: null },
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
    });
    const programPiece = await PuzzlePiece.create({
      key: 'gap.program',
      category: 'university',
      title: { en: 'African studies', de: 'Afrikanistik' },
      shortDescription: { en: 'Bachelor', de: null },
      entityType: 'studyProgram',
      entityId: 'stud.afrikanistik.bachelor',
    });
    const rolePiece = await PuzzlePiece.create({
      key: 'gap.role',
      category: 'occupation',
      title: { en: 'Translator', de: 'Übersetzer' },
      shortDescription: { en: 'Role', de: null },
      entityType: 'role',
      entityId: 'esco-translator',
    });
    const bakerPiece = await PuzzlePiece.create({
      key: 'gap.baker',
      category: 'apprenticeship',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery', de: null },
      entityType: 'apprenticeship',
      entityId: 'appr.baker',
    });

    const { user, pathId } = await workspaceWith([
      node({
        instanceId: 'school',
        piece: schoolPiece,
        parentInstanceId: null,
        locked: true,
        category: 'school',
        entityType: 'schoolform',
        entityId: 'school.gymnasium',
      }),
      node({
        instanceId: 'program',
        piece: programPiece,
        parentInstanceId: 'school',
        locked: false,
        category: 'university',
        entityType: 'studyProgram',
        entityId: 'stud.afrikanistik.bachelor',
      }),
      node({
        instanceId: 'role',
        piece: rolePiece,
        parentInstanceId: 'program',
        locked: false,
        category: 'occupation',
        entityType: 'role',
        entityId: 'esco-translator',
      }),
    ]);

    const opened = await deleteLockedProfileNode(user._id, pathId, 'program');
    expect(opened.activePath.gapBeforeInstanceId).toBe('role');
    expect(opened.activePath.gapAfterInstanceId).toBe('school');
    expect(opened.activePath.nodes.map((item) => item.instanceId)).toEqual(['school', 'role']);
    expect(opened.activePath.nodes[1].parentInstanceId).toBe('school');

    const next = await getNextSteps(user._id, { pathId });
    const offered = next.steps.map((step) => step.piece.entityId).sort();
    expect(offered).toEqual(['stud.afrikanistik.bachelor', 'stud.bridge.bachelor']);
    expect(next.gap).toEqual({ targetInstanceId: 'role', fromInstanceId: 'school' });

    await expect(
      appendPiece(user._id, { pathId, pieceId: String(bakerPiece._id) })
    ).rejects.toMatchObject({ status: 400 });

    const bridge = next.steps.find((step) => step.piece.entityId === 'stud.bridge.bachelor');
    const bridged = await appendPiece(user._id, { pathId, pieceId: bridge.piece.id });
    expect(bridged.activePath.gapBeforeInstanceId).toBe('role');
    expect(bridged.activePath.nodes.map((item) => item.entityId)).toEqual([
      'school.gymnasium',
      'stud.bridge.bachelor',
      'esco-translator',
    ]);

    const takenBack = await undoTip(user._id, { pathId });
    expect(takenBack.activePath.gapBeforeInstanceId).toBe('role');
    expect(takenBack.activePath.nodes.map((item) => item.instanceId)).toEqual(['school', 'role']);

    const closing = next.steps.find((step) => step.piece.entityId === 'stud.afrikanistik.bachelor');
    const closed = await appendPiece(user._id, { pathId, pieceId: closing.piece.id });
    expect(closed.activePath.gapBeforeInstanceId).toBeNull();
    expect(closed.activePath.gapAfterInstanceId).toBeNull();
    expect(closed.activePath.nodes.map((item) => item.entityId)).toEqual([
      'school.gymnasium',
      'stud.afrikanistik.bachelor',
      'esco-translator',
    ]);
  });

  test('joins the neighbors when the later step is already a valid next step', async () => {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      category: 'allgemeinbildend',
    });
    await StudyProgram.create({
      subjectKey: 'stud.mid',
      key: 'stud.mid.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Middle', de: 'Mitte' },
    });
    await StudyProgram.create({
      subjectKey: 'stud.direct',
      key: 'stud.direct.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Direct', de: 'Direkt' },
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'studyProgram',
      toId: 'stud.direct.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.mid.bachelor',
      toType: 'studyProgram',
      toId: 'stud.direct.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 2,
    });

    const schoolPiece = await PuzzlePiece.create({
      key: 'gap.school.direct',
      category: 'school',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      shortDescription: { en: 'School', de: null },
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
    });
    const midPiece = await PuzzlePiece.create({
      key: 'gap.mid',
      category: 'university',
      title: { en: 'Middle', de: 'Mitte' },
      shortDescription: { en: 'Middle', de: null },
      entityType: 'studyProgram',
      entityId: 'stud.mid.bachelor',
    });
    const directPiece = await PuzzlePiece.create({
      key: 'gap.direct',
      category: 'university',
      title: { en: 'Direct', de: 'Direkt' },
      shortDescription: { en: 'Direct', de: null },
      entityType: 'studyProgram',
      entityId: 'stud.direct.bachelor',
    });

    const { user, pathId } = await workspaceWith([
      node({
        instanceId: 'school',
        piece: schoolPiece,
        parentInstanceId: null,
        locked: true,
        category: 'school',
        entityType: 'schoolform',
        entityId: 'school.gymnasium',
      }),
      node({
        instanceId: 'mid',
        piece: midPiece,
        parentInstanceId: 'school',
        locked: false,
        category: 'university',
        entityType: 'studyProgram',
        entityId: 'stud.mid.bachelor',
      }),
      node({
        instanceId: 'direct',
        piece: directPiece,
        parentInstanceId: 'mid',
        locked: false,
        category: 'university',
        entityType: 'studyProgram',
        entityId: 'stud.direct.bachelor',
      }),
    ]);

    const joined = await deleteLockedProfileNode(user._id, pathId, 'mid');
    expect(joined.activePath.gapBeforeInstanceId).toBeNull();
    expect(joined.activePath.nodes.map((item) => item.instanceId)).toEqual(['school', 'direct']);
    expect(joined.activePath.nodes[1].parentInstanceId).toBe('school');
  });

  test('drops the goal and returns to planning from the step before the hole', async () => {
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      category: 'allgemeinbildend',
    });
    await StudyProgram.create({
      subjectKey: 'stud.afrikanistik',
      key: 'stud.afrikanistik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'African studies', de: 'Afrikanistik' },
    });
    await CareerPath.create({
      escoId: 'esco-translator',
      title: { en: 'Translator', de: 'Übersetzer' },
      domain: UNASSIGNED_ROLE_DOMAIN,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'stud.afrikanistik.bachelor',
      toType: 'role',
      toId: 'esco-translator',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });

    const schoolPiece = await PuzzlePiece.create({
      key: 'gap.school.drop',
      category: 'school',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      shortDescription: { en: 'School', de: null },
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
    });
    const programPiece = await PuzzlePiece.create({
      key: 'gap.program.drop',
      category: 'university',
      title: { en: 'African studies', de: 'Afrikanistik' },
      shortDescription: { en: 'Bachelor', de: null },
      entityType: 'studyProgram',
      entityId: 'stud.afrikanistik.bachelor',
    });
    const rolePiece = await PuzzlePiece.create({
      key: 'gap.role.drop',
      category: 'occupation',
      title: { en: 'Translator', de: 'Übersetzer' },
      shortDescription: { en: 'Role', de: null },
      entityType: 'role',
      entityId: 'esco-translator',
    });

    const { user, pathId } = await workspaceWith([
      node({
        instanceId: 'school',
        piece: schoolPiece,
        parentInstanceId: null,
        locked: true,
        category: 'school',
        entityType: 'schoolform',
        entityId: 'school.gymnasium',
      }),
      node({
        instanceId: 'program',
        piece: programPiece,
        parentInstanceId: 'school',
        locked: false,
        category: 'university',
        entityType: 'studyProgram',
        entityId: 'stud.afrikanistik.bachelor',
      }),
      node({
        instanceId: 'role',
        piece: rolePiece,
        parentInstanceId: 'program',
        locked: false,
        category: 'occupation',
        entityType: 'role',
        entityId: 'esco-translator',
      }),
    ]);

    await deleteLockedProfileNode(user._id, pathId, 'program');
    const dropped = await deleteLockedProfileNode(user._id, pathId, 'role');
    expect(dropped.activePath.gapBeforeInstanceId).toBeNull();
    expect(dropped.activePath.nodes.map((item) => item.instanceId)).toEqual(['school']);
  });

  test('closes the hole when a profile step is the missing link', async () => {
    await SchoolForm.create({
      key: 'school.realschule',
      title: { en: 'Realschule', de: 'Realschule' },
      category: 'allgemeinbildend',
      qualifications: ['realschulabschluss'],
    });
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      category: 'allgemeinbildend',
      qualifications: ['abitur'],
    });
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Computer science', de: 'Informatik' },
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.realschule',
      toType: 'schoolform',
      toId: 'school.gymnasium',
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
      strength: 3,
    });

    const realschulePiece = await PuzzlePiece.create({
      key: 'gap.realschule',
      category: 'school',
      title: { en: 'Realschule', de: 'Realschule' },
      shortDescription: { en: 'School', de: null },
      entityType: 'schoolform',
      entityId: 'school.realschule',
    });
    const gymnasiumPiece = await PuzzlePiece.create({
      key: 'gap.gymnasium.planned',
      category: 'school',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      shortDescription: { en: 'School', de: null },
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
    });
    const programPiece = await PuzzlePiece.create({
      key: 'gap.informatik',
      category: 'university',
      title: { en: 'Computer science', de: 'Informatik' },
      shortDescription: { en: 'Bachelor', de: null },
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
    });

    const { user, pathId } = await workspaceWith([
      node({
        instanceId: 'realschule',
        piece: realschulePiece,
        parentInstanceId: null,
        locked: true,
        category: 'school',
        entityType: 'schoolform',
        entityId: 'school.realschule',
      }),
      node({
        instanceId: 'gymnasium',
        piece: gymnasiumPiece,
        parentInstanceId: 'realschule',
        locked: false,
        category: 'school',
        entityType: 'schoolform',
        entityId: 'school.gymnasium',
      }),
      node({
        instanceId: 'bachelor',
        piece: programPiece,
        parentInstanceId: 'gymnasium',
        locked: false,
        category: 'university',
        entityType: 'studyProgram',
        entityId: 'stud.informatik.bachelor',
      }),
    ]);

    const opened = await deleteLockedProfileNode(user._id, pathId, 'gymnasium');
    expect(opened.activePath.gapBeforeInstanceId).toBe('bachelor');
    expect(opened.activePath.nodes.map((item) => item.entityId)).toEqual([
      'school.realschule',
      'stud.informatik.bachelor',
    ]);

    const closed = await appendLockedProfileNode(user._id, pathId, {
      category: 'school',
      endpoint: { entityType: 'schoolform', entityId: 'school.gymnasium' },
      credential: { qualification: 'abitur' },
    });
    expect(closed.activePath.gapBeforeInstanceId).toBeNull();
    expect(closed.activePath.gapAfterInstanceId).toBeNull();
    expect(closed.activePath.nodes.map((item) => item.entityId)).toEqual([
      'school.realschule',
      'school.gymnasium',
      'stud.informatik.bachelor',
    ]);
    expect(closed.activePath.nodes[1].locked).toBe(true);
    expect(closed.activePath.nodes[1].snapshot.credential.qualification).toBe('abitur');
    expect(closed.activePath.nodes[2].parentInstanceId).toBe(closed.activePath.nodes[1].instanceId);
  });

  test('clears a hole that a profile step already bridges', async () => {
    await SchoolForm.create({
      key: 'school.realschule',
      title: { en: 'Realschule', de: 'Realschule' },
      category: 'allgemeinbildend',
      qualifications: ['realschulabschluss'],
    });
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      category: 'allgemeinbildend',
      qualifications: ['abitur'],
    });
    await StudyProgram.create({
      subjectKey: 'stud.informatik',
      key: 'stud.informatik.bachelor',
      degreeLevel: 'bachelor',
      title: { en: 'Computer science', de: 'Informatik' },
      routes: [{ type: 'abitur', label: { en: 'Abitur', de: 'Abitur' } }],
    });
    await Link.create({
      fromType: 'schoolform',
      fromId: 'school.gymnasium',
      toType: 'studyProgram',
      toId: 'stud.informatik.bachelor',
      relationType: 'leads_to',
      directed: true,
      strength: 3,
    });

    const realschulePiece = await PuzzlePiece.create({
      key: 'gap.realschule.stuck',
      category: 'school',
      title: { en: 'Realschule', de: 'Realschule' },
      shortDescription: { en: 'School', de: null },
      entityType: 'schoolform',
      entityId: 'school.realschule',
    });
    const gymnasiumPiece = await PuzzlePiece.create({
      key: 'gap.gymnasium.stuck',
      category: 'school',
      title: { en: 'Gymnasium', de: 'Gymnasium' },
      shortDescription: { en: 'School', de: null },
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
    });
    const programPiece = await PuzzlePiece.create({
      key: 'gap.informatik.stuck',
      category: 'university',
      title: { en: 'Computer science', de: 'Informatik' },
      shortDescription: { en: 'Bachelor', de: null },
      entityType: 'studyProgram',
      entityId: 'stud.informatik.bachelor',
    });

    const { user } = await workspaceWith([
      node({
        instanceId: 'realschule',
        piece: realschulePiece,
        parentInstanceId: null,
        locked: true,
        category: 'school',
        entityType: 'schoolform',
        entityId: 'school.realschule',
      }),
      node({
        instanceId: 'gymnasium',
        piece: gymnasiumPiece,
        parentInstanceId: 'realschule',
        locked: true,
        category: 'school',
        entityType: 'schoolform',
        entityId: 'school.gymnasium',
      }),
      node({
        instanceId: 'bachelor',
        piece: programPiece,
        parentInstanceId: 'gymnasium',
        locked: false,
        category: 'university',
        entityType: 'studyProgram',
        entityId: 'stud.informatik.bachelor',
      }),
    ]);
    const puzzle = await getOrCreateWorkspace(user._id);
    const path = puzzle.paths[0];
    const realschule = path.nodes.find((item) => item.instanceId === 'realschule');
    const gymnasium = path.nodes.find((item) => item.instanceId === 'gymnasium');
    realschule.snapshot.endDate = { month: 7, year: 2018 };
    gymnasium.snapshot.endDate = { month: 7, year: 2021 };
    gymnasium.snapshot.credential = { qualification: 'abitur', orientation: null };
    path.gapBeforeInstanceId = 'bachelor';
    path.gapAfterInstanceId = 'realschule';
    puzzle.markModified('paths');
    await puzzle.save();

    const loaded = await getWorkspace(user._id);
    expect(loaded.activePath.gapBeforeInstanceId).toBeNull();
    expect(loaded.activePath.gapAfterInstanceId).toBeNull();
    expect(loaded.activePath.nodes.map((item) => item.instanceId)).toEqual([
      'realschule',
      'gymnasium',
      'bachelor',
    ]);
  });
});
