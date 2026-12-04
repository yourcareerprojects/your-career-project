const {
  rechtRecyclingReiseRobotikSchiffMaklerSportRoleLinks,
} = require('../../../scripts/lib/rechtRecyclingReiseRobotikSchiffMaklerSportRoleLinks');

describe('legal clerk, recycling, tour operator, robotics, shipbuilding, naval architecture, shipbroker, and sports role links', () => {
  const links = rechtRecyclingReiseRobotikSchiffMaklerSportRoleLinks();
  const legal = 'de-ausbildung-rechtsanwalts-und-notarfachangestellter';
  const recycling = 'de-cleanup2026-recyclingingenieur';
  const tourOperator = 'de-cleanup2026-reiseveranstalter';
  const robotics = 'de-cleanup2026-robotiktechniker';
  const shipbuilder = 'http://data.europa.eu/esco/occupation/8afab6c4-6145-4ea1-a0ae-d2c3438bda7e';
  const architect = 'http://data.europa.eu/esco/occupation/5a58da2b-2fa0-40d4-a9f5-fead48e7de88';
  const broker = 'http://data.europa.eu/esco/occupation/94adbb11-1c90-4092-ae91-781e8a55865d';
  const sports = 'de-ausbildung-sportfachmann';
  const sources = new Set([legal, recycling, tourOperator, robotics, shipbuilder, architect, broker, sports]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 44 role links', () => {
    expect(links).toHaveLength(44);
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
    expect(lateral).toHaveLength(16);
    expect(adjacent).toHaveLength(28);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(robotics, 'de-ausbildung-industrieelektriker')).toBeUndefined();
    expect(pair(robotics, 'de-ausbildung-mechatroniker')).toBeUndefined();
    expect(pair(shipbuilder, 'de-ausbildung-bootsbauer')).toBeUndefined();
    expect(pair(sports, 'http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7')).toBeUndefined();
    expect(pair(broker, 'de-ausbildung-schifffahrtskaufmann')).toBeUndefined();

    expect(pair(legal, 'de-ausbildung-notarfachangestellter')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(legal, 'de-cleanup2026-compliance-manager')).toMatchObject({
      fromId: legal,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(recycling, 'de-cleanup2026-verfahrensingenieur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(recycling, 'de-cleanup2026-umweltberater')).toMatchObject({
      fromId: recycling,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(tourOperator, 'http://data.europa.eu/esco/occupation/b5d76ddd-f59a-491a-9543-f6c0e2d8a950')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(tourOperator, 'http://data.europa.eu/esco/occupation/02609ece-cea3-43fa-bf38-b6fb821f28b2')).toMatchObject({
      fromId: tourOperator,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(robotics, 'de-cleanup2026-automatisierungstechniker')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(robotics, 'de-cleanup2026-robotikingenieur')).toMatchObject({
      fromId: robotics,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(shipbuilder, architect)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(shipbuilder, 'de-cleanup2026-schiffbauingenieur')).toMatchObject({
      fromId: shipbuilder,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(architect, 'de-cleanup2026-maschinenbauingenieur')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(architect, 'de-cleanup2026-luft-und-raumfahrtingenieur')).toMatchObject({
      fromId: architect,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(broker, 'de-ausbildung-kaufmann-frau-spedition-logistikdienstleistung')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(broker, 'de-cleanup2026-logistikmanager')).toMatchObject({
      fromId: broker,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(sports, 'http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(sports, 'http://data.europa.eu/esco/occupation/006cc1f9-2841-41c3-991a-dc3f2f3bd533')).toMatchObject({
      fromId: sports,
      relationType: 'adjacent',
      directed: true,
    });
  });
});
