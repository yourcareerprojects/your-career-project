const {
  isRankedOverviewRole,
  presentSimulationRoleForClient,
} = require('../services/simulation/simulationResultPresentation');

describe('simulation result presentation', () => {
  test('keeps skills on a role that is still being rated', () => {
    const role = presentSimulationRoleForClient({
      id: 'a',
      title: 'Nurse',
      escoId: 'esco-nurse',
      userEvaluation: null,
      requiredSkills: [{ key: 'care', label: 'Care' }],
      roleVectors: { hybrid_vector: [0.1, 0.2] },
      hybrid_vector: [0.1],
    });
    expect(role.requiredSkills).toEqual([{ key: 'care', label: 'Care' }]);
    expect(role.title).toBe('Nurse');
    expect(role.roleVectors).toBeUndefined();
    expect(role.hybrid_vector).toBeUndefined();
    expect(isRankedOverviewRole({ userEvaluation: null })).toBe(false);
  });

  test('sends only the list fields for a role already stored on the overview', () => {
    const role = presentSimulationRoleForClient({
      id: 'b',
      title: 'Analyst',
      description: 'Reviews data',
      escoId: 'esco-analyst',
      careerPathId: 'cp-1',
      userEvaluation: 'keep',
      matchScore: 80,
      source: 'exploration',
      requiredSkills: [{ key: 'analysis', label: 'Analysis' }],
      skillModel: { core_skills: ['Analysis'] },
      skillDomains: [{ label: 'Research' }],
      altTitles: ['Data analyst'],
      keyResponsibilities: { responsibilities: ['Review data'] },
      roleVectors: { finalVectors: { nextRole: [0.2] } },
    });
    expect(role).toEqual({
      id: 'b',
      title: 'Analyst',
      description: 'Reviews data',
      escoId: 'esco-analyst',
      careerPathId: 'cp-1',
      userEvaluation: 'keep',
      matchScore: 80,
      source: 'exploration',
    });
  });
});
