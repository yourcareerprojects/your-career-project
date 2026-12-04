const {
  musikNeurologNotarNuklearOtaJugendPensionRoleLinks,
} = require('../../../scripts/lib/musikNeurologNotarNuklearOtaJugendPensionRoleLinks');

describe('music therapy, neurology, notary clerk, nuclear engineering, nuclear medicine, surgical assistant, residential youth, and pension-scheme role links', () => {
  const links = musikNeurologNotarNuklearOtaJugendPensionRoleLinks();
  const music = 'http://data.europa.eu/esco/occupation/3d616092-b4fd-4c14-b0e9-a9119bbbd171';
  const neurology = 'de-cleanup2026-neurolog';
  const notaryClerk = 'de-ausbildung-notarfachangestellter';
  const nuclear = 'http://data.europa.eu/esco/occupation/f14194e2-8e7f-4fc9-9c8c-78d9ae2e7284';
  const nuclearMedicine = 'de-cleanup2026-nuklearmediziner';
  const ota = 'de-cleanup2026-operationstechnischer-assistent';
  const youth = 'http://data.europa.eu/esco/occupation/4d7d2628-1405-4ff2-b5b5-bd0d57ed9bbd';
  const pension = 'http://data.europa.eu/esco/occupation/6724e558-2d75-4116-a473-91a4c14d4c69';
  const sources = new Set([music, neurology, notaryClerk, nuclear, nuclearMedicine, ota, youth, pension]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 48 role links', () => {
    expect(links).toHaveLength(48);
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
    expect(lateral).toHaveLength(12);
    expect(adjacent).toHaveLength(36);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(music, 'http://data.europa.eu/esco/occupation/4a29eab1-5f02-4723-a863-e2d5a0614dfa')).toBeUndefined();
    expect(pair(nuclear, 'http://data.europa.eu/esco/occupation/58db3ac6-5217-4d46-8a4c-126598be1d13')).toBeUndefined();
    expect(pair(nuclearMedicine, 'http://data.europa.eu/esco/occupation/5efb4fff-8c5f-4697-9587-034d9f6af094')).toBeUndefined();
    expect(pair(ota, 'http://data.europa.eu/esco/occupation/16e65196-3449-4c88-b379-0aa98f43db2b')).toBeUndefined();
    expect(pair(ota, 'http://data.europa.eu/esco/occupation/7005c266-d1a9-42ac-8c36-b42d5d755463')).toBeUndefined();
    expect(pair(youth, 'http://data.europa.eu/esco/occupation/f5576c5b-8d03-4a3d-9cb7-b8c4ac07a7ef')).toBeUndefined();
    expect(pair(youth, 'http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a')).toBeUndefined();
    expect(pair(youth, 'http://data.europa.eu/esco/occupation/03d79393-7b30-4159-945b-01963eddd302')).toBeUndefined();
    expect(pair(pension, 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2')).toBeUndefined();
    expect(pair(pension, 'http://data.europa.eu/esco/occupation/068c2787-58ff-468e-bbb6-c4e5dd6ee482')).toBeUndefined();

    expect(pair(music, 'http://data.europa.eu/esco/occupation/c2a29b8d-1042-4766-a162-e174c7a77421')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(music, 'de-cleanup2026-heilpaedagoge')).toMatchObject({
      fromId: music,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(neurology, nuclearMedicine)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(neurology, 'de-cleanup2026-ki-forschungswissenschaftler')).toMatchObject({
      fromId: neurology,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(notaryClerk, 'http://data.europa.eu/esco/occupation/d21890a3-cbe9-49df-9a19-a4120d866548')).toMatchObject({
      fromId: notaryClerk,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(notaryClerk, 'de-ausbildung-rechtsanwaltsfachangestellter')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(nuclear, 'de-cleanup2026-ingenieur-energienetze')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(nuclear, 'de-cleanup2026-betriebsfuehrer-energieanlagen')).toMatchObject({
      fromId: nuclear,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(nuclearMedicine, 'http://data.europa.eu/esco/occupation/e139b0a3-3bc5-4c33-bfbf-51ac20ac12fa')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(nuclearMedicine, 'http://data.europa.eu/esco/occupation/c6c48286-2037-47e3-a132-b745dce858e2')).toMatchObject({
      fromId: nuclearMedicine,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(ota, 'http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(ota, 'de-cleanup2026-clinical-research-manager')).toMatchObject({
      fromId: ota,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(youth, 'http://data.europa.eu/esco/occupation/094e04fd-3039-4615-850b-b232794f84f5')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(youth, 'de-ausbildung-fachkraft-arbeitsmarktdienstleistungen')).toMatchObject({
      fromId: youth,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(pension, 'de-cleanup2026-treasury-manager')).toMatchObject({
      fromId: pension,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(pension, 'http://data.europa.eu/esco/occupation/a2b81132-2147-4c8e-b250-e6290ed906ea')).toMatchObject({
      fromId: pension,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
