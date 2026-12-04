const CareerPath = require('../models/CareerPath');
const Apprenticeship = require('../models/Apprenticeship');
const SchoolForm = require('../models/SchoolForm');
const StudyProgram = require('../models/StudyProgram');
const Link = require('../models/Link');
const { UNASSIGNED_ROLE_DOMAIN } = require('../../constants/industries');
const {
  LINK_ENTITY_TYPES,
  LINK_RELATION_TYPES,
  LINK_SOURCES,
  ALLOWED_LINK_MATRIX,
  canonicalizeUndirectedLink,
  isAllowedLinkCombination,
  isSelfLink,
} = require('../../constants/entityLinks');

function role(escoId, title) {
  return {
    escoId,
    title: { en: title },
    domain: UNASSIGNED_ROLE_DOMAIN,
  };
}

async function seedCatalog() {
  await CareerPath.create([
    role('role-a', 'Role A'),
    role('role-b', 'Role B'),
  ]);
  await Apprenticeship.create({
    key: 'mech',
    title: { en: 'Mechatronics' },
    shortDescription: { en: 'Mechatronics training' },
  });
  await Apprenticeship.create({
    key: 'elec',
    title: { en: 'Electronics' },
    shortDescription: { en: 'Electronics training' },
  });
  await SchoolForm.create({ key: 'gymnasium', title: { en: 'Gymnasium' } });
  await StudyProgram.create({
    subjectKey: 'informatik',
    key: 'informatik.bachelor',
    degreeLevel: 'bachelor',
    title: { en: 'Computer science' },
  });
}

describe('entity link constants', () => {
  test('keeps relation types and entity order in one list', () => {
    expect(LINK_ENTITY_TYPES).toEqual([
      'role',
      'apprenticeship',
      'schoolform',
      'studyProgram',
    ]);
    expect(LINK_RELATION_TYPES).toEqual([
      'advancement',
      'lateral',
      'adjacent',
      'leads_to',
      'alternative',
    ]);
    expect(LINK_SOURCES).toEqual(['manual', 'suggested', 'confirmed']);
    expect(Link.schema.options.collection).toBe('links');
    expect(Link.schema.options.timestamps).toBe(true);
  });

  test('declares the unique endpoint index and both lookup directions', () => {
    const indexes = Link.schema.indexes().map(([fields, options]) => ({
      fields,
      unique: Boolean(options && options.unique),
    }));

    expect(indexes).toEqual(expect.arrayContaining([
      {
        fields: {
          fromType: 1,
          fromId: 1,
          toType: 1,
          toId: 1,
          relationType: 1,
        },
        unique: true,
      },
      { fields: { fromType: 1, fromId: 1 }, unique: false },
      { fields: { toType: 1, toId: 1 }, unique: false },
    ]));
  });

  test('sorts undirected endpoints by type, then by id, and leaves directed links unchanged', () => {
    const acrossTypes = {
      fromType: 'studyProgram',
      fromId: 'informatik',
      toType: 'role',
      toId: 'role-a',
      directed: false,
    };
    canonicalizeUndirectedLink(acrossTypes);
    expect(acrossTypes).toMatchObject({
      fromType: 'role',
      fromId: 'role-a',
      toType: 'studyProgram',
      toId: 'informatik',
    });

    const sameType = {
      fromType: 'apprenticeship',
      fromId: 'mech',
      toType: 'apprenticeship',
      toId: 'elec',
      directed: false,
    };
    canonicalizeUndirectedLink(sameType);
    expect(sameType.fromId).toBe('elec');
    expect(sameType.toId).toBe('mech');

    const directed = {
      fromType: 'studyProgram',
      fromId: 'informatik',
      toType: 'role',
      toId: 'role-a',
      directed: true,
    };
    canonicalizeUndirectedLink(directed);
    expect(directed.fromType).toBe('studyProgram');
    expect(directed.toType).toBe('role');
  });

  test('treats the allowed matrix as permissive until a cell is narrowed', () => {
    expect(isAllowedLinkCombination('schoolform', 'role', 'advancement')).toBe(true);
    expect(isSelfLink({
      fromType: 'role',
      fromId: 'role-a',
      toType: 'role',
      toId: 'role-a',
    })).toBe(true);

    const matrix = { schoolform: { role: ['leads_to'] } };
    expect(isAllowedLinkCombination('schoolform', 'role', 'leads_to', matrix)).toBe(true);
    expect(isAllowedLinkCombination('schoolform', 'role', 'advancement', matrix)).toBe(false);
    expect(isAllowedLinkCombination('schoolform', 'apprenticeship', 'leads_to', matrix)).toBe(false);
  });
});

