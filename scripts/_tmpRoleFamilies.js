const fs = require('fs');
const { catalog } = JSON.parse(fs.readFileSync('scripts/_tmp-role-catalog.json', 'utf8'));

const active = catalog.filter((role) => !role.simulationExcluded);
const byIsco = new Map();
for (const role of active) {
  const isco = String(role.iscoGroup || '').slice(0, 4) || 'none';
  if (!byIsco.has(isco)) byIsco.set(isco, []);
  byIsco.get(isco).push(role);
}

const families = [...byIsco.entries()]
  .map(([isco, roles]) => {
    const levels = new Set(roles.map((role) => role.seniority?.seniority_level));
    return { isco, n: roles.length, levels: levels.size, roles };
  })
  .sort((a, b) => b.n - a.n);

const summary = {
  active: active.length,
  excluded: catalog.length - active.length,
  families: families.length,
  multi: families.filter((family) => family.n >= 2).length,
  multiLevel: families.filter((family) => family.levels >= 2).length,
  sizeBuckets: {
    '1': families.filter((family) => family.n === 1).length,
    '2-4': families.filter((family) => family.n >= 2 && family.n <= 4).length,
    '5-9': families.filter((family) => family.n >= 5 && family.n <= 9).length,
    '10+': families.filter((family) => family.n >= 10).length,
  },
};

const lines = families.slice(0, 80).map((family) => {
  const titles = family.roles
    .sort((a, b) => (a.seniority?.seniority_level || 0) - (b.seniority?.seniority_level || 0)
      || String(a.title?.de || a.title?.en).localeCompare(String(b.title?.de || b.title?.en)))
    .map((role) => `${role.seniority?.seniority_level ?? '?'}:${role.title?.de || role.title?.en}`)
    .join(' | ');
  return `${family.isco}\t${family.n}\t${titles}`;
});

fs.writeFileSync('scripts/_tmp-role-families.txt', `${JSON.stringify(summary, null, 2)}\n\n${lines.join('\n')}\n`);
console.log(JSON.stringify(summary, null, 2));
