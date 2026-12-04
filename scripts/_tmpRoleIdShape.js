const fs = require('fs');
const { catalog } = JSON.parse(fs.readFileSync('scripts/_tmp-role-catalog.json', 'utf8'));

function prefix(id) {
  const value = String(id || '');
  if (value.startsWith('http')) return 'esco';
  const dash = value.indexOf('-', value.indexOf('-') + 1);
  return dash > 0 ? value.slice(0, dash) : value.split('-').slice(0, 2).join('-');
}

const buckets = {};
for (const role of catalog) {
  const key = `${role.simulationExcluded ? 'excluded' : 'active'}|${prefix(role.escoId)}|sen${role.seniority?.seniority_level ?? 'x'}|isco${role.iscoGroup ? 'yes' : 'no'}`;
  buckets[key] = (buckets[key] || 0) + 1;
}
console.log(Object.entries(buckets).sort().map(([k, n]) => `${n}\t${k}`).join('\n'));

const samples = catalog.filter((role) => !role.iscoGroup).slice(0, 8);
console.log('\nNO ISCO SAMPLE');
for (const role of samples) {
  console.log(role.escoId, role.simulationExcluded, role.title?.de);
}

const excludedSample = catalog.filter((role) => role.simulationExcluded).slice(0, 6);
console.log('\nEXCLUDED SAMPLE');
for (const role of excludedSample) {
  console.log(role.escoId, role.seniority?.seniority_level, role.iscoGroup, role.title?.de);
}
