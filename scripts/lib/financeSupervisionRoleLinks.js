/**
 * Reviewed links for finance and supervision.
 * Weiterentwicklung is a directed advancement in the same kind of work.
 * Seitwärts is an undirected lateral move.
 * Umorientierung is a directed adjacent move into another occupation.
 * Strength 2 is a usual step, not the only path.
 * Undirected endpoints are stored in canonical order.
 * Versicherungsmathematiker is the same occupation as Aktuar and is not linked separately.
 * The business-valuer record titled Wirtschaftsprüfer is not the auditor.
 */

const { canonicalizeUndirectedLink } = require('../../src/constants/entityLinks');
const { memoize } = require('./memoize');
const { roleRoleLinks } = require('./roleRoleLinks');
const { neighboringSpecializationLinks } = require('./neighboringSpecializationLinks');
const { managementRoleLinks } = require('./managementRoleLinks');
const { unlinkedRoleLinks } = require('./unlinkedRoleLinks');
const { threeKindRoleLinks } = require('./threeKindRoleLinks');
const { remainingUnlinkedRoleLinks } = require('./remainingUnlinkedRoleLinks');
const { wildlifeResearchRoleLinks } = require('./wildlifeResearchRoleLinks');
const { vehicleReuseRoleLinks } = require('./vehicleReuseRoleLinks');
const { facilityCaretakerRoleLinks } = require('./facilityCaretakerRoleLinks');
const { blastingDivingRoleLinks } = require('./blastingDivingRoleLinks');
const { dramaturgyRoleLinks } = require('./dramaturgyRoleLinks');
const { militaryOrdnanceRoleLinks } = require('./militaryOrdnanceRoleLinks');
const { consultingDevelopmentRoleLinks } = require('./consultingDevelopmentRoleLinks');
const { educationRoleLinks } = require('./educationRoleLinks');
const { energyTechnologyRoleLinks } = require('./energyTechnologyRoleLinks');
const { treeCareWaterTreatmentRoleLinks } = require('./treeCareWaterTreatmentRoleLinks');
const { modelRoleLinks } = require('./modelRoleLinks');

