const { staatsexamenRoleLinks } = require('../../../scripts/lib/staatsexamenRoleLinks');

describe('Staatsexamen role links', () => {
  const links = staatsexamenRoleLinks();

  test('keeps the reviewed set of 217 directed leads_to links', () => {
    expect(links).toHaveLength(217);
    expect(links.every((link) => (
      link.fromType === 'studyProgram'
      && link.toType === 'role'
      && link.relationType === 'leads_to'
      && link.directed === true
      && link.source === 'manual'
    ))).toBe(true);

    const byStrength = links.reduce((counts, link) => {
      counts[link.strength] = (counts[link.strength] || 0) + 1;
      return counts;
    }, {});
    expect(byStrength).toEqual({ 1: 173, 2: 33, 3: 11 });
  });

  test('puts strength 3 on the examination that licenses the profession', () => {
    const strength3 = links
      .filter((link) => link.strength === 3)
      .map((link) => `${link.fromId} -> ${link.toId}`);
    expect(strength3).toEqual([
      'stud.lebensmittelchemie.staatsexamen-2 -> de-cleanup2026-lebensmittelchemiker',
      'stud.berufs-und-wirtschaftspaedagogik.staatsexamen-2 -> http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a',
      'stud.wirtschaftspaedagogik.staatsexamen-2 -> http://data.europa.eu/esco/occupation/81f8d141-3f67-4fb0-a349-db0147ef7b3a',
      'stud.rechtswissenschaft.staatsexamen-2 -> http://data.europa.eu/esco/occupation/07bd65d7-c13f-443a-bdf6-88903f3822be',
      'stud.rechtswissenschaft.staatsexamen-2 -> http://data.europa.eu/esco/occupation/acf462a3-9c34-46cb-952a-c612c38299f4',
      'stud.rechtswissenschaft.staatsexamen-2 -> http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
      'stud.grundschul-primaerstufenpaedagogik.staatsexamen-2 -> http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302',
      'stud.sonderpaedagogik.staatsexamen-2 -> de-cleanup2026-foerderschullehrer',
      'stud.tiermedizin-veterinaermedizin.staatsexamen-2 -> http://data.europa.eu/esco/occupation/08984bec-31d8-4bb0-aa2f-d557761ff029',
      'stud.pharmazie.staatsexamen-3 -> de-cleanup2026-apotheker',
      'stud.zahnmedizin.staatsexamen-3 -> http://data.europa.eu/esco/occupation/a580e79a-b752-49c1-b033-b5ab2b34bfba',
    ]);
  });

  test('links the third section to the reviewed later posts', () => {
    const third = links
      .filter((link) => link.fromId.endsWith('.staatsexamen-3'))
      .map((link) => `${link.fromId} -> ${link.toId} @${link.strength}`);
    expect(third).toEqual([
      'stud.pharmazie.staatsexamen-3 -> de-cleanup2026-apotheker @3',
      'stud.zahnmedizin.staatsexamen-3 -> http://data.europa.eu/esco/occupation/a580e79a-b752-49c1-b033-b5ab2b34bfba @3',
      'stud.pharmazie.staatsexamen-3 -> http://data.europa.eu/esco/occupation/53cdcc84-e5ee-488c-aa09-88084e06d6d7 @1',
      'stud.pharmazie.staatsexamen-3 -> de-cleanup2026-pharmakovigilanz-spezialist @1',
      'stud.pharmazie.staatsexamen-3 -> http://data.europa.eu/esco/occupation/10291962-c0c7-4e5b-a7ed-0762b4d9b010 @1',
      'stud.pharmazie.staatsexamen-3 -> de-cleanup2026-formulierungsentwickler @1',
      'stud.pharmazie.staatsexamen-3 -> http://data.europa.eu/esco/occupation/0f845e64-de8b-431e-9fe3-1bccf8e1c5b9 @1',
      'stud.medizin.staatsexamen-3 -> http://data.europa.eu/esco/occupation/71f09c8b-a172-408c-b9e7-32e580e39ff6 @1',
      'stud.medizin.staatsexamen-3 -> de-cleanup2026-chirurg @1',
      'stud.medizin.staatsexamen-3 -> de-cleanup2026-internist @1',
      'stud.medizin.staatsexamen-3 -> de-cleanup2026-kardiolog @1',
      'stud.medizin.staatsexamen-3 -> de-cleanup2026-kinderarzt @1',
      'stud.medizin.staatsexamen-3 -> de-cleanup2026-neurolog @1',
      'stud.medizin.staatsexamen-3 -> de-cleanup2026-dermatolog @1',
      'stud.medizin.staatsexamen-3 -> de-cleanup2026-anaesthesist @1',
      'stud.medizin.staatsexamen-3 -> de-cleanup2026-patholog @1',
      'stud.medizin.staatsexamen-3 -> de-cleanup2026-nuklearmediziner @1',
      'stud.medizin.staatsexamen-3 -> http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094 @1',
      'stud.medizin.staatsexamen-3 -> de-cleanup2026-pharmakovigilanz-spezialist @1',
      'stud.medizin.staatsexamen-3 -> http://data.europa.eu/esco/occupation/10291962-c0c7-4e5b-a7ed-0762b4d9b010 @1',
      'stud.medizin.staatsexamen-3 -> http://data.europa.eu/esco/occupation/c6c48286-2037-47e3-a132-b745dce858e2 @1',
      'stud.medizin.staatsexamen-3 -> de-cleanup2026-clinical-research-manager @1',
      'stud.medizin.staatsexamen-3 -> http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa @1',
      'stud.pharmazie.staatsexamen-3 -> http://data.europa.eu/esco/occupation/e2a495fb-68a3-46f9-8753-6ce566a7a085 @1',
      'stud.pharmazie.staatsexamen-3 -> http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f @1',
      'stud.pharmazie.staatsexamen-3 -> de-cleanup2026-clinical-research-manager @1',
      'stud.zahnmedizin.staatsexamen-3 -> http://data.europa.eu/esco/occupation/5ac65daa-0896-4193-9f0e-8b00746b78a1 @1',
      'stud.zahnmedizin.staatsexamen-3 -> de-cleanup2026-clinical-research-manager @1',
      'stud.zahnmedizin.staatsexamen-3 -> http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa @1',
      'stud.zahnmedizin.staatsexamen-3 -> http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00 @1',
    ]);
  });
});
