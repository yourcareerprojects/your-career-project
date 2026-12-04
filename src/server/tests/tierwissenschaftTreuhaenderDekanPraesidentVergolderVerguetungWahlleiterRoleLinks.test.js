const {
  tierwissenschaftTreuhaenderDekanPraesidentVergolderVerguetungWahlleiterRoleLinks,
} = require('../../../scripts/lib/tierwissenschaftTreuhaenderDekanPraesidentVergolderVerguetungWahlleiterRoleLinks');

describe('animal science, trusteeship, dean, president, gilding, compensation, and election role links', () => {
  const links = tierwissenschaftTreuhaenderDekanPraesidentVergolderVerguetungWahlleiterRoleLinks();
  const animalScience = 'http://data.europa.eu/esco/occupation/557f9ccc-4e46-4bb2-8d20-272cd978b152';
  const trustee = 'http://data.europa.eu/esco/occupation/7284ccbf-e2fd-4e2f-8bbf-bc54eab610d5';
  const dean = 'http://data.europa.eu/esco/occupation/e4ad2547-9188-4fbd-897a-c91b3c097779';
  const president = 'http://data.europa.eu/esco/occupation/01649ae9-22ee-4dba-83a8-3a2c51fbbe95';
  const gilder = 'de-ausbildung-vergolder';
  const compensation = 'http://data.europa.eu/esco/occupation/1fce1be0-bf52-449b-9a2b-3f2cc710290a';
  const election = 'de-cleanup2026-wahlleiter';
  const sources = new Set([animalScience, trustee, dean, president, gilder, compensation, election]);
  const chief = 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2';
  const schoolHead = 'http://data.europa.eu/esco/occupation/2b7d34db-11b6-4c10-b227-3917752e28ac';
  const stateSecretary = 'http://data.europa.eu/esco/occupation/0ee67d5e-8de9-48f0-97c5-ba23d486b1e9';

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 39 role links', () => {
    expect(links).toHaveLength(39);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (sources.has(link.fromId) || sources.has(link.toId))
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(13);
    expect(adjacent).toHaveLength(25);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(dean, schoolHead)).toBeUndefined();
    expect(pair(president, schoolHead)).toBeUndefined();
    expect(pair(dean, stateSecretary)).toBeUndefined();
    expect(pair(president, stateSecretary)).toBeUndefined();
    expect(pair(trustee, chief)).toBeUndefined();
    expect(pair(dean, chief)).toBeUndefined();
    expect(pair(president, chief)).toBeUndefined();
    expect(pair(dean, president)).toBeUndefined();

    expect(pair(animalScience, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: animalScience,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(animalScience, 'de-cleanup2026-zoologe')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(trustee, 'http://data.europa.eu/esco/occupation/50760da6-abc3-424c-b159-8ddf0818e016')).toMatchObject({
      fromId: trustee,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(trustee, 'de-cleanup2026-compliance-manager')).toMatchObject({
      fromId: trustee,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(dean, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(president, 'http://data.europa.eu/esco/occupation/190ec9a5-938c-45a5-bd9c-c12b1af33353')).toMatchObject({
      fromId: president,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(gilder, 'de-ausbildung-maler-und-lackierer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(compensation, 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30')).toMatchObject({
      fromId: compensation,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(election, stateSecretary)).toMatchObject({
      fromId: election,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