const LINKS = [
  {
    fromId: 'http://data.europa.eu/esco/occupation/068c2787-58ff-468e-bbb6-c4e5dd6ee482',
    toId: 'http://data.europa.eu/esco/occupation/b09acdda-6680-49d1-a411-129610ee3bc0',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: "The later post moves from calculating individual risks to responsibility for an institution's risk management. Leiter Risikomanagement is stored as Unternehmensrisikomanager. The catalog ranks that role higher. Finanzrisikomanager is already its sideways neighbor and is not a second target.",
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4ed22a87-8478-4731-be11-5942eacb2e16',
    toId: 'http://data.europa.eu/esco/occupation/de99886e-59e3-432d-ba53-9652dbe378d6',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'The later post takes responsibility for funding programs and their teams. Leitung Fördermittel and Leitung Programmförderung are alternate titles of Förderprogrammmanager. Fördermittelmanager administers applications and already advances to that program lead. The catalog ranks the program manager higher.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d2d451cc-e839-4192-be54-d7724814aa03',
    toId: 'de-cleanup2026-firmenkundenberater',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'The later post looks after larger corporate clients and a broader financing book. Firmenkundenbetreuer is an alternate title of Firmenkundenberater. A separate head of financing is not stored. The catalog ranks the relationship manager higher.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/50a66df6-c141-4b4a-937a-d3bc55737ae3',
    toId: 'http://data.europa.eu/esco/occupation/2339733d-5a37-4031-b587-db28848e4958',
    relationType: 'advancement',
    directed: true,
    strength: 2,
    reason: 'The later post moves from collecting overdue debts to negotiating and restructuring loans that are already in difficulty. The catalog ranks the workout specialist higher.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/068c2787-58ff-468e-bbb6-c4e5dd6ee482',
    toId: 'http://data.europa.eu/esco/occupation/258e46f9-0075-4a2e-adae-1ff0477e0f30',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Statistics and modelling are neighboring work. One applies them to insurance and pensions, the other to a wider range of data. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/068c2787-58ff-468e-bbb6-c4e5dd6ee482',
    toId: 'http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Assessing risk is neighboring work. One works on insurance and pensions, the other on credit applications at banks and companies. Kreditrisikoanalyst is an alternate title of Kreditanalyst. A general risk-analyst title is not stored. The catalog ranks the credit analyst lower. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-bankenaufsichtsspezialist',
    toId: 'de-cleanup2026-compliance-manager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Checking rules is neighboring work. One does it at the banking supervisor, the other inside a company. Leiter Compliance is an alternate title of Compliance Manager, so the suggested lead is this same role. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'de-cleanup2026-bankenaufsichtsspezialist',
    toId: 'http://data.europa.eu/esco/occupation/1ad59946-d13e-441e-9b36-56e1df055e21',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Examining financial institutions is neighboring work. One does it for the supervisor, the other as an auditor. Wirtschaftsprüfer is an alternate title of Finanzprüfer. The separate record titled Wirtschaftsprüfer values businesses and is not used. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4ed22a87-8478-4731-be11-5942eacb2e16',
    toId: 'http://data.europa.eu/esco/occupation/d2d451cc-e839-4192-be54-d7724814aa03',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Advice on sources of money is neighboring work. One works with public grants, the other with private financing. Both are catalog level 3. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d2d451cc-e839-4192-be54-d7724814aa03',
    toId: 'de-ausbildung-bankkaufmann',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Bank work is neighboring. One advises on financing, the other covers the wider banking apprenticeship. The excluded bank teller is the same occupation and is not used. The catalog ranks Bankkaufmann as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d2d451cc-e839-4192-be54-d7724814aa03',
    toId: 'de-ausbildung-immobilienkaufmann-frau',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Advice that involves financing is neighboring work. One covers corporate financing, the other the real-estate apprenticeship. The catalog ranks Immobilienkaufmann as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/04f39bfa-bc03-4480-98bc-b18ce4fe4b4b',
    toId: 'http://data.europa.eu/esco/occupation/44e0c015-309d-4f67-98a3-1e036966ed7f',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Work with company figures is neighboring. The finance manager leads accounting and financial reporting. The financial controller plans and steers results. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/04f39bfa-bc03-4480-98bc-b18ce4fe4b4b',
    toId: 'de-cleanup2026-treasury-manager',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Company finance is neighboring work. One leads accounting and reporting, the other looks after liquidity and financial markets. Both are catalog level 5. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/50a66df6-c141-4b4a-937a-d3bc55737ae3',
    toId: 'de-ausbildung-rechtsanwaltsfachangestellter',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Work with claims is neighboring. One collects debts, the other supports court and dunning work in a law firm. The excluded legal-assistant record is the same occupation and is not used. The catalog ranks Rechtsanwaltsfachangestellte as an apprenticeship. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d9723f33-7faf-4f8a-8a98-6b02d1e10f2b',
    toId: 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Insolvency administration and general legal practice share the same professional basis. In Germany the office is usually held by a lawyer. The catalog ranks the lawyer lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d9723f33-7faf-4f8a-8a98-6b02d1e10f2b',
    toId: 'http://data.europa.eu/esco/occupation/1ad59946-d13e-441e-9b36-56e1df055e21',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Examining company figures is neighboring work. One administers an insolvency, the other audits the accounts. Wirtschaftsprüfer is an alternate title of Finanzprüfer. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4c715719-3c3f-4058-ba00-9b2ef34848e8',
    toId: 'http://data.europa.eu/esco/occupation/076d23f3-a689-4f1a-8b55-ae870c9aaa85',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Work with company figures is neighboring. One explains them to investors, the other values the company. Both are catalog level 4. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4c715719-3c3f-4058-ba00-9b2ef34848e8',
    toId: 'http://data.europa.eu/esco/occupation/cd7b838c-51f6-41ec-9067-bb974c0f991b',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Communication work is neighboring. One speaks to investors, the other to a wider audience. Manager für Unternehmenskommunikation is an alternate title of Kommunikationsmanager. The catalog ranks that role higher. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/6724e558-2d75-4116-a473-91a4c14d4c69',
    toId: 'http://data.europa.eu/esco/occupation/068c2787-58ff-468e-bbb6-c4e5dd6ee482',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Pension work is neighboring. One administers the scheme, the other values the obligations. Versicherungsmathematiker is the same occupation as Aktuar and is not linked separately. The catalog ranks the actuary lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/6724e558-2d75-4116-a473-91a4c14d4c69',
    toId: 'http://data.europa.eu/esco/occupation/e20eee17-4876-4f21-a0cb-5d7f40c63cd8',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Looking after capital is neighboring work. One does it for pension benefits, the other for investment return. The catalog ranks the asset manager lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2339733d-5a37-4031-b587-db28848e4958',
    toId: 'http://data.europa.eu/esco/occupation/075e4d25-74b3-46fb-9b6e-6b53cdb196e7',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: 'Assessing default risk is neighboring work. One handles loans already in difficulty, the other assesses applications before a loan is made. Kreditrisikoanalyst is an alternate title of Kreditanalyst. The catalog ranks the credit analyst lower. Neither is a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7284ccbf-e2fd-4e2f-8bbf-bc54eab610d5',
    toId: 'http://data.europa.eu/esco/occupation/e20eee17-4876-4f21-a0cb-5d7f40c63cd8',
    relationType: 'lateral',
    directed: false,
    strength: 2,
    reason: "Looking after other people's assets is neighboring work. One administers a trust, the other invests the assets. The catalog ranks the asset manager higher. Neither is a promotion.",
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/068c2787-58ff-468e-bbb6-c4e5dd6ee482',
    toId: 'http://data.europa.eu/esco/occupation/6a29d804-f775-446c-bec7-35fc4e28ac97',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from calculating risks into advising clients on projects. An insurance-only consultancy title is not stored. The catalog ranks the business consultant higher. It is not a promotion.',
  },
  {
    fromId: 'de-cleanup2026-bankenaufsichtsspezialist',
    toId: 'http://data.europa.eu/esco/occupation/974d4eab-fbee-4c52-b16e-73bdd8c25b53',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction into legal practice. That step needs a law degree. A financial-law title is not stored separately. Unternehmensjurist is the later post of Rechtsanwalt and is not a second target. The catalog ranks the lawyer lower. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4ed22a87-8478-4731-be11-5942eacb2e16',
    toId: 'de-ausbildung-verwaltungsfachangestellter',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from advising applicants to processing applications inside an authority. The catalog ranks Verwaltungsfachangestellte as an apprenticeship. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/d2d451cc-e839-4192-be54-d7724814aa03',
    toId: 'de-ausbildung-kaufmann-frau-versicherungen-finanzanlagen',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from financing advice into insurance and investment advice. Versicherungskaufmann is an alternate title of Kaufmann für Versicherungen und Finanzanlagen. The excluded insurance clerk is not used. The catalog ranks this role as an apprenticeship. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/04f39bfa-bc03-4480-98bc-b18ce4fe4b4b',
    toId: 'http://data.europa.eu/esco/occupation/4f49df98-98b8-4a9e-98ad-9c5557817eba',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from accounting and reporting into company strategy. Both are catalog level 5. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/50a66df6-c141-4b4a-937a-d3bc55737ae3',
    toId: 'de-cleanup2026-schuldnerberater',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from collecting debts into helping people who cannot pay. The catalog ranks the debt counselor higher. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/4c715719-3c3f-4058-ba00-9b2ef34848e8',
    toId: 'http://data.europa.eu/esco/occupation/04f39bfa-bc03-4480-98bc-b18ce4fe4b4b',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: "A change of direction from explaining the figures to investors into leading the company's accounting and reporting. CFO and Leitung Finanzen are alternate titles of Finanzmanager. The catalog ranks that role higher. It is not a promotion.",
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/6724e558-2d75-4116-a473-91a4c14d4c69',
    toId: 'de-ausbildung-kaufmann-frau-versicherungen-finanzanlagen',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'A change of direction from running a pension scheme into advising clients on insurance and investments. Versicherungskaufmann is an alternate title of this apprenticeship. The catalog ranks it as an apprenticeship. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/2339733d-5a37-4031-b587-db28848e4958',
    toId: 'http://data.europa.eu/esco/occupation/d9723f33-7faf-4f8a-8a98-6b02d1e10f2b',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: "A change of direction from the creditor's workout desk into administering the insolvency. That step usually needs a law qualification. The catalog ranks the insolvency administrator higher. It is not a promotion.",
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7284ccbf-e2fd-4e2f-8bbf-bc54eab610d5',
    toId: 'http://data.europa.eu/esco/occupation/59c22779-4d89-4bc9-ba8b-d64bea236723',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The suggestion called this a sideways move. Becoming a tax advisor needs its own professional qualification, so it is a change of occupation. Both are catalog level 3. It is not a promotion.',
  },
  {
    fromId: 'http://data.europa.eu/esco/occupation/7284ccbf-e2fd-4e2f-8bbf-bc54eab610d5',
    toId: 'http://data.europa.eu/esco/occupation/1ad59946-d13e-441e-9b36-56e1df055e21',
    relationType: 'adjacent',
    directed: true,
    strength: 2,
    reason: 'The suggestion called this a promotion because of further training. Auditing and certifying figures is a different occupation and needs that further qualification. Wirtschaftsprüfer is an alternate title of Finanzprüfer. The catalog ranks the auditor higher. It is not a promotion.',
  },
];

const financeSupervisionRoleLinks = memoize(function financeSupervisionRoleLinks() {
  const seen = new Set();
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
    ].map((link) => [link.fromId, link.toId].sort().join('|')),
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
      throw new Error(`Finance and supervision link overlaps a stored role link: ${pairKey}`);
    }
    const key = `${storedLink.fromId}|${storedLink.toId}|${storedLink.relationType}`;
    if (seen.has(key)) throw new Error(`Duplicate finance and supervision link: ${key}`);
    seen.add(key);
    return storedLink;
  });
});

function generatedFinanceSupervisionRoleFilter() {
  return {
    $or: financeSupervisionRoleLinks().map((link) => ({
      fromType: 'role',
      fromId: link.fromId,
      toType: 'role',
      toId: link.toId,
      relationType: link.relationType,
    })),
  };
}

module.exports = {
  financeSupervisionRoleLinks,
  generatedFinanceSupervisionRoleFilter,
};
