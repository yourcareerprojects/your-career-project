/**
 * Reviewed next steps for roles that had no following role.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * A higher catalog level on its own is not a promotion.
 * Instrumentenbauer*in has no further stored step.
 * The ESCO Möbeldesigner*in is the record without a path.
 */

const { canonicalizeUndirectedLink } = require('../../src/constants/entityLinks');
const { memoize } = require('./memoize');
const {
  timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks,
  earlierTimberWoodRoleLinks,
} = require('./timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks');
const { gemeindepaedagoginRoleLinks } = require('./gemeindepaedagoginRoleLinks');
const { wissenschaftlicherMitarbeiterRoleLinks } = require('./wissenschaftlicherMitarbeiterRoleLinks');

const AUDIO = 'http://data.europa.eu/esco/occupation/7642cbcc-9839-47fb-b2cf-d4bb831d6c93';
const TRAINING_LEAD = 'de-cleanup2026-ausbildungsleiter';
const MINING = 'http://data.europa.eu/esco/occupation/03b2f112-a891-461d-a8d4-effb9dcf2df6';
const BOOKKEEPING = 'http://data.europa.eu/esco/occupation/bfe142b9-a049-4d41-89c4-fd2f34ac56b6';
const OFFICE = 'http://data.europa.eu/esco/occupation/6e6839b6-099c-4802-906e-7f2c8203ee69';
const CNC = 'http://data.europa.eu/esco/occupation/5c082067-ea18-4ccb-8c43-e70b18ad8120';
const DIGITAL = 'http://data.europa.eu/esco/occupation/719f101d-1866-49d3-8d5c-2256f606a8b9';
const TELECOM = 'de-cleanup2026-elektroingenieur-nachrichtentechnik';
const SPECIAL_ED = 'http://data.europa.eu/esco/occupation/034cad59-e666-4770-a7ef-a337257f8072';
const AIRCRAFT = 'http://data.europa.eu/esco/occupation/036dc42f-bd4d-4533-a3cc-fcd313227ce3';
const HEALTH_ADVICE = 'http://data.europa.eu/esco/occupation/61053604-8091-4a8e-9c63-5151051722e3';
const MIDWIFE = 'http://data.europa.eu/esco/occupation/95cda6a9-a70a-4a93-9442-11d573cb4a02';
const HISTORIAN = 'http://data.europa.eu/esco/occupation/0cd729a6-ed11-4338-ac4b-d4b924390128';
const COMPUTER = 'http://data.europa.eu/esco/occupation/e3229e40-f571-4b26-baca-29edc8fe313e';
const HSE = 'http://data.europa.eu/esco/occupation/57e87533-e523-4ee5-bf21-94a39fcc279b';
const MATH = 'http://data.europa.eu/esco/occupation/72628f3a-fd49-499a-9741-870b0a1fcef2';
const FURNITURE = 'http://data.europa.eu/esco/occupation/bc4d1659-6860-488e-bc13-e87eb0e36f67';
const ASSEMBLY = 'http://data.europa.eu/esco/occupation/da00cd76-22fe-450d-aefc-f4e4a3864171';
const PATENT = 'http://data.europa.eu/esco/occupation/e047b8f5-9491-4da2-8816-7aa37ad2370d';
const PRACTICE = 'http://data.europa.eu/esco/occupation/8c8b5cba-14b2-4728-b22c-eb90f1786e00';
const SALON = 'http://data.europa.eu/esco/occupation/33e3a746-f209-4a1a-96df-301505531cb2';
const WELDING = 'http://data.europa.eu/esco/occupation/cdef4961-fcc2-4e00-bfe8-4480b33aa6f3';
const COACH = 'http://data.europa.eu/esco/occupation/29df0797-c66d-4e54-a5e1-45b18cecf052';
const PLC = 'de-cleanup2026-sps-programmierer';
const TEXTILE = 'de-cleanup2026-textil-bekleidungsingenieur';
const TRANSPORT = 'http://data.europa.eu/esco/occupation/93e4e70b-aae4-4fdc-8037-e48e7077564e';
const INDUSTRIAL = 'http://data.europa.eu/esco/occupation/53d2052f-edc0-4f44-8be1-164526412bfe';

