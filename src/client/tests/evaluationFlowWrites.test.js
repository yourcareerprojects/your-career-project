const {
  createInitialEvaluationFlow,
  promoteCategoryToRanked,
  getRankedBoard,
  buildCombinedRankedRows,
  areBothSimulationRankingsComplete,
  patchFlowRoleFromSource,
} = require('../utils/simulationRoleRanking');
const {
  commitEvaluationFlowRole,
  promoteEvaluationFlowCategory,
  reorderEvaluationFlowRanked,
  reorderEvaluationFlowCombined,
  skipEvaluationFlowOutsideTheBox,
  hideRankedRoleOnOverview,
  restoreRankedRoleOnOverview,
} = require('../utils/evaluationFlowWrites');

function makeFlow() {
  return createInitialEvaluationFlow({
    simulationId: 'sim-1',
    nextSteps: [
      { stepId: 'a', escoId: 'e1', title: 'A', hybridScoreNextRole: 0.9 },
      { stepId: 'b', escoId: 'e2', title: 'B', hybridScoreNextRole: 0.5 },
    ],
    outsideTheBox: [
      { stepId: 'c', escoId: 'e3', title: 'C', hybridScoreOutOfTheBox: 0.7 },
    ],
  });
}

describe('evaluationFlowWrites', () => {
  it('commitEvaluationFlowRole sets rating, hasStarted, and can auto-reveal', () => {
    let flow = makeFlow();
    flow = commitEvaluationFlowRole(flow, 'nextSteps', 'a', 'keep');
    flow = commitEvaluationFlowRole(flow, 'nextSteps', 'b', 'skip');
    expect(flow.hasStarted.nextSteps).toBe(true);
    expect(flow.nextSteps.find((r) => r.id === 'a' || r.stepId === 'a').userEvaluation).toBe('keep');

    flow = commitEvaluationFlowRole(flow, 'outsideTheBox', 'c', 'keep');
    expect(flow.phases.nextSteps).toBe('ranked');
    expect(flow.phases.outsideTheBox).toBe('ranked');
  });

  it('promoteEvaluationFlowCategory builds ranked board', () => {
    let flow = makeFlow();
    flow = commitEvaluationFlowRole(flow, 'nextSteps', 'a', 'keep');
    flow = commitEvaluationFlowRole(flow, 'nextSteps', 'b', 'dislike');
    flow = promoteEvaluationFlowCategory(flow, 'nextSteps');
    expect(flow.phases.nextSteps).toBe('ranked');
    expect(getRankedBoard(flow, 'nextSteps').map((r) => r.id)).toEqual(
      expect.arrayContaining(['a', 'b'])
    );
  });

  it('reorderEvaluationFlowRanked updates order and evaluation overlay', () => {
    let flow = makeFlow();
    flow = commitEvaluationFlowRole(flow, 'nextSteps', 'a', 'keep');
    flow = commitEvaluationFlowRole(flow, 'nextSteps', 'b', 'keep');
    flow = promoteCategoryToRanked(flow, 'nextSteps');
    const board = getRankedBoard(flow, 'nextSteps');
    const reversed = [...board].reverse().map((row) => ({
      ...row,
      userEvaluation: row.id === 'a' ? 'skip' : row.userEvaluation,
    }));
    flow = reorderEvaluationFlowRanked(flow, 'nextSteps', reversed);
    expect(getRankedBoard(flow, 'nextSteps').map((r) => String(r.id))).toEqual(
      reversed.map((r) => String(r.id))
    );
    expect(flow.roles.find((r) => String(r.id) === 'a').userEvaluation).toBe('skip');
  });

  it('reorderEvaluationFlowCombined and skip OOTB are no-ops on empty input / already skipped', () => {
    const flow = makeFlow();
    expect(reorderEvaluationFlowCombined(flow, [])).toBe(flow);
    const skipped = skipEvaluationFlowOutsideTheBox(flow);
    expect(skipped.outsideTheBoxDeferred).toBe(true);
    expect(skipEvaluationFlowOutsideTheBox(skipped)).toBe(skipped);
  });

  it('hides a ranked role from the overview and keeps the ranking complete', () => {
    let flow = makeFlow();
    flow = commitEvaluationFlowRole(flow, 'nextSteps', 'a', 'keep');
    flow = commitEvaluationFlowRole(flow, 'nextSteps', 'b', 'skip');
    flow = commitEvaluationFlowRole(flow, 'outsideTheBox', 'c', 'dislike');
    expect(areBothSimulationRankingsComplete(flow)).toBe(true);

    const hidden = hideRankedRoleOnOverview(flow, { id: 'a', step: { escoId: 'e1' } });
    const role = hidden.roles.find((item) => item.id === 'a');
    expect(role.userEvaluation).toBe('keep');
    expect(role.removedFromOverview).toBe(true);
    expect(areBothSimulationRankingsComplete(hidden)).toBe(true);
    expect(getRankedBoard(hidden, 'nextSteps').map((row) => row.id)).toEqual(
      expect.arrayContaining(['a', 'b'])
    );
    expect(buildCombinedRankedRows(hidden).map((row) => row.id)).toEqual(
      expect.arrayContaining(['b', 'c'])
    );
    expect(buildCombinedRankedRows(hidden).some((row) => row.id === 'a')).toBe(false);

    const patched = patchFlowRoleFromSource(role, { title: 'A localized' }, 'nextSteps');
    expect(patched.removedFromOverview).toBe(true);
    expect(patched.userEvaluation).toBe('keep');

    const restored = restoreRankedRoleOnOverview(hidden, 'e1');
    expect(restored.roles.find((item) => item.id === 'a').removedFromOverview).toBe(false);
    expect(restored.roles.find((item) => item.id === 'a').userEvaluation).toBe('keep');
    expect(buildCombinedRankedRows(restored).some((row) => row.id === 'a')).toBe(true);
    expect(hideRankedRoleOnOverview(hidden, { id: 'a', step: { escoId: 'e1' } })).toBe(hidden);
  });
});
