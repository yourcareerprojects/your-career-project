const {
  drogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinks,
} = require('../../../scripts/lib/drogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinks');

describe('drugstore, e-government, microelectronics, energy, development, screed, agriculture, and employment role links', () => {
  const links = drogistEgovernmentMicroelectronicsEnergyDevelopmentScreedAgrarserviceEmploymentRoleLinks();
  const drugstore = 'de-ausbildung-drogist';
  const egovernment = 'de-cleanup2026-egovernment-spezialist';
  const microelectronics = 'de-cleanup2026-elektroingenieur-mikroelektronik';
  const energy = 'de-cleanup2026-energieeffizienzmanager';
  const development = 'http://data.europa.eu/esco/occupation/93b11f0f-69af-4ece-b9da-f29aab7d38d3';
  const screed = 'de-ausbildung-estrichleger';
  const agriculture = 'de-ausbildung-fachkraft-agrarservice';
  const employment = 'de-ausbildung-fachkraft-arbeitsmarktdienstleistungen';
  const sources = new Set([drugstore, egovernment, microelectronics, energy, development, screed, agriculture, employment]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 40 role links', () => {
    expect(links).toHaveLength(40);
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
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(10);
    expect(adjacent).toHaveLength(30);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(drugstore, 'http://data.europa.eu/esco/occupation/c2a29b8d-1042-4766-a162-e174c7a77421')).toBeUndefined();
    expect(pair(microelectronics, 'de-cleanup2026-photonikingenieur')).toBeUndefined();
    expect(pair(screed, 'http://data.europa.eu/esco/occupation/a520fba4-2a29-43a0-bfd5-43892306501d')).toBeUndefined();
    expect(pair(agriculture, 'de-cleanup2026-windenergietechniker')).toBeUndefined();
    expect(pair(employment, 'http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0')).toBeUndefined();
    expect(pair(development, 'http://data.europa.eu/esco/occupation/8a0afc76-4a09-449a-9e7b-a33495889f95')).toBeUndefined();

    expect(pair(drugstore, 'de-ausbildung-verkaeufer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(microelectronics, development)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(employment, egovernment)).toMatchObject({
      fromId: employment,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(energy, 'de-cleanup2026-ressourcenmanager')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(screed, 'de-ausbildung-beton-stahlbetonbauer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(agriculture, 'http://data.europa.eu/esco/occupation/534d18fe-eae4-4a02-af4d-f78e92faa5d5')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
  });
});
