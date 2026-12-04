const {
  aiConsultantResearcherSecurityCommunicationComplementaryCosmeticArtTherapyRoleLinks,
} = require('../../../scripts/lib/aiConsultantResearcherSecurityCommunicationComplementaryCosmeticArtTherapyRoleLinks');

describe('AI consulting, research, security, communication, complementary therapy, cosmetic chemistry, and art therapy role links', () => {
  const links = aiConsultantResearcherSecurityCommunicationComplementaryCosmeticArtTherapyRoleLinks();
  const consultant = 'de-cleanup2026-ki-berater';
  const research = 'de-cleanup2026-ki-forschungswissenschaftler';
  const security = 'de-cleanup2026-ki-sicherheitsspezialist';
  const communication = 'http://data.europa.eu/esco/occupation/6cd08cbe-7611-4d70-8886-6c59c0385442';
  const complementary = 'http://data.europa.eu/esco/occupation/c2a29b8d-1042-4766-a162-e174c7a77421';
  const cosmetic = 'http://data.europa.eu/esco/occupation/11b6390b-1e48-4903-a5df-d3e04b451a19';
  const artTherapy = 'http://data.europa.eu/esco/occupation/eb48ccbd-75f2-4799-81be-443034858473';
  const sources = new Set([consultant, research, security, communication, complementary, cosmetic, artTherapy]);

  function pair(left, right) {
    const key = [left, right].sort().join('|');
    return links.find((link) => [link.fromId, link.toId].sort().join('|') === key);
  }

  test('keeps the reviewed set of 35 role links', () => {
    expect(links).toHaveLength(35);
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
    expect(advancement).toHaveLength(1);
    expect(lateral).toHaveLength(15);
    expect(adjacent).toHaveLength(19);
    expect(advancement.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(adjacent.every((link) => link.directed === true && sources.has(link.fromId))).toBe(true);
    expect(lateral.every((link) => link.directed === false && link.fromId < link.toId)).toBe(true);

    const pairs = links.map((link) => `${link.fromId}|${link.toId}|${link.relationType}`);
    expect(new Set(pairs).size).toBe(links.length);
    const undirectedPairs = links.map((link) => [link.fromId, link.toId].sort().join('|'));
    expect(new Set(undirectedPairs).size).toBe(links.length);

    expect(pair(research, 'de-cleanup2026-forschungsgruppenleitung')).toMatchObject({
      fromId: research,
      relationType: 'advancement',
      directed: true,
    });
    expect(pair(communication, 'http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b')).toMatchObject({
      fromId: communication,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(cosmetic, 'http://data.europa.eu/esco/occupation/779d13be-60b4-48f3-a339-fe483be96c7f')).toMatchObject({
      fromId: cosmetic,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(artTherapy, 'http://data.europa.eu/esco/occupation/af69484e-b43f-4685-b22d-f3418df45c4d')).toMatchObject({
      fromId: artTherapy,
      relationType: 'adjacent',
      directed: true,
    });
    expect(pair(research, security)).toMatchObject({
      relationType: 'lateral',
      directed: false,
    });
    expect(pair(consultant, 'de-cleanup2026-ki-produktmanager')).toBeUndefined();
    expect(pair(research, 'http://data.europa.eu/esco/occupation/35553663-deab-4d9a-bf22-15c1625d28e8')).toBeUndefined();
    expect(pair(cosmetic, 'de-cleanup2026-chemiker')).toBeUndefined();
    expect(pair(artTherapy, 'http://data.europa.eu/esco/occupation/3d616092-b4fd-4c14-b0e9-a9119bbbd171')).toBeUndefined();
  });
});
