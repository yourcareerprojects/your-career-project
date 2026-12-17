const puzzlePathService = require('../services/careerPuzzle/puzzlePathService');
const { seedProfileStepsFromExtraction, warmProfilePathCatalog } = require('../services/careerPuzzle/puzzleSeedService');
const puzzleJobSaveService = require('../services/careerPuzzle/puzzleJobSaveService');
const {
  scheduleIdentityExplorationAfterActivity,
} = require('../services/careerIdentity/scheduleIdentityExplorationAfterActivity');
const { submitMissingLinkReport } = require('../services/careerPuzzle/missingLinkReportService');
const User = require('../models/User');
const logger = require('../utils/logger');

function getUserId(req) {
  return req.user && req.user.userId;
}

function getLanguage(req) {
  const lang = String(req.query.lang || req.language || '').toLowerCase();
  return lang === 'en' ? 'en' : 'de';
}

function handleError(res, err, fallbackMessage) {
  const status = err.status || 500;
  if (status >= 500) {
    console.error('[careerPuzzle]', err);
  }
  return res.status(status).json({
    message: err.message || fallbackMessage,
    ...(err.code ? { code: err.code } : {}),
  });
}

/**
 * GET /api/career-puzzle
 */
async function getCareerPuzzle(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const [workspace, saves] = await Promise.all([
      puzzlePathService.getWorkspace(userId, {
        language: getLanguage(req),
      }),
      puzzleJobSaveService.listSaves(userId),
    ]);
    return res.json({ puzzle: { ...workspace, saves } });
  } catch (err) {
    return handleError(res, err, 'Failed to load career puzzle');
  }
}

/**
 * `occupation:3,university:6` -> offsets into each category's ranked pool.
 * @param {unknown} value
 * @returns {Record<string, number>}
 */
function parseNextStepPages(value) {
  const pages = {};
  if (typeof value !== 'string') return pages;
  for (const part of value.split(',')) {
    const separator = part.lastIndexOf(':');
    if (separator <= 0) continue;
    const category = part.slice(0, separator).trim();
    const offset = Number(part.slice(separator + 1));
    if (!category || !Number.isFinite(offset)) continue;
    pages[category] = offset;
  }
  return pages;
}

/**
 * GET /api/career-puzzle/next-steps
 */
async function getNextSteps(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const result = await puzzlePathService.getNextSteps(userId, {
      pathId: req.query.pathId || undefined,
      pages: parseNextStepPages(req.query.pages),
    });
    return res.json(result);
  } catch (err) {
    return handleError(res, err, 'Failed to load next steps');
  }
}

/**
 * GET /api/career-puzzle/piece-search?q=&category=&pathId=
 */
async function searchPieces(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const result = await puzzlePathService.searchPathPieces(userId, {
      q: req.query.q,
      category: req.query.category,
      pathId: req.query.pathId || undefined,
      lang: getLanguage(req),
      domain: req.query.domain,
      offset: req.query.offset,
    });
    return res.json(result);
  } catch (err) {
    return handleError(res, err, 'Failed to search puzzle pieces');
  }
}

/**
 * POST /api/career-puzzle/pieces
 * body: { pieceId, pathId?, credential?, placement?: 'direct'|'gap' }
 */
async function appendPiece(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const body = {
      pieceId: req.body?.pieceId,
      pathId: req.body?.pathId,
      credential: req.body?.credential,
    };
    const puzzle = req.body?.placement === 'gap'
      ? await puzzlePathService.placeSearchedPiece(userId, body)
      : await puzzlePathService.appendPiece(userId, body);
    return res.json({ puzzle });
  } catch (err) {
    return handleError(res, err, 'Failed to append puzzle piece');
  }
}

/**
 * DELETE /api/career-puzzle/pieces/tip
 */
async function undoTip(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const puzzle = await puzzlePathService.undoTip(userId, {
      pathId: req.query.pathId || req.body?.pathId,
    });
    return res.json({ puzzle });
  } catch (err) {
    return handleError(res, err, 'Failed to undo tip');
  }
}

/**
 * POST /api/career-puzzle/paths/save
 * body: { pathId?, title }
 * Saves the path, then starts a fresh path with locked profile seeds only.
 */
async function savePathAndReset(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const puzzle = await puzzlePathService.savePathAndReset(userId, {
      pathId: req.body?.pathId,
      title: req.body?.title,
    });
    return res.json({ puzzle });
  } catch (err) {
    return handleError(res, err, 'Failed to save career path');
  }
}

