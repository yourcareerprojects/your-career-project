const { roleRoleLinks } = require('../../../scripts/lib/roleRoleLinks');
const { neighboringSpecializationLinks } = require('../../../scripts/lib/neighboringSpecializationLinks');
const { managementRoleLinks } = require('../../../scripts/lib/managementRoleLinks');
const { unlinkedRoleLinks } = require('../../../scripts/lib/unlinkedRoleLinks');
const { threeKindRoleLinks } = require('../../../scripts/lib/threeKindRoleLinks');
const { remainingUnlinkedRoleLinks } = require('../../../scripts/lib/remainingUnlinkedRoleLinks');
const { wildlifeResearchRoleLinks } = require('../../../scripts/lib/wildlifeResearchRoleLinks');
const { vehicleReuseRoleLinks } = require('../../../scripts/lib/vehicleReuseRoleLinks');
const { facilityCaretakerRoleLinks } = require('../../../scripts/lib/facilityCaretakerRoleLinks');
const { blastingDivingRoleLinks } = require('../../../scripts/lib/blastingDivingRoleLinks');
const { dramaturgyRoleLinks } = require('../../../scripts/lib/dramaturgyRoleLinks');
const { militaryOrdnanceRoleLinks } = require('../../../scripts/lib/militaryOrdnanceRoleLinks');
const { consultingDevelopmentRoleLinks } = require('../../../scripts/lib/consultingDevelopmentRoleLinks');
const { educationRoleLinks } = require('../../../scripts/lib/educationRoleLinks');
const { energyTechnologyRoleLinks } = require('../../../scripts/lib/energyTechnologyRoleLinks');
const { treeCareWaterTreatmentRoleLinks } = require('../../../scripts/lib/treeCareWaterTreatmentRoleLinks');
const { modelRoleLinks } = require('../../../scripts/lib/modelRoleLinks');
const { financeSupervisionRoleLinks } = require('../../../scripts/lib/financeSupervisionRoleLinks');
const { coffeeRoasterRoleLinks } = require('../../../scripts/lib/coffeeRoasterRoleLinks');
const { healthcareRoleLinks } = require('../../../scripts/lib/healthcareRoleLinks');
const { eventManagerRoleLinks } = require('../../../scripts/lib/eventManagerRoleLinks');
const { insuranceActuaryRoleLinks } = require('../../../scripts/lib/insuranceActuaryRoleLinks');
const { legalServicesRoleLinks } = require('../../../scripts/lib/legalServicesRoleLinks');
const { manufacturingRoleLinks } = require('../../../scripts/lib/manufacturingRoleLinks');
const { stageAndSoundRoleLinks } = require('../../../scripts/lib/stageAndSoundRoleLinks');
const { solderingAndSmithingRoleLinks } = require('../../../scripts/lib/solderingAndSmithingRoleLinks');
const { transportRoleLinks } = require('../../../scripts/lib/transportRoleLinks');
const { naturalSciencesRoleLinks } = require('../../../scripts/lib/naturalSciencesRoleLinks');
const { nonprofitRoleLinks } = require('../../../scripts/lib/nonprofitRoleLinks');
const { pharmaceuticalRoleLinks } = require('../../../scripts/lib/pharmaceuticalRoleLinks');
const { astronautRoleLinks } = require('../../../scripts/lib/astronautRoleLinks');
const { publicSectorRoleLinks } = require('../../../scripts/lib/publicSectorRoleLinks');
const { publicOfficeRoleLinks } = require('../../../scripts/lib/publicOfficeRoleLinks');
const { retailRoleLinks } = require('../../../scripts/lib/retailRoleLinks');
const { timberTraderRoleLinks } = require('../../../scripts/lib/timberTraderRoleLinks');
const { frameMakerRoleLinks } = require('../../../scripts/lib/frameMakerRoleLinks');
const { demographyLiteratureRoleLinks } = require('../../../scripts/lib/demographyLiteratureRoleLinks');
const { socialWorkCriminologyRoleLinks } = require('../../../scripts/lib/socialWorkCriminologyRoleLinks');
const { technologyLeadershipRoleLinks } = require('../../../scripts/lib/technologyLeadershipRoleLinks');
const { professionalAthleteRoleLinks } = require('../../../scripts/lib/professionalAthleteRoleLinks');
const { biogasTechnicianRoleLinks } = require('../../../scripts/lib/biogasTechnicianRoleLinks');
const { mountainGuideParkRoleLinks } = require('../../../scripts/lib/mountainGuideParkRoleLinks');
const { furnitureDesignerRoleLinks } = require('../../../scripts/lib/furnitureDesignerRoleLinks');

