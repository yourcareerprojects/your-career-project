const fs = require('fs');
const { catalog } = JSON.parse(fs.readFileSync('scripts/_tmp-role-catalog.json', 'utf8'));

const active = catalog.filter((role) => !role.simulationExcluded);
const compact = active.map((role) => ({
  id: role.escoId,
  de: role.title?.de || '',
  en: role.title?.en || '',
  domain: role.domain,
  isco: role.iscoGroup || '',
  sen: role.seniority?.seniority_level,
})).sort((a, b) => a.domain.localeCompare(b.domain) || a.de.localeCompare(b.de, 'de'));

fs.writeFileSync('scripts/_tmp-active-roles.json', JSON.stringify(compact));

const interesting = compact.filter((role) => /meister|leiter|techniker|manager|direktor|chef|vorstand|aufsicht|principal|head/i.test(`${role.de} ${role.en}`));
console.log('active', compact.length, 'interesting', interesting.length);
const byDomain = {};
for (const role of interesting) {
  byDomain[role.domain] = byDomain[role.domain] || [];
  byDomain[role.domain].push(`${role.sen}|${role.de}|${role.id}`);
}
for (const domain of Object.keys(byDomain).sort()) {
  console.log(`\n## ${domain} (${byDomain[domain].length})`);
  console.log(byDomain[domain].join('\n'));
}