describe('links collection', () => {
  beforeAll(async () => {
    await Link.syncIndexes();
  });

  beforeEach(async () => {
    await seedCatalog();
  });

  test('stores a connection for each catalog type using its stable id', async () => {
    const saved = await Link.create({
      fromType: 'role',
      fromId: 'role-a',
      toType: 'apprenticeship',
      toId: 'mech',
      relationType: 'leads_to',
      directed: true,
      reason: ' Formal pathway ',
      strength: 3,
    });

    expect(saved.fromId).toBe('role-a');
    expect(saved.toId).toBe('mech');
    expect(saved.source).toBe('manual');
    expect(saved.reason).toBe('Formal pathway');
    expect(saved.createdAt).toBeInstanceOf(Date);
    expect(saved.updatedAt).toBeInstanceOf(Date);

    await Link.create({
      fromType: 'schoolform',
      fromId: 'gymnasium',
      toType: 'apprenticeship',
      toId: 'elec',
      relationType: 'leads_to',
      directed: true,
    });
    await Link.create({
      fromType: 'apprenticeship',
      fromId: 'mech',
      toType: 'studyProgram',
      toId: 'informatik.bachelor',
      relationType: 'alternative',
      directed: true,
    });
    await Link.create({
      fromType: 'studyProgram',
      fromId: 'informatik.bachelor',
      toType: 'role',
      toId: 'role-b',
      relationType: 'leads_to',
      directed: true,
      source: 'confirmed',
    });

    expect(await Link.countDocuments()).toBe(4);
    const confirmed = await Link.findOne({ fromType: 'studyProgram' });
    expect(confirmed.source).toBe('confirmed');
  });

  test('rejects a MongoDB _id where the stable id is required', async () => {
    const occupation = await CareerPath.findOne({ escoId: 'role-a' });
    const training = await Apprenticeship.findOne({ key: 'mech' });

    await expect(Link.create({
      fromType: 'role',
      fromId: String(occupation._id),
      toType: 'apprenticeship',
      toId: 'mech',
      relationType: 'leads_to',
      directed: true,
    })).rejects.toThrow('No role exists for id');

    await expect(Link.create({
      fromType: 'apprenticeship',
      fromId: String(training._id),
      toType: 'role',
      toId: 'role-a',
      relationType: 'leads_to',
      directed: true,
    })).rejects.toThrow('No apprenticeship exists for id');
  });

  test('rejects a missing entity, a self-link, and a strength outside 1-3', async () => {
    await expect(Link.create({
      fromType: 'studyProgram',
      fromId: 'does-not-exist',
      toType: 'role',
      toId: 'role-a',
      relationType: 'leads_to',
      directed: true,
    })).rejects.toThrow('No studyProgram exists for id "does-not-exist"');

    await expect(Link.create({
      fromType: 'role',
      fromId: 'role-a',
      toType: 'role',
      toId: 'role-a',
      relationType: 'lateral',
      directed: false,
    })).rejects.toThrow('A link cannot connect an entity to itself');

    await expect(Link.create({
      fromType: 'role',
      fromId: 'role-a',
      toType: 'role',
      toId: 'role-b',
      relationType: 'advancement',
      directed: true,
      strength: 4,
    })).rejects.toThrow(/strength/);

    await expect(Link.create({
      fromType: 'role',
      fromId: 'role-a',
      toType: 'role',
      toId: 'role-b',
      relationType: 'advancement',
      directed: true,
      strength: 1.5,
    })).rejects.toThrow(/strength/);

    expect(await Link.countDocuments()).toBe(0);
  });

  test('stores one undirected pair in canonical order and rejects the opposite write', async () => {
    const stored = await Link.create({
      fromType: 'apprenticeship',
      fromId: 'mech',
      toType: 'apprenticeship',
      toId: 'elec',
      relationType: 'lateral',
      directed: false,
    });
    expect(stored.fromId).toBe('elec');
    expect(stored.toId).toBe('mech');

    await expect(Link.create({
      fromType: 'apprenticeship',
      fromId: 'elec',
      toType: 'apprenticeship',
      toId: 'mech',
      relationType: 'lateral',
      directed: false,
    })).rejects.toMatchObject({ code: 11000 });

    expect(await Link.countDocuments()).toBe(1);
  });

  test('allows both directed directions and a second relation type on the same pair', async () => {
    await Link.create({
      fromType: 'role',
      fromId: 'role-a',
      toType: 'role',
      toId: 'role-b',
      relationType: 'advancement',
      directed: true,
    });
    await Link.create({
      fromType: 'role',
      fromId: 'role-b',
      toType: 'role',
      toId: 'role-a',
      relationType: 'advancement',
      directed: true,
    });
    await Link.create({
      fromType: 'role',
      fromId: 'role-a',
      toType: 'role',
      toId: 'role-b',
      relationType: 'adjacent',
      directed: true,
    });

    expect(await Link.countDocuments()).toBe(3);
  });

  test('canonicalizes an undirected update and rejects a missing target', async () => {
    const created = await Link.create({
      fromType: 'role',
      fromId: 'role-b',
      toType: 'role',
      toId: 'role-a',
      relationType: 'lateral',
      directed: true,
    });

    const updated = await Link.findOneAndUpdate(
      { _id: created._id },
      { directed: false },
      { new: true }
    );
    expect(updated.fromId).toBe('role-a');
    expect(updated.toId).toBe('role-b');
    expect(updated.directed).toBe(false);

    await expect(Link.updateOne(
      { _id: created._id },
      { toId: 'missing-role' }
    )).rejects.toThrow('No role exists for id "missing-role"');

    await expect(Link.updateMany({}, { directed: false })).rejects.toThrow(/updateMany/);
  });

  test('rejects a combination removed from the allowed matrix', async () => {
    const previous = ALLOWED_LINK_MATRIX.schoolform.role;
    ALLOWED_LINK_MATRIX.schoolform.role = ['leads_to'];
    try {
      await expect(Link.create({
        fromType: 'schoolform',
        fromId: 'gymnasium',
        toType: 'role',
        toId: 'role-a',
        relationType: 'advancement',
        directed: true,
      })).rejects.toThrow('This fromType, toType, and relationType combination is not allowed');

      const saved = await Link.create({
        fromType: 'schoolform',
        fromId: 'gymnasium',
        toType: 'role',
        toId: 'role-a',
        relationType: 'leads_to',
        directed: true,
      });
      expect(saved.relationType).toBe('leads_to');
    } finally {
      ALLOWED_LINK_MATRIX.schoolform.role = previous;
    }
  });
});
