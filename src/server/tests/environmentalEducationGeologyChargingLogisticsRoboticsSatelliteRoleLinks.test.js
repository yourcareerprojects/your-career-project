const {
  environmentalEducationGeologyChargingLogisticsRoboticsSatelliteRoleLinks,
} = require('../../../scripts/lib/environmentalEducationGeologyChargingLogisticsRoboticsSatelliteRoleLinks');

describe('environmental education, geology, charging, logistics, robotics, and satellite role links', () => {
  const links = environmentalEducationGeologyChargingLogisticsRoboticsSatelliteRoleLinks();
  const education = 'http://data.europa.eu/esco/occupation/1185cfe1-49a7-44a7-8dee-45b2f36727f9';
  const geology = 'http://data.europa.eu/esco/occupation/e9665bdf-2989-4dc5-9aa9-7b791e489779';
  const charging = 'de-cleanup2026-ladeinfrastruktur-techniker';
  const logistics = 'de-cleanup2026-logistik-automatisierungstechniker';
  const robotics = 'de-cleanup2026-robotik-automatisierungstechniker';
  const logisticsRobotics = 'de-cleanup2026-robotik-automatisierungstechniker-logistik';
  const satellite = 'de-cleanup2026-satellitentechniker';
  const sources = new Set([education, geology, charging, logistics, robotics, logisticsRobotics, satellite]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 62 role links', () => {
    expect(links).toHaveLength(62);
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
    expect(lateral).toHaveLength(16);
    expect(adjacent).toHaveLength(46);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(education, 'de-cleanup2026-umweltberater')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(geology, 'de-cleanup2026-hydrologe')).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(charging, 'de-cleanup2026-facility-manager')).toMatchObject({
      fromId: charging,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(logistics, logisticsRobotics)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(robotics, 'de-cleanup2026-validierungsingenieur')).toMatchObject({
      fromId: robotics,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(logisticsRobotics, 'de-cleanup2026-industrial-iot-engineer')).toMatchObject({
      fromId: logisticsRobotics,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(satellite, 'de-cleanup2026-photonikingenieur')).toMatchObject({
      fromId: satellite,
      relationType: 'adjacent',
      directed: true,
    });

    expect(pair(education, 'http://data.europa.eu/esco/occupation/6cd08cbe-7611-4d70-8886-6c59c0385442')).toBeUndefined();
    expect(pair(education, 'de-cleanup2026-nachhaltigkeitsmanager-tourismus')).toBeUndefined();
    expect(pair(education, 'de-cleanup2026-foerster')).toBeUndefined();
    expect(pair(geology, 'de-cleanup2026-praeparationstechnischer-assistent')).toBeUndefined();
    expect(pair(satellite, 'de-cleanup2026-raumfahrtsystemingenieur')).toBeUndefined();
  });
});
