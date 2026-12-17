#!/usr/bin/env node
/**
 * Backup catalog collections to extended JSON (one JSONL file per collection).
 *
 * The installed mongodump.exe is unsigned, and Windows Smart App Control
 * refuses to start it. This uses the MongoDB driver already in the project.
 *
 * PowerShell:
 *   $env:MONGODB_URI = 'mongodb+srv://USER:PASSWORD@HOST/career-path-explorer'
 *   node scripts/backupCatalogCollections.js
 *   node scripts/backupCatalogCollections.js users
 */
const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const { EJSON } = require('bson');

const DEFAULT_COLLECTIONS = ['careerpaths', 'studyprograms', 'apprenticeships', 'schoolforms'];
const COLLECTIONS = process.argv.slice(2).length > 0
  ? process.argv.slice(2)
  : DEFAULT_COLLECTIONS;

function writeLine(stream, line) {
  if (stream.write(line)) return Promise.resolve();
  return new Promise((resolve) => stream.once('drain', resolve));
}

async function main() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error('Set MONGODB_URI to the production connection string, then re-run.');
    process.exit(1);
  }

  const outDir = process.env.BACKUP_OUT
    || path.join(process.env.USERPROFILE || process.cwd(), 'Documents', 'career-catalog-backup-prod');
  fs.mkdirSync(outDir, { recursive: true });

  await mongoose.connect(uri, {
    autoIndex: false,
    serverSelectionTimeoutMS: 20000,
    family: 4
  });

  const db = mongoose.connection.db;
  console.log(`Connected to database "${db.databaseName}"`);
  console.log(`Writing backup to ${outDir}`);

  const manifestPath = path.join(outDir, 'manifest.json');
  let manifest = {
    database: db.databaseName,
    createdAt: new Date().toISOString(),
    collections: {}
  };
  if (fs.existsSync(manifestPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      if (existing && existing.collections) {
        manifest = {
          database: db.databaseName,
          createdAt: existing.createdAt || manifest.createdAt,
          collections: existing.collections
        };
      }
    } catch (_) {
      // keep a fresh manifest if the old file is unreadable
    }
  }

  for (const name of COLLECTIONS) {
    const filePath = path.join(outDir, `${name}.jsonl`);
    const stream = fs.createWriteStream(filePath);
    let count = 0;
    const cursor = db.collection(name).find({});
    for await (const doc of cursor) {
      await writeLine(stream, `${EJSON.stringify(doc, { relaxed: false })}\n`);
      count += 1;
    }
    await new Promise((resolve, reject) => {
      stream.end((err) => (err ? reject(err) : resolve()));
    });
    manifest.collections[name] = count;
    console.log(`${name}: ${count} documents`);
  }

  manifest.updatedAt = new Date().toISOString();
  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  await mongoose.disconnect();
  console.log('Backup finished.');
}

main().catch(async (error) => {
  console.error(error && error.message ? error.message : error);
  try {
    await mongoose.disconnect();
  } catch (_) {
    // already closed
  }
  process.exit(1);
});