describe('Furniture designer role links', () => {
  const links = furnitureDesignerRoleLinks();
  const designer = 'de-cleanup2026-moebeldesigner';
  const wood = 'http://data.europa.eu/esco/occupation/35cf772d-bbc9-4eb4-9ca6-5f982649d436';

  test('keeps the reviewed set of 1 role link', () => {
    expect(links).toHaveLength(1);
    expect(links.every((link) => (
      link.fromType === 'role'
      && link.toType === 'role'
      && link.source === 'manual'
      && link.strength === 2
      && link.fromId === designer
      && link.fromId !== link.toId
      && link.reason.length > 0
      && link.reason.length <= 500
    ))).toBe(true);

    expect(links.filter((link) => link.relationType === 'advancement')).toHaveLength(0);
    expect(links.filter((link) => link.relationType === 'lateral')).toHaveLength(0);
    expect(links.filter((link) => link.relationType === 'adjacent')).toHaveLength(1);
    expect(links[0]).toEqual(expect.objectContaining({
      fromId: designer,
      toId: wood,
      relationType: 'adjacent',
      directed: true,
    }));

    const absent = [
      'de-cleanup2026-forst-und-holzingenieur',
      'de-cleanup2026-holzbauingenieur',
      'http://data.europa.eu/esco/occupation/bc4d1659-6860-488e-bc13-e87eb0e36f67',
      'http://data.europa.eu/esco/occupation/d2db926b-8b14-4686-9c98-fb0dc3a38cbb',
      'http://data.europa.eu/esco/occupation/5a551d36-0e14-40ab-84a2-7aa9b37dc528',
      'de-ausbildung-tischler',
      'http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775',
      'http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d',
      'http://data.europa.eu/esco/occupation/e5a63940-57d3-4065-8713-74b4e2c93063',
    ];
    for (const id of absent) {
      expect(links.some((link) => link.fromId === id || link.toId === id)).toBe(false);
    }
  });

  test('does not repeat a role pair already stored', () => {
    const stored = new Set(
      [
        ...roleRoleLinks(),
        ...neighboringSpecializationLinks(),
        ...managementRoleLinks(),
        ...unlinkedRoleLinks(),
        ...threeKindRoleLinks(),
        ...remainingUnlinkedRoleLinks(),
        ...wildlifeResearchRoleLinks(),
        ...vehicleReuseRoleLinks(),
        ...facilityCaretakerRoleLinks(),
        ...blastingDivingRoleLinks(),
        ...dramaturgyRoleLinks(),
        ...militaryOrdnanceRoleLinks(),
        ...consultingDevelopmentRoleLinks(),
        ...educationRoleLinks(),
        ...energyTechnologyRoleLinks(),
        ...treeCareWaterTreatmentRoleLinks(),
        ...modelRoleLinks(),
        ...financeSupervisionRoleLinks(),
        ...coffeeRoasterRoleLinks(),
        ...healthcareRoleLinks(),
        ...eventManagerRoleLinks(),
        ...insuranceActuaryRoleLinks(),
        ...legalServicesRoleLinks(),
        ...manufacturingRoleLinks(),
        ...stageAndSoundRoleLinks(),
        ...solderingAndSmithingRoleLinks(),
        ...transportRoleLinks(),
        ...naturalSciencesRoleLinks(),
        ...nonprofitRoleLinks(),
        ...pharmaceuticalRoleLinks(),
        ...astronautRoleLinks(),
        ...publicSectorRoleLinks(),
        ...publicOfficeRoleLinks(),
        ...retailRoleLinks(),
        ...timberTraderRoleLinks(),
        ...frameMakerRoleLinks(),
        ...demographyLiteratureRoleLinks(),
        ...socialWorkCriminologyRoleLinks(),
        ...technologyLeadershipRoleLinks(),
        ...professionalAthleteRoleLinks(),
        ...biogasTechnicianRoleLinks(),
        ...mountainGuideParkRoleLinks(),
      ].map((link) => [link.fromId, link.toId].sort().join('|')),
    );
    const overlap = links.filter((link) => stored.has([link.fromId, link.toId].sort().join('|')));
    expect(overlap).toEqual([]);
  });
});
