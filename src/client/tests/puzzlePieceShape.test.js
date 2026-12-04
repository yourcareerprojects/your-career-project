const {
  PROFILE_TAB,
  buildProfilePuzzlePath,
  profileSideDirs,
} = require('../components/careerPuzzle/puzzlePieceShape');

describe('profile puzzle silhouettes', () => {
  test('a bottom knob hangs exactly as deep as the next socket', () => {
    const tab = PROFILE_TAB;
    const depth = Math.round(tab * 1.15 * 100) / 100;
    const h = 140;
    const knob = buildProfilePuzzlePath(240, h, {
      tab,
      sideTab: 12,
      topSocket: false,
      bottomKnob: true,
      leftDir: -1,
      rightDir: 1,
    });
    const socket = buildProfilePuzzlePath(240, h, {
      tab,
      sideTab: 12,
      topSocket: true,
      bottomKnob: false,
      leftDir: 1,
      rightDir: -1,
    });

    expect(knob).toContain(String(h + depth));
    expect(socket).toContain(String(depth));
    expect(socket).not.toContain(String(h + depth));
  });

  test('the vertical lock is the same curve on pieces of different heights', () => {
    const tab = PROFILE_TAB;
    const shape = {
      tab,
      sideTab: 18,
      topSocket: true,
      bottomKnob: true,
      leftDir: -1,
      rightDir: 1,
    };
    const short = buildProfilePuzzlePath(360, 150, shape);
    const tall = buildProfilePuzzlePath(360, 280, shape);
    const topOf = (path) => path.split(' L 360 0 ')[0];
    expect(topOf(short)).toBe(topOf(tall));

    const knob = buildProfilePuzzlePath(360, 150, {
      ...shape,
      topSocket: false,
    });
    const socket = buildProfilePuzzlePath(360, 280, {
      ...shape,
      bottomKnob: false,
    });
    const depth = Math.round(tab * 1.15 * 100) / 100;
    expect(knob).toContain(`180 ${150 + depth}`);
    expect(socket).toContain(`180 ${depth}`);
  });

  test('side knobs stay put for the same step', () => {
    expect(profileSideDirs('step-a')).toEqual(profileSideDirs('step-a'));
    const facing = profileSideDirs('step-a');
    expect([1, -1]).toContain(facing.leftDir);
    expect([1, -1]).toContain(facing.rightDir);
  });
});
