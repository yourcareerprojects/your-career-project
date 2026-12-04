const express = require('express');
const {
  catalogDetailForEndpoint,
  lookupCatalogItem,
  searchCatalogItems,
} = require('../services/careerPuzzle/catalogItemService');

const router = express.Router();

// GET /api/catalog/search?entityType=schoolform|apprenticeship|studyProgram&q=&limit=
router.get('/search', async (req, res) => {
  try {
    const entityType = String(req.query?.entityType || '').trim();
    const results = await searchCatalogItems({
      entityType,
      query: req.query?.q,
      lang: req.language,
      limit: req.query?.limit,
    });
    return res.json({ success: true, results });
  } catch (err) {
    const status = err.status || 500;
    return res.status(status).json({ success: false, error: err.message });
  }
});

// GET /api/catalog/detail?entityType=&entityId=
router.get('/detail', async (req, res) => {
  try {
    const item = await catalogDetailForEndpoint({
      entityType: String(req.query?.entityType || '').trim(),
      entityId: req.query?.entityId,
      lang: req.language,
    });
    if (!item) {
      return res.status(404).json({ success: false, error: 'Catalog item not found' });
    }
    return res.json({ success: true, item });
  } catch (err) {
    const status = err.status || 500;
    return res.status(status).json({ success: false, error: err.message });
  }
});

// GET /api/catalog/lookup?entityType=&entityId=
router.get('/lookup', async (req, res) => {
  try {
    const item = await lookupCatalogItem({
      entityType: String(req.query?.entityType || '').trim(),
      entityId: req.query?.entityId,
      lang: req.language,
    });
    if (!item) {
      return res.status(404).json({ success: false, error: 'Catalog item not found' });
    }
    return res.json({ success: true, item });
  } catch (err) {
    const status = err.status || 500;
    return res.status(status).json({ success: false, error: err.message });
  }
});

module.exports = router;