/**
 * POST /api/career-puzzle/warm-profile-catalog
 * Starts the in-memory catalog used by profile-path seeding. Returns immediately.
 */
function warmProfileCatalog(req, res) {
  if (!getUserId(req)) return res.status(401).json({ message: 'Unauthorized' });
  warmProfilePathCatalog();
  return res.status(204).end();
}

/**
 * POST /api/career-puzzle/seed-profile-steps
 * body: { seniority?, education?, workExperience?, skillDomains?, documentId? }
 * Fills the untouched profile path from catalog records. Leaves it empty when nothing matches.
 */
async function seedProfileSteps(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const body = req.body && typeof req.body === 'object' ? req.body : {};
    await seedProfileStepsFromExtraction(userId, {
      seniority: body.seniority,
      education: body.education,
      workExperience: body.workExperience,
      skillDomains: body.skillDomains,
      documentId: body.documentId,
    }, { language: getLanguage(req) });
    const [workspace, saves] = await Promise.all([
      puzzlePathService.getWorkspace(userId, { language: getLanguage(req) }),
      puzzleJobSaveService.listSaves(userId),
    ]);
    return res.json({ puzzle: { ...workspace, saves } });
  } catch (err) {
    return handleError(res, err, 'Failed to prepare profile steps');
  }
}

/**
 * POST /api/career-puzzle/paths/ensure-draft
 * Ensures active path is a non-favorite draft workspace.
 */
async function ensureDraftPath(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const puzzle = await puzzlePathService.ensureDraftPath(userId);
    return res.json({ puzzle });
  } catch (err) {
    return handleError(res, err, 'Failed to ensure draft path');
  }
}

/**
 * POST /api/career-puzzle/paths/:pathId/edit-session
 * Opens a working copy so edits do not change the saved path.
 */
async function beginEditSession(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const puzzle = await puzzlePathService.beginEditSession(userId, req.params.pathId);
    return res.json({ puzzle });
  } catch (err) {
    return handleError(res, err, 'Failed to start editing this career path');
  }
}

/**
 * POST /api/career-puzzle/paths/:pathId/edit-session/commit
 * body: { mode: 'overwrite'|'copy', title? }
 */
async function commitEditSession(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const result = await puzzlePathService.commitEditSession(userId, req.params.pathId, {
      mode: req.body?.mode,
      title: req.body?.title,
    });
    return res.json({ puzzle: result.puzzle, savedPathId: result.savedPathId });
  } catch (err) {
    return handleError(res, err, 'Failed to save this career path');
  }
}

/**
 * DELETE /api/career-puzzle/paths/:pathId/edit-session
 * Drops the working copy and leaves the saved path unchanged.
 */
async function discardEditSession(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const puzzle = await puzzlePathService.discardEditSession(userId, req.params.pathId);
    return res.json({ puzzle });
  } catch (err) {
    return handleError(res, err, 'Failed to discard career path edits');
  }
}

/**
 * PATCH /api/career-puzzle/paths/:pathId
 */
async function updatePath(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const puzzle = await puzzlePathService.updatePath(
      userId,
      req.params.pathId,
      {
        title: req.body?.title,
        isFavorite: req.body?.isFavorite,
        setActive: req.body?.setActive,
      }
    );
    return res.json({ puzzle });
  } catch (err) {
    return handleError(res, err, 'Failed to update path');
  }
}

/**
 * PATCH /api/career-puzzle/paths/:pathId/nodes/:instanceId
 * body: { category?, title?, shortDescription?, endDate?, endpoint? }
 */
async function updatePathNode(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const patch = {
      category: req.body?.category,
      title: req.body?.title,
      shortDescription: req.body?.shortDescription,
      endDate: req.body?.endDate,
    };
    if (req.body && Object.prototype.hasOwnProperty.call(req.body, 'endpoint')) {
      patch.endpoint = req.body.endpoint;
    }
    if (req.body && Object.prototype.hasOwnProperty.call(req.body, 'credential')) {
      patch.credential = req.body.credential;
    }
    if (req.body && Object.prototype.hasOwnProperty.call(req.body, 'removeFollowing')) {
      patch.removeFollowing = req.body.removeFollowing === true;
    }
    const puzzle = await puzzlePathService.updatePathNode(
      userId,
      req.params.pathId,
      req.params.instanceId,
      patch
    );
    return res.json({ puzzle });
  } catch (err) {
    return handleError(res, err, 'Failed to update path node');
  }
}

