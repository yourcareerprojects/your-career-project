const express = require('express');
const { searchExplore } = require('../services/explore/exploreSearchService');

const router = express.Router();

// GET /api/explore/search?q=&domain=&type=&limit=
// type: role | schoolform | apprenticeship | studyProgram. Omitted searches all four.
router.get('/search', async (req, res) => {
  try {
    const results = await searchExplore({
      query: req.query?.q,
      domain: req.query?.domain,
      type: req.query?.type,
      lang: req.language,
      limit: req.query?.limit,
    });
    return res.json({ success: true, results });
  } catch (err) {
    const status = err.status || 500;
    return res.status(status).json({ success: false, error: err.message });
  }
});

module.exports = router;
