const mongoose = require('mongoose');
const CareerPuzzle = require('../models/CareerPuzzle');
const CareerPath = require('../models/CareerPath');
const Apprenticeship = require('../models/Apprenticeship');
const { UNASSIGNED_ROLE_DOMAIN } = require('../../constants/industries');
const {
  categoryAllowsEntity,
  endpointFromPiece,
  normalizePathEndpoint,
  resolvePathEndpoint,
} = require('../../constants/catalogEndpoint');
const {
  assertCatalogEndpointExists,
} = require('../services/careerPuzzle/catalogEndpoint');

function nodeShell(extra = {}) {
  return {
    instanceId: 'n1',
    pieceId: new mongoose.Types.ObjectId(),
    pieceKey: 'edu.abitur',
    ...extra,
  };
}

describe('catalog endpoint on a path node', () => {
  test('reads a role from an ESCO piece and leaves narrative pieces empty', () => {
    expect(endpointFromPiece({ escoId: ' http://esco/a ' })).toEqual({
      entityType: 'role',
      entityId: 'http://esco/a',
    });
    expect(endpointFromPiece({ key: 'edu.abitur' })).toEqual({
      entityType: null,
      entityId: null,
    });
  });

  test('normalizes a catalog endpoint and rejects a partial one', () => {
    expect(normalizePathEndpoint(null)).toEqual({
      entityType: null,
      entityId: null,
    });
    expect(
      normalizePathEndpoint({
        entityType: 'schoolform',
        entityId: ' school.gymnasium ',
      })
    ).toEqual({
      entityType: 'schoolform',
      entityId: 'school.gymnasium',
    });
    expect(() => normalizePathEndpoint({ entityType: 'role' })).toThrow(
      /entityType and entityId/
    );
    expect(() => normalizePathEndpoint('role')).toThrow(/object/);
  });

  test('clears a stored endpoint when the category can no longer carry it', () => {
    const current = { entityType: 'role', entityId: 'esco-1' };
    expect(
      resolvePathEndpoint({
        current,
        patchEndpoint: undefined,
        category: 'school',
      })
    ).toEqual({ entityType: null, entityId: null });
    expect(
      resolvePathEndpoint({
        current,
        patchEndpoint: undefined,
        category: 'occupation',
      })
    ).toEqual({ entityType: 'role', entityId: 'esco-1' });
    expect(() =>
      resolvePathEndpoint({
        current,
        patchEndpoint: { entityType: 'role', entityId: 'esco-1' },
        category: 'university',
      })
    ).toThrow(/does not match/);
    expect(categoryAllowsEntity('further_education', 'schoolform')).toBe(true);
    expect(categoryAllowsEntity('university', 'studyProgram')).toBe(true);
    expect(categoryAllowsEntity('apprenticeship', 'apprenticeship')).toBe(true);
  });

  test('stores a paired endpoint and rejects a half pair or unknown type', async () => {
    const narrative = new CareerPuzzle({
      userId: new mongoose.Types.ObjectId(),
      activePathId: 'p1',
      paths: [{ pathId: 'p1', nodes: [nodeShell()] }],
    });
    expect(narrative.validateSync()).toBeUndefined();
    await narrative.save();
    const storedNarrative = await CareerPuzzle.findById(narrative._id).lean();
    expect(storedNarrative.paths[0].nodes[0].entityType).toBeNull();
    expect(storedNarrative.paths[0].nodes[0].entityId).toBeNull();

    const linked = new CareerPuzzle({
      userId: new mongoose.Types.ObjectId(),
      activePathId: 'p1',
      paths: [
        {
          pathId: 'p1',
          nodes: [
            nodeShell({
              entityType: 'apprenticeship',
              entityId: 'appr.baker',
            }),
          ],
        },
      ],
    });
    expect(linked.validateSync()).toBeUndefined();
    await linked.save();
    const storedLink = await CareerPuzzle.findById(linked._id).lean();
    expect(storedLink.paths[0].nodes[0].entityType).toBe('apprenticeship');
    expect(storedLink.paths[0].nodes[0].entityId).toBe('appr.baker');

    const half = new CareerPuzzle({
      userId: new mongoose.Types.ObjectId(),
      activePathId: 'p1',
      paths: [
        {
          pathId: 'p1',
          nodes: [nodeShell({ entityType: 'role', entityId: null })],
        },
      ],
    });
    expect(JSON.stringify(half.validateSync())).toMatch(
      /both be set or both be empty/
    );

    const badType = new CareerPuzzle({
      userId: new mongoose.Types.ObjectId(),
      activePathId: 'p1',
      paths: [
        {
          pathId: 'p1',
          nodes: [
            nodeShell({ entityType: 'certificate', entityId: 'edu.abitur' }),
          ],
        },
      ],
    });
    expect(badType.validateSync()).toBeDefined();
  });

  test('requires the catalog document before an endpoint is stored', async () => {
    await expect(
      assertCatalogEndpointExists({
        entityType: 'role',
        entityId: 'missing-role',
      })
    ).rejects.toThrow(/No role exists/);

    await CareerPath.create({
      escoId: 'esco-baker',
      title: { en: 'Baker' },
      domain: UNASSIGNED_ROLE_DOMAIN,
    });
    await expect(
      assertCatalogEndpointExists({
        entityType: 'role',
        entityId: 'esco-baker',
      })
    ).resolves.toBeUndefined();

    await Apprenticeship.create({
      key: 'appr.baker',
      title: { en: 'Baker apprenticeship' },
      shortDescription: { en: 'Trains bakers' },
    });
    await expect(
      assertCatalogEndpointExists({
        entityType: 'apprenticeship',
        entityId: 'appr.baker',
      })
    ).resolves.toBeUndefined();
  });
});
