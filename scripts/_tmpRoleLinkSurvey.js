require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');

async function main() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career-path-explorer';
  await mongoose.connect(uri);
  const db = mongoose.connection.db;
  const roles = db.collection('careerpaths');
  const links = db.collection('links');

  const roleCount = await roles.countDocuments();
  const linkCount = await links.countDocuments();
  const roleRole = await links.countDocuments({ fromType: 'role', toType: 'role' });
  const byRel = await links.aggregate([
    { $match: { fromType: 'role', toType: 'role' } },
    { $group: { _id: '$relationType', n: { $sum: 1 } } },
  ]).toArray();
  const byType = await links.aggregate([
    { $group: { _id: { from: '$fromType', to: '$toType', rel: '$relationType' }, n: { $sum: 1 } } },
    { $sort: { n: -1 } },
  ]).toArray();
  const seniority = await roles.aggregate([
    { $group: { _id: '$seniority.seniority_level', n: { $sum: 1 } } },
    { $sort: { _id: 1 } },
  ]).toArray();
  const domains = await roles.aggregate([
    { $group: { _id: '$domain', n: { $sum: 1 } } },
    { $sort: { n: -1 } },
  ]).toArray();
  const withProgression = await roles.countDocuments({
    'careerKnowledgeEnrichment.de.careerProgression.0': { $exists: true },
  });

  const catalog = await roles.find({}, {
    projection: {
      _id: 0,
      escoId: 1,
      iscoGroup: 1,
      domain: 1,
      'title.en': 1,
      'title.de': 1,
      'seniority.seniority_level': 1,
      'seniority.seniority_label': 1,
      simulationExcluded: 1,
    },
  }).toArray();

  const summary = {
    roleCount,
    linkCount,
    roleRole,
    byRel,
    byType,
    seniority,
    domains,
    withProgression,
  };
  fs.writeFileSync('scripts/_tmp-role-catalog.json', JSON.stringify({ summary, catalog }));
  console.log(JSON.stringify(summary, null, 2));
  await mongoose.disconnect();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