/**
 * DELETE /api/career-puzzle/paths/:pathId/nodes/:instanceId
 * Removes a locked profile step (when above the minimum) or an unlocked future step.
 */
async function deleteLockedProfileNode(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const puzzle = await puzzlePathService.deleteLockedProfileNode(
      userId,
      req.params.pathId,
      req.params.instanceId
    );
    return res.json({ puzzle });
  } catch (err) {
    return handleError(res, err, 'Failed to delete path step');
  }
}

/**
 * POST /api/career-puzzle/paths/:pathId/nodes/locked
 * body: { category, title, shortDescription?, endDate?, endpoint? }
 */
async function appendLockedProfileNode(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const body = {
      category: req.body?.category,
      title: req.body?.title,
      shortDescription: req.body?.shortDescription,
      endDate: req.body?.endDate,
    };
    if (req.body && Object.prototype.hasOwnProperty.call(req.body, 'endpoint')) {
      body.endpoint = req.body.endpoint;
    }
    if (req.body && Object.prototype.hasOwnProperty.call(req.body, 'credential')) {
      body.credential = req.body.credential;
    }
    const puzzle = await puzzlePathService.appendLockedProfileNode(
      userId,
      req.params.pathId,
      body
    );
    return res.json({ puzzle });
  } catch (err) {
    return handleError(res, err, 'Failed to add profile step');
  }
}

/**
 * GET /api/career-puzzle/saves
 */
async function listSaves(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const saves = await puzzleJobSaveService.listSaves(userId);
    return res.json({ saves });
  } catch (err) {
    return handleError(res, err, 'Failed to load saved items');
  }
}

/**
 * PUT /api/career-puzzle/saves
 * body: { entityType, entityId, saved, simulationId?, syncRanking?, origin?, fromRanking? }
 */
async function putSave(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ message: 'Unauthorized' });
    const result = await puzzleJobSaveService.setSave(userId, {
      entityType: req.body.entityType,
      entityId: req.body.entityId,
      saved: req.body.saved,
      userEvaluation: req.body.userEvaluation,
      simulationId: req.body.simulationId,
      syncRanking: req.body.syncRanking,
      origin: req.body.origin,
      fromRanking: req.body.fromRanking,
    });
    if (result.scheduleExploration !== false) {
      scheduleIdentityExplorationAfterActivity(userId, {
        language: getLanguage(req),
        continueWhileUnread: true,
      });
    }
    return res.json({
      saves: result.saves,
      rankingSync: result.rankingSync,
    });
  } catch (err) {
    return handleError(res, err, 'Failed to update saved item');
  }
}

/**
 * POST /api/career-puzzle/missing-link-report
 * Emails the team inbox. Does not create a puzzle edge.
 */
async function reportMissingLink(req, res) {
  try {
    const userId = getUserId(req);
    if (!userId) return res.status(401).json({ success: false, error: 'Unauthorized' });
    const user = await User.findById(userId).select('email');
    if (!user?.email) {
      return res.status(401).json({ success: false, error: 'User not found' });
    }

    const result = await submitMissingLinkReport({
      userId: String(userId),
      replyTo: user.email,
      language: getLanguage(req),
      body: req.body,
    });

    if (!result.ok) {
      return res.status(result.status).json({
        success: false,
        code: result.code,
        error: result.error,
      });
    }

    return res.json({ success: true });
  } catch (err) {
    logger.error('missing_link_report_unhandled', err instanceof Error ? err : { message: String(err) });
    return res.status(500).json({
      success: false,
      code: 'SEND_FAILED',
      error: 'Failed to send missing link report',
    });
  }
}

/**
 * GET /api/career-puzzle/pieces/:pieceId
 */
async function getPieceDetail(req, res) {
  try {
    const detail = await puzzlePathService.getPieceDetail(req.params.pieceId);
    return res.json(detail);
  } catch (err) {
    return handleError(res, err, 'Failed to load piece detail');
  }
}

module.exports = {
  getCareerPuzzle,
  getNextSteps,
  searchPieces,
  appendPiece,
  undoTip,
  savePathAndReset,
  seedProfileSteps,
  warmProfileCatalog,
  ensureDraftPath,
  beginEditSession,
  commitEditSession,
  discardEditSession,
  updatePath,
  updatePathNode,
  deleteLockedProfileNode,
  appendLockedProfileNode,
  getPieceDetail,
  reportMissingLink,
  listSaves,
  putSave,
};
