const {
  portCourierFosterCateringDrivingFireFinanceFloristRoleLinks,
} = require('../../../scripts/lib/portCourierFosterCateringDrivingFireFinanceFloristRoleLinks');

describe('port, courier, foster, catering, driving, fire, finance, and florist role links', () => {
  const links = portCourierFosterCateringDrivingFireFinanceFloristRoleLinks();
  const port = 'de-ausbildung-fachkraft-hafenlogistik';
  const courier = 'de-ausbildung-fachkraft-kurier-express-post';
  const foster = 'http://data.europa.eu/esco/occupation/1f5932eb-b36d-44e1-a063-7aa9e228af51';
  const restaurant = 'de-ausbildung-fachkraft-restaurants-veranstaltungsgastronomie';
  const driving = 'http://data.europa.eu/esco/occupation/39d7dca7-5e0b-4308-889e-9e3d22a3cb56';
  const fire = 'http://data.europa.eu/esco/occupation/b8139469-92cc-4f57-9e69-a0d9f7fc3817';
  const finance = 'de-cleanup2026-financial-data-analyst';
  const florist = 'de-ausbildung-florist';
  const sources = new Set([port, courier, foster, restaurant, driving, fire, finance, florist]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 34 role links', () => {
    expect(links).toHaveLength(34);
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
    expect(lateral).toHaveLength(3);
    expect(adjacent).toHaveLength(31);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(port, 'http://data.europa.eu/esco/occupation/e4cdfa86-c3b1-41f1-a4e2-384c73d03bd3')).toBeUndefined();
    expect(pair(restaurant, 'de-ausbildung-fachkraft-systemgastronomie')).toBeUndefined();
    expect(pair(fire, 'http://data.europa.eu/esco/occupation/d23fbcdc-d5e9-4724-a83f-99a0cfa8adb0')).toBeUndefined();
    expect(pair(florist, 'http://data.europa.eu/esco/occupation/1b949bae-882f-40ff-9fe7-3c8ede5e38b5')).toBeUndefined();
    expect(pair(finance, 'http://data.europa.eu/esco/occupation/2d3d7188-47ab-49b9-9045-e452d9db06f1')).toBeUndefined();
    expect(pair(driving, 'http://data.europa.eu/esco/occupation/a79e7622-2307-44e2-94cc-d1ff1caf655a')).toBeUndefined();

    expect(pair(port, courier)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(driving, fire)).toMatchObject({
      fromId: driving,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(florist, 'de-ausbildung-verkaeufer')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(finance, 'de-cleanup2026-treasury-manager')).toMatchObject({
      fromId: finance,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(foster, 'http://data.europa.eu/esco/occupation/b73f4ce5-13fa-43a0-bbf6-01d7315849b8')).toMatchObject({
      fromId: foster,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
