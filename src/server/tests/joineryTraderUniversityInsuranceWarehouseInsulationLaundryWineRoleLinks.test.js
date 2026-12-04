const {
  joineryTraderUniversityInsuranceWarehouseInsulationLaundryWineRoleLinks,
} = require('../../../scripts/lib/joineryTraderUniversityInsuranceWarehouseInsulationLaundryWineRoleLinks');

describe('joinery, trader, university, insurance, warehouse, insulation, laundry, and wine role links', () => {
  const links = joineryTraderUniversityInsuranceWarehouseInsulationLaundryWineRoleLinks();
  const joinery = 'http://data.europa.eu/esco/occupation/87580fa5-39d2-4b7e-9274-b744e684f17c';
  const trader = 'http://data.europa.eu/esco/occupation/3b6d4443-4518-4fb3-ae44-188a958e328d';
  const president = 'http://data.europa.eu/esco/occupation/01649ae9-22ee-4dba-83a8-3a2c51fbbe95';
  const agency = 'http://data.europa.eu/esco/occupation/594170bc-5663-40b0-97ef-c9f1ad51b2a0';
  const warehouse = 'de-cleanup2026-warehouse-manager';
  const insulation = 'http://data.europa.eu/esco/occupation/0181835d-dd00-49e2-9fc4-e1382a65957f';
  const laundry = 'http://data.europa.eu/esco/occupation/0da51178-e386-4534-ae71-15ba789ad756';
  const vineyard = 'http://data.europa.eu/esco/occupation/2104ee38-2fd1-4647-8f60-d2200f069805';
  const sources = new Set([joinery, trader, president, agency, warehouse, insulation, laundry, vineyard]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 36 role links', () => {
    expect(links).toHaveLength(36);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId !== link.toId
      && (sources.has(link.fromId) || sources.has(link.toId))
      && link.reason.length > 0
      && link.reason.length <= 500
      && !link.reason.includes('proposed')
    ))).toBe(true);

    const advancement = links.filter((link) => link.relationType === 'advancement');
    const lateral = links.filter((link) => link.relationType === 'lateral');
    const adjacent = links.filter((link) => link.relationType === 'adjacent');
    expect(advancement).toHaveLength(0);
    expect(lateral).toHaveLength(17);
    expect(adjacent).toHaveLength(19);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(joinery, 'de-ausbildung-zimmerer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(joinery, 'http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528')).toBeUndefined();
    expect(pair(trader, 'de-cleanup2026-fondsmanager')).toMatchObject({
      fromId: trader,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(president, 'de-cleanup2026-stiftungsvorstand')).toMatchObject({
      fromId: president,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(president, 'http://data.europa.eu/esco/occupation/e4ad2547-9188-4fbd-897a-c91b3c097779')).toBeUndefined();
    expect(pair(agency, 'http://data.europa.eu/esco/occupation/a198de8c-24b1-4002-982f-a57ae6d6c19c')).toBeUndefined();
    expect(pair(warehouse, 'de-cleanup2026-logistikmanager')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(warehouse, 'http://data.europa.eu/esco/occupation/aacc3918-b5d3-484b-9480-5d29aa550d74')).toMatchObject({
      fromId: warehouse,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(insulation, 'de-cleanup2026-gebaeudeenergieberater')).toMatchObject({
      fromId: insulation,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(laundry, 'http://data.europa.eu/esco/occupation/b42c5ed4-c6e4-4694-934f-96127719cc43')).toMatchObject({
      fromId: laundry,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(vineyard, 'http://data.europa.eu/esco/occupation/2d92f7f5-d2b1-4223-92c4-23c33f8604fc')).toMatchObject({
      fromId: vineyard,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(vineyard, 'de-ausbildung-winzer')).toBeUndefined();
  });
});