const LINKS = [
  { fromId: AUDIO, toId: 'http://data.europa.eu/esco/occupation/2cbb23b0-0bf1-4871-9e6d-18f005987310', relationType: 'lateral', directed: false, strength: 2, reason: 'Studio and front-of-house sound are neighboring live-sound work. Toningenieur*in für Front of House sits on this record. Catalog level 3 is not a promotion.' },
  { fromId: AUDIO, toId: 'http://data.europa.eu/esco/occupation/50b41847-6dad-4a2e-9427-a0374c2963fd', relationType: 'lateral', directed: false, strength: 2, reason: 'Stage lighting is neighboring live-event technology. Bühnen- und Lichttechniker*in sits on this record. Same catalog level.' },
  { fromId: AUDIO, toId: 'http://data.europa.eu/esco/occupation/ce7d3362-5383-47d1-b66f-57b021c3d862', relationType: 'adjacent', directed: true, strength: 2, reason: 'Producing a recording is a change from mixing a live event. Catalog level 3 is not a promotion.' },
  { fromId: TRAINING_LEAD, toId: 'de-cleanup2026-learning-development-manager', relationType: 'lateral', directed: false, strength: 2, reason: 'Personnel development is neighboring training leadership. Manager*in Personalentwicklung sits on this record. Same catalog level.' },
  { fromId: TRAINING_LEAD, toId: 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb', relationType: 'adjacent', directed: true, strength: 2, reason: 'General human-resources leadership is a change from running vocational training. Same catalog level.' },
  { fromId: MINING, toId: 'de-cleanup2026-umweltmanager', relationType: 'adjacent', directed: true, strength: 2, reason: 'Environmental management of extraction is a change from planning the mine. Catalog level 4 is not a promotion. Bergbauleiter*in stays the lead step from mining technology.' },
  { fromId: MINING, toId: 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce', relationType: 'adjacent', directed: true, strength: 2, reason: 'Corporate sustainability is a change from mine engineering. Catalog level 4 is not a promotion.' },
  { fromId: BOOKKEEPING, toId: 'http://data.europa.eu/esco/occupation/c3aae59e-1441-4b3e-bdd1-6da50dc7cf42', relationType: 'lateral', directed: false, strength: 2, reason: 'Full accounting is the same bookkeeping work. Junior Buchhalter*in sits on the assistant. Same catalog level. Finanzmanager*in also carries Buchhalter*in and is not a second target.' },
  { fromId: BOOKKEEPING, toId: 'http://data.europa.eu/esco/occupation/59c22779-4d89-4bc9-ba8b-d64bea236723', relationType: 'adjacent', directed: true, strength: 2, reason: 'Tax advice is a different profession. Catalog level 3 is not a promotion.' },
  { fromId: OFFICE, toId: 'http://data.europa.eu/esco/occupation/d3e32e5e-7f24-48e3-b939-e4f800eb62fb', relationType: 'lateral', directed: false, strength: 2, reason: 'Human-resources leadership is neighboring office leadership. Same catalog level.' },
  { fromId: OFFICE, toId: 'http://data.europa.eu/esco/occupation/6c3fd65e-2d24-47d8-bc22-9e93512bdcc2', relationType: 'adjacent', directed: true, strength: 2, reason: 'Running the organization is a change from running the office. Catalog level 5 is not a promotion.' },
  { fromId: CNC, toId: 'de-cleanup2026-industriemeister', relationType: 'advancement', directed: true, strength: 2, reason: 'The master-craft post of industrial machining. Industriemeister*in Metall sits on this record. Experience is expected.' },
  { fromId: CNC, toId: 'de-cleanup2026-produktionsplaner', relationType: 'adjacent', directed: true, strength: 2, reason: 'Planning the shop is a change from running the machine. Fertigungsplaner*in sits on this planner. Catalog level 2 is not a promotion.' },
  { fromId: DIGITAL, toId: 'http://data.europa.eu/esco/occupation/7b1b5da8-573a-49bb-a38e-68725a949f4f', relationType: 'lateral', directed: false, strength: 2, reason: 'Leading the information function is neighboring digital leadership. Same catalog level.' },
  { fromId: DIGITAL, toId: 'de-cleanup2026-supply-chain-digitalisierungsmanager', relationType: 'adjacent', directed: true, strength: 2, reason: 'Digitizing logistics is a different management occupation. Same catalog level.' },
  { fromId: TELECOM, toId: 'de-cleanup2026-netzwerkingenieur', relationType: 'lateral', directed: false, strength: 2, reason: 'Network engineering is neighboring communications engineering. Same catalog level.' },
  { fromId: TELECOM, toId: 'de-cleanup2026-mobilfunktechniker', relationType: 'lateral', directed: false, strength: 2, reason: 'Radio sites are neighboring communications work. Catalog level 2 is not a promotion.' },
  { fromId: SPECIAL_ED, toId: 'http://data.europa.eu/esco/occupation/13e30c08-8834-4e4f-b6f9-89fffed4e310', relationType: 'advancement', directed: true, strength: 2, reason: 'The leadership post in this school work. Schulleiter*in für Sonderpädagogik sits on this record. The general Schulleiter*in is a different record and is not a second target.' },
  { fromId: SPECIAL_ED, toId: 'de-cleanup2026-foerderschullehrer', relationType: 'lateral', directed: false, strength: 2, reason: 'Teaching at a special school is the same school work. Catalog level 2 is not a promotion.' },
  { fromId: SPECIAL_ED, toId: 'de-cleanup2026-heilpaedagoge', relationType: 'adjacent', directed: true, strength: 2, reason: 'Therapeutic education is a different occupation. Catalog level 3 is not a promotion.' },
  { fromId: AIRCRAFT, toId: 'http://data.europa.eu/esco/occupation/1c9937fe-5eaa-4f7e-ba31-77e6e7db022c', relationType: 'lateral', directed: false, strength: 2, reason: 'Aerospace technical work is neighboring engine assembly. Same catalog level.' },
  { fromId: AIRCRAFT, toId: 'de-cleanup2026-flugzeugwartungsingenieur', relationType: 'adjacent', directed: true, strength: 2, reason: 'Aircraft maintenance engineering is a different occupation. Catalog level 3 is not a promotion.' },
  { fromId: HEALTH_ADVICE, toId: 'http://data.europa.eu/esco/occupation/8a53f8d3-d995-4c7b-a70d-d79f76bdcb3f', relationType: 'lateral', directed: false, strength: 2, reason: 'Nutrition therapy is neighboring health counselling. Same catalog level. Personal Trainer*in already carries Ernährungsberater*in and is not a second target.' },
  { fromId: MIDWIFE, toId: 'http://data.europa.eu/esco/occupation/18e14e61-495b-44cc-a7c6-df4c625934ba', relationType: 'adjacent', directed: true, strength: 2, reason: 'General nursing is a change from midwifery. Catalog level 3 is not a promotion. Leitung der Hebammenservices and neonatale Pflege sit on the midwife record.' },
  { fromId: HISTORIAN, toId: 'http://data.europa.eu/esco/occupation/e3b08984-19fe-4d51-a1b0-990676fc7234', relationType: 'lateral', directed: false, strength: 2, reason: 'Keeping historical records is neighboring historical work. Same catalog level.' },
  { fromId: HISTORIAN, toId: 'http://data.europa.eu/esco/occupation/691d30cc-6b2c-4025-89b4-3e719fe664c7', relationType: 'adjacent', directed: true, strength: 2, reason: 'Curating an exhibition is a change from historical research. Catalog level 3 is not a promotion.' },
  { fromId: HISTORIAN, toId: 'de-cleanup2026-museumspaedagoge', relationType: 'adjacent', directed: true, strength: 2, reason: 'Teaching in a museum is a change from historical research. Catalog level 3 is not a promotion.' },
  { fromId: COMPUTER, toId: 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30', relationType: 'lateral', directed: false, strength: 2, reason: 'Applied data work is neighboring computer science. Same catalog level.' },
  { fromId: COMPUTER, toId: 'http://data.europa.eu/esco/occupation/f2b15a0e-e65a-438a-affb-29b9d50b77d1', relationType: 'adjacent', directed: true, strength: 2, reason: 'Building software is a change from computer-science research. Programmierer*in sits on this developer. Frontend-Entwickler*in and Backend-Entwickler*in are separate records and are not second targets. Same catalog level.' },
  { fromId: COMPUTER, toId: 'http://data.europa.eu/esco/occupation/d0aa0792-4345-474b-9365-686cf4869d2e', relationType: 'adjacent', directed: true, strength: 2, reason: 'Designing software systems is a change from computer-science research. Same catalog level.' },
  { fromId: COMPUTER, toId: 'http://data.europa.eu/esco/occupation/b1c80369-067e-4041-84c8-dbe65640a5d8', relationType: 'adjacent', directed: true, strength: 2, reason: 'IT consulting is a change from computer-science research. ICT-Berater*in sits on this consultant. Catalog level 4 is not a promotion.' },
  { fromId: COMPUTER, toId: DIGITAL, relationType: 'adjacent', directed: true, strength: 2, reason: 'Responsibility for digitalization is a change from computer-science research. No Digitalisierungsverantwortliche*r is stored. Beauftragte*r für digitale Transformation sits on this manager. Catalog level 5 is not a promotion.' },
  { fromId: COMPUTER, toId: 'de-cleanup2026-forschungsgruppenleitung', relationType: 'advancement', directed: true, strength: 2, reason: 'Research-group leadership is a later post of this research.' },
  { fromId: HSE, toId: 'de-cleanup2026-umweltmanager', relationType: 'lateral', directed: false, strength: 2, reason: 'Environmental management is neighboring health, safety, and environment work. Same catalog level.' },
  { fromId: HSE, toId: 'http://data.europa.eu/esco/occupation/2cf2b905-3308-4b5d-8e8d-633fc7a3f3ce', relationType: 'adjacent', directed: true, strength: 2, reason: 'Corporate sustainability is a different management occupation. Same catalog level.' },
  { fromId: MATH, toId: 'de-cleanup2026-versicherungsmathematiker', relationType: 'adjacent', directed: true, strength: 2, reason: 'Actuarial work is a different profession. Aktuar*in sits on this record. The separate Aktuar*in record is not a second target. Same catalog level.' },
  { fromId: MATH, toId: 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30', relationType: 'adjacent', directed: true, strength: 2, reason: 'Applied data work is a change from mathematical research. Same catalog level.' },
  { fromId: MATH, toId: 'de-cleanup2026-forschungsgruppenleitung', relationType: 'advancement', directed: true, strength: 2, reason: 'Research-group leadership is a later post of this research.' },
  { fromId: FURNITURE, toId: 'http://data.europa.eu/esco/occupation/73e776fb-4d99-4031-bad4-7716f121155d', relationType: 'lateral', directed: false, strength: 2, reason: 'Interior architecture is neighboring furniture design. Same catalog level. The other Möbeldesigner*in record already has its own path.' },
  { fromId: FURNITURE, toId: 'de-cleanup2026-produktdesigner', relationType: 'lateral', directed: false, strength: 2, reason: 'Product design is neighboring furniture design. Same catalog level.' },
  { fromId: FURNITURE, toId: 'http://data.europa.eu/esco/occupation/ab7bccb2-6f81-4a3d-a0c0-fca5d47d2775', relationType: 'lateral', directed: false, strength: 2, reason: 'Industrial design is neighboring furniture design. Same catalog level.' },
  { fromId: ASSEMBLY, toId: 'de-cleanup2026-industriemeister', relationType: 'advancement', directed: true, strength: 2, reason: 'The master-craft post of industrial assembly. Industriemeister*in Metall sits on this record. Experience is expected.' },
  { fromId: ASSEMBLY, toId: 'de-cleanup2026-produktionsplaner', relationType: 'adjacent', directed: true, strength: 2, reason: 'Planning production is a change from assembling the parts. Fertigungsplaner*in sits on this planner. Same catalog level.' },
  { fromId: PATENT, toId: 'http://data.europa.eu/esco/occupation/fdfce14e-992d-4ff4-9f9d-7a353c75654e', relationType: 'adjacent', directed: true, strength: 2, reason: 'Corporate counsel is a change from patent practice. Markenrechtler*in sits on this lawyer. Catalog level 4 is not a promotion.' },
  { fromId: PRACTICE, toId: 'de-cleanup2026-betrieblicher-gesundheitsmanager', relationType: 'adjacent', directed: true, strength: 2, reason: 'Workplace health management is a change from running a medical practice. Same catalog level.' },
  { fromId: PRACTICE, toId: 'http://data.europa.eu/esco/occupation/eea2b5c6-48d1-4612-957e-585783b3c7bb', relationType: 'adjacent', directed: true, strength: 2, reason: 'Running a care facility is a change from running a practice. Catalog level 5 is not a promotion.' },
  { fromId: SALON, toId: 'http://data.europa.eu/esco/occupation/080fc550-b7ca-4576-aaf5-06fffbede994', relationType: 'lateral', directed: false, strength: 2, reason: 'Running a spa is neighboring salon leadership. Wellness-Manager*in and Spa-Direktor*in sit on this record. Programmmanager*in also carries Spa-Manager*in and is not a second target. Same catalog level.' },
  { fromId: WELDING, toId: 'http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273', relationType: 'adjacent', directed: true, strength: 2, reason: 'Quality engineering is a change from supervising the weld. Catalog level 3 is not a promotion.' },
  { fromId: WELDING, toId: 'de-cleanup2026-produktionsleiter', relationType: 'adjacent', directed: true, strength: 2, reason: 'Running production is a change from coordinating welding. Catalog level 5 is not a promotion.' },
  { fromId: COACH, toId: 'http://data.europa.eu/esco/occupation/c784c2db-e636-429f-8492-3191790a58d7', relationType: 'lateral', directed: false, strength: 2, reason: 'Fitness coaching is neighboring sports coaching. Same catalog level.' },
  { fromId: COACH, toId: 'http://data.europa.eu/esco/occupation/394bdd9b-3ee8-43a9-b943-442ce146bb21', relationType: 'lateral', directed: false, strength: 2, reason: 'Therapeutic sport is neighboring coaching. Same catalog level.' },
  { fromId: COACH, toId: 'http://data.europa.eu/esco/occupation/7b629a14-09d0-417e-8181-7683923b4e5e', relationType: 'adjacent', directed: true, strength: 2, reason: 'Organizing a sports program is a change from coaching. Catalog level 4 is not a promotion.' },
  { fromId: PLC, toId: 'de-cleanup2026-automatisierungstechniker', relationType: 'lateral', directed: false, strength: 2, reason: 'Plant automation is neighboring control programming. Catalog level 2 is not a promotion. Automatisierungsingenieur*in also carries SPS-Programmierer*in and is not a second target.' },
  { fromId: PLC, toId: 'de-cleanup2026-robotiktechniker', relationType: 'lateral', directed: false, strength: 2, reason: 'Industrial robots are neighboring automation work. Catalog level 2 is not a promotion.' },
  { fromId: TEXTILE, toId: 'http://data.europa.eu/esco/occupation/0f7c84c5-1c0d-4fc1-8949-07dbe8bd34ef', relationType: 'lateral', directed: false, strength: 2, reason: 'Apparel design is neighboring textile engineering. Bekleidungsproduktdesigner*in sits on this designer. Same catalog level.' },
  { fromId: TEXTILE, toId: 'http://data.europa.eu/esco/occupation/18232485-5f8b-4c53-80f2-3d9f8f9d0e20', relationType: 'lateral', directed: false, strength: 2, reason: 'Pattern development is neighboring apparel engineering. Same catalog level.' },
  { fromId: TEXTILE, toId: 'de-cleanup2026-fashion-product-manager', relationType: 'adjacent', directed: true, strength: 2, reason: 'Leading a fashion product is a change from engineering the textile. Produktmanager*in Mode sits on this record. Catalog level 5 is not a promotion.' },
  { fromId: TRANSPORT, toId: 'de-cleanup2026-stadtplaner', relationType: 'lateral', directed: false, strength: 2, reason: 'Urban planning is neighboring transport planning. Same catalog level. The separate Verkehrsplaner*in record is not a second target.' },
  { fromId: TRANSPORT, toId: 'de-cleanup2026-oepnv-planer', relationType: 'lateral', directed: false, strength: 2, reason: 'Public-transport planning is neighboring transport planning. Nahverkehrsplaner*in sits on this record. Same catalog level.' },
  { fromId: TRANSPORT, toId: 'de-cleanup2026-logistikplaner', relationType: 'adjacent', directed: true, strength: 2, reason: 'Freight planning is a different planning occupation. Same catalog level.' },
  { fromId: INDUSTRIAL, toId: 'http://data.europa.eu/esco/occupation/c9862fdd-53b7-4da9-b742-4302d704836c', relationType: 'lateral', directed: false, strength: 2, reason: 'Lean production is neighboring industrial engineering. Catalog level 4 is not a promotion. Industrie 4.0 Spezialist*in already sits on Wirtschaftsingenieur*in and is not a second target.' },
  { fromId: INDUSTRIAL, toId: 'http://data.europa.eu/esco/occupation/30c0943c-caa1-411d-b273-26f475971273', relationType: 'lateral', directed: false, strength: 2, reason: 'Quality engineering is neighboring production-system work. Same catalog level.' },
  { fromId: INDUSTRIAL, toId: 'de-cleanup2026-produktionsleiter', relationType: 'adjacent', directed: true, strength: 2, reason: 'Running production is a change from engineering the production system. Catalog level 5 is not a promotion.' },
];

function storedRoleLinks() {
  return [
    ...earlierTimberWoodRoleLinks(),
    ...timberWoodPaintGraderHomologationFarrierHydrologyIllustratorCommissioningRoleLinks(),
    ...gemeindepaedagoginRoleLinks(),
    ...wissenschaftlicherMitarbeiterRoleLinks(),
  ];
}

const followerRoleLinks = memoize(function followerRoleLinks() {
  const seen = new Set();
  const stored = new Set(
    storedRoleLinks().map((link) => [link.fromId, link.toId].sort().join('|')),
  );
  return LINKS.map((link) => {
    if (!['advancement', 'lateral', 'adjacent'].includes(link.relationType)) {
      throw new Error(`${link.fromId}|${link.toId}: relationType must be advancement, lateral, or adjacent`);
    }
    if (link.relationType === 'lateral' && link.directed !== false) {
      throw new Error(`${link.fromId}|${link.toId}: a sideways link is undirected`);
    }
    if (link.relationType !== 'lateral' && link.directed !== true) {
      throw new Error(`${link.fromId}|${link.toId}: this link is directed`);
    }
    if (link.strength !== 2) {
      throw new Error(`${link.fromId}|${link.toId}: strength must be 2`);
    }
    if (typeof link.reason !== 'string' || link.reason.trim() === '' || link.reason.length > 500) {
      throw new Error(`${link.fromId}|${link.toId}: reason must be 1 to 500 characters`);
    }
    const storedLink = canonicalizeUndirectedLink({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
      directed: link.directed,
      source: 'manual',
      strength: link.strength,
      reason: link.reason,
    });
    if (storedLink.fromId === storedLink.toId) {
      throw new Error(`A role link cannot connect ${storedLink.fromId} to itself`);
    }
    const pairKey = [storedLink.fromId, storedLink.toId].sort().join('|');
    if (stored.has(pairKey)) {
      throw new Error(`Follower link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate follower link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedFollowerRoleLinksFilter() {
  return {
    $or: followerRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  followerRoleLinks,
  generatedFollowerRoleLinksFilter,
};
