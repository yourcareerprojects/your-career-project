const User = require('../models/User');
const SchoolForm = require('../models/SchoolForm');
const Apprenticeship = require('../models/Apprenticeship');
const { ensurePuzzleCatalogSeeded } = require('../services/careerPuzzle/puzzleCatalogService');
const {
  appendLockedProfileNode,
  deleteLockedProfileNode,
  getWorkspace,
  savePathAndReset,
  updatePathNode,
} = require('../services/careerPuzzle/puzzlePathService');

describe('profile steps require a catalog item', () => {
  beforeEach(async () => {
    await ensurePuzzleCatalogSeeded();
  });

  async function workspaceUser() {
    return User.create({
      email: `puzzle-${Math.random().toString(16).slice(2)}@example.com`,
      password: 'password123!',
      profile: { seniority: { highestDegree: 'abitur' } },
    });
  }

  test('rejects a profile step that is not a catalog item', async () => {
    const user = await workspaceUser();
    const puzzle = await appendLockedProfileNode(user._id, undefined, {
      category: 'school',
      title: 'My school',
      endpoint: null,
    }).catch((err) => err);

    expect(puzzle).toBeInstanceOf(Error);
    expect(puzzle.status).toBe(400);
    expect(puzzle.message).toMatch(/catalog/i);
  });

  test('stores the catalog title and category instead of the typed name', async () => {
    await SchoolForm.create({
      key: 'school.meister',
      title: { en: 'Master craft school', de: 'Meisterschule' },
      category: 'beruflich',
      shortDescription: {
        en: ['Trains master craftspeople.', 'Covers the trade.', 'Ends with the examination.'],
        de: ['Bildet Meister aus.', 'Umfasst das Handwerk.', 'Endet mit der Prüfung.'],
      },
    });
    const user = await workspaceUser();
    const puzzle = await appendLockedProfileNode(user._id, undefined, {
      category: 'further_education',
      title: 'Something I typed',
      endpoint: { entityType: 'schoolform', entityId: 'school.meister' },
    });

    const added = puzzle.activePath.nodes.find((node) => node.pieceKey === 'profile.custom');
    expect(added.entityType).toBe('schoolform');
    expect(added.entityId).toBe('school.meister');
    expect(added.snapshot.category).toBe('further_education');
    expect(added.snapshot.title).toEqual({
      en: 'Master craft school',
      de: 'Meisterschule',
    });
    expect(added.locked).toBe(true);
  });

  test('rejects a category that does not match the catalog item', async () => {
    await Apprenticeship.create({
      key: 'appr.baker',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Bäckerei' },
    });
    const user = await workspaceUser();
    const puzzle = await appendLockedProfileNode(user._id, undefined, {
      category: 'school',
      title: 'Baker',
      endpoint: { entityType: 'apprenticeship', entityId: 'appr.baker' },
    }).catch((err) => err);

    expect(puzzle).toBeInstanceOf(Error);
    expect(puzzle.status).toBe(400);
    expect(puzzle.message).toMatch(/does not match/);
  });

  test('rejects an update of an unlinked profile step until a catalog item is chosen', async () => {
    const user = await workspaceUser();
    const created = await appendLockedProfileNode(user._id, undefined, {
      category: 'school',
      title: 'unused',
      endpoint: null,
    }).catch((err) => err);
    expect(created).toBeInstanceOf(Error);

    const seeded = await updatePathNode(
      user._id,
      undefined,
      'missing',
      { endDate: { month: 6, year: 2020 } }
    ).catch((err) => err);
    expect(seeded.status).toBe(404);

    const { getOrCreateWorkspace } = require('../services/careerPuzzle/puzzleSeedService');
    const workspace = await getOrCreateWorkspace(user._id);
    const path = workspace.paths[0];
    const seed = path.nodes.find((node) => node.locked);
    const updated = await updatePathNode(user._id, path.pathId, seed.instanceId, {
      endDate: { month: 7, year: 2018 },
    }).catch((err) => err);

    expect(updated).toBeInstanceOf(Error);
    expect(updated.status).toBe(400);
    expect(updated.message).toMatch(/catalog/i);
  });

  test('links an existing profile step to a catalog item', async () => {
    await Apprenticeship.create({
      key: 'appr.baker',
      title: { en: 'Baker', de: 'Bäcker' },
      shortDescription: { en: 'Bakery training', de: 'Ausbildung in der Bäckerei' },
    });
    const user = await workspaceUser();
    const { getOrCreateWorkspace } = require('../services/careerPuzzle/puzzleSeedService');
    const workspace = await getOrCreateWorkspace(user._id);
    const path = workspace.paths[0];
    const seed = path.nodes.find((node) => String(node.pieceKey).startsWith('edu.'));
    const puzzle = await updatePathNode(user._id, path.pathId, seed.instanceId, {
      category: 'apprenticeship',
      title: 'typed name',
      endpoint: { entityType: 'apprenticeship', entityId: 'appr.baker' },
      endDate: { month: 8, year: 2019 },
    });

    const linked = puzzle.activePath.nodes.find((node) => node.instanceId === seed.instanceId);
    expect(linked.entityType).toBe('apprenticeship');
    expect(linked.entityId).toBe('appr.baker');
    expect(linked.snapshot.category).toBe('apprenticeship');
    expect(linked.snapshot.title.en).toBe('Baker');
    expect(linked.snapshot.endDate).toEqual({ month: 8, year: 2019 });
  });

  test('rejects a second manual step for a catalog item already added', async () => {
    await SchoolForm.create({
      key: 'school.realschule',
      title: { en: 'Intermediate secondary school', de: 'Realschule' },
      category: 'allgemeinbildend',
      shortDescription: {
        en: ['A general school.', 'It prepares students.', 'It leads to a certificate.'],
        de: ['Eine allgemeinbildende Schule.', 'Sie bereitet vor.', 'Sie führt zu einem Abschluss.'],
      },
    });
    await SchoolForm.create({
      key: 'school.gymnasium',
      title: { en: 'Academic secondary school', de: 'Gymnasium' },
      category: 'allgemeinbildend',
      shortDescription: {
        en: ['An academic school.', 'It prepares for university.', 'It can lead to the Abitur.'],
        de: ['Eine allgemeinbildende Schule.', 'Sie bereitet auf ein Studium vor.', 'Sie kann zum Abitur führen.'],
      },
    });
    const user = await workspaceUser();
    const endpoint = { entityType: 'schoolform', entityId: 'school.realschule' };
    const first = await appendLockedProfileNode(user._id, undefined, {
      category: 'school',
      endpoint,
    });
    const pathId = first.activePath.pathId;
    const manual = first.activePath.nodes.find((node) => node.pieceKey === 'profile.custom');

    const duplicate = await appendLockedProfileNode(user._id, pathId, {
      category: 'school',
      endpoint,
    }).catch((err) => err);
    expect(duplicate).toBeInstanceOf(Error);
    expect(duplicate.status).toBe(400);
    expect(duplicate.message).toMatch(/already on this path/);

    const kept = await updatePathNode(user._id, pathId, manual.instanceId, {
      category: 'school',
      endpoint,
    });
    expect(kept.activePath.nodes.filter((node) => node.entityId === 'school.realschule')).toHaveLength(1);

    const second = await appendLockedProfileNode(user._id, pathId, {
      category: 'school',
      endpoint: { entityType: 'schoolform', entityId: 'school.gymnasium' },
    });
    const gymnasium = second.activePath.nodes.find((node) => node.entityId === 'school.gymnasium');
    const moved = await updatePathNode(user._id, pathId, gymnasium.instanceId, {
      category: 'school',
      endpoint,
    }).catch((err) => err);
    expect(moved).toBeInstanceOf(Error);
    expect(moved.status).toBe(400);
    expect(moved.message).toMatch(/already on this path/);
  });

  test('rejects a manual step for a catalog item already on a profile step', async () => {
    await SchoolForm.create({
      key: 'school.realschule',
      title: { en: 'Intermediate secondary school', de: 'Realschule' },
      category: 'allgemeinbildend',
      shortDescription: {
        en: ['A general school.', 'It prepares students.', 'It leads to a certificate.'],
        de: ['Eine allgemeinbildende Schule.', 'Sie bereitet vor.', 'Sie führt zu einem Abschluss.'],
      },
    });
    const user = await workspaceUser();
    const { getOrCreateWorkspace } = require('../services/careerPuzzle/puzzleSeedService');
    const workspace = await getOrCreateWorkspace(user._id);
    const path = workspace.paths[0];
    const seed = path.nodes.find((node) => String(node.pieceKey).startsWith('edu.'));
    const endpoint = { entityType: 'schoolform', entityId: 'school.realschule' };
    await updatePathNode(user._id, path.pathId, seed.instanceId, {
      category: 'school',
      endpoint,
    });

    const duplicate = await appendLockedProfileNode(user._id, path.pathId, {
      category: 'school',
      endpoint,
    }).catch((err) => err);

    expect(duplicate).toBeInstanceOf(Error);
    expect(duplicate.status).toBe(400);
    expect(duplicate.message).toMatch(/already on this path/);
  });

  test('keeps the profile path on the saved plan in step with the draft', async () => {
    await SchoolForm.create({
      key: 'school.meister',
      title: { en: 'Master craft school', de: 'Meisterschule' },
      category: 'beruflich',
      shortDescription: {
        en: ['Trains master craftspeople.', 'Covers the trade.', 'Ends with the examination.'],
        de: ['Bildet Meister aus.', 'Umfasst das Handwerk.', 'Endet mit der Prüfung.'],
      },
    });
    const user = await workspaceUser();
    const saved = await savePathAndReset(user._id, { title: 'First plan' });
    const favorite = saved.paths.find((path) => path.isFavorite);
    const draftId = saved.activePath.pathId;

    const added = await appendLockedProfileNode(user._id, draftId, {
      category: 'further_education',
      endpoint: { entityType: 'schoolform', entityId: 'school.meister' },
    });
    const lockedKeys = (path) => path.nodes
      .filter((node) => node.locked)
      .map((node) => `${node.pieceKey}:${node.entityId || ''}`);
    const draft = added.paths.find((path) => path.pathId === draftId);
    const favoriteAfterAdd = added.paths.find((path) => path.pathId === favorite.pathId);
    expect(lockedKeys(favoriteAfterAdd)).toEqual(lockedKeys(draft));

    const addedNode = draft.nodes.find((node) => node.entityId === 'school.meister');
    const dated = await updatePathNode(user._id, draftId, addedNode.instanceId, {
      endDate: { month: 7, year: 2020 },
    });
    const datedFavorite = dated.paths.find((path) => path.pathId === favorite.pathId);
    expect(
      datedFavorite.nodes.find((node) => node.entityId === 'school.meister')?.snapshot?.endDate
    ).toEqual({ month: 7, year: 2020 });

    await deleteLockedProfileNode(user._id, draftId, addedNode.instanceId);
    const reloaded = await getWorkspace(user._id);
    const reloadedFavorite = reloaded.paths.find((path) => path.pathId === favorite.pathId);
    const reloadedDraft = reloaded.paths.find((path) => path.pathId === draftId);
    expect(lockedKeys(reloadedFavorite)).toEqual(lockedKeys(reloadedDraft));
    expect(reloadedFavorite.nodes.some((node) => node.entityId === 'school.meister')).toBe(false);
  });
});
