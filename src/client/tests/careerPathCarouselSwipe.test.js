const {
  PATH_EDGE_RUBBER_PX,
  PATH_SWIPE_COMMIT_MAX_PX,
  PATH_SWIPE_FLICK_PX_PER_MS,
  clampPathCarouselDrag,
  dragFromTranslate,
  horizontalWheelDelta,
  resolvePathCarouselIndex,
  settleDurationMs,
} = require('../utils/careerPathCarouselSwipe');

describe('career path carousel swipe', () => {
  const width = 360;

  describe('resolvePathCarouselIndex', () => {
    it('snaps back when the drag is shorter than the commit distance', () => {
      expect(resolvePathCarouselIndex({
        startIndex: 1,
        dragPx: -40,
        slideWidth: width,
        slideCount: 4,
      })).toBe(1);
      expect(resolvePathCarouselIndex({
        startIndex: 1,
        dragPx: 50,
        slideWidth: width,
        slideCount: 4,
      })).toBe(1);
    });

    it('moves only to the next or previous path', () => {
      expect(resolvePathCarouselIndex({
        startIndex: 0,
        dragPx: -width,
        slideWidth: width,
        slideCount: 4,
      })).toBe(1);
      expect(resolvePathCarouselIndex({
        startIndex: 2,
        dragPx: width * 0.5,
        slideWidth: width,
        slideCount: 4,
      })).toBe(1);
    });

    it('does not skip a path on a long flick', () => {
      expect(resolvePathCarouselIndex({
        startIndex: 0,
        dragPx: -width * 3,
        slideWidth: width,
        slideCount: 4,
        velocityPxPerMs: -4,
      })).toBe(1);
    });

    it('accepts a short flick in the direction of the finger', () => {
      expect(resolvePathCarouselIndex({
        startIndex: 1,
        dragPx: -36,
        slideWidth: width,
        slideCount: 4,
        velocityPxPerMs: -PATH_SWIPE_FLICK_PX_PER_MS,
      })).toBe(2);
    });

    it('ignores a flick that fights the drag direction', () => {
      expect(resolvePathCarouselIndex({
        startIndex: 1,
        dragPx: -36,
        slideWidth: width,
        slideCount: 4,
        velocityPxPerMs: PATH_SWIPE_FLICK_PX_PER_MS,
      })).toBe(1);
    });

    it('commits a modest drag on a wide desktop slide', () => {
      expect(PATH_SWIPE_COMMIT_MAX_PX).toBeLessThan(1200 * 0.2);
      expect(resolvePathCarouselIndex({
        startIndex: 0,
        dragPx: -(PATH_SWIPE_COMMIT_MAX_PX + 4),
        slideWidth: 1200,
        slideCount: 3,
      })).toBe(1);
    });

    it('stays on the first and last path', () => {
      expect(resolvePathCarouselIndex({
        startIndex: 0,
        dragPx: width,
        slideWidth: width,
        slideCount: 3,
      })).toBe(0);
      expect(resolvePathCarouselIndex({
        startIndex: 2,
        dragPx: -width,
        slideWidth: width,
        slideCount: 3,
      })).toBe(2);
    });
  });

  describe('clampPathCarouselDrag', () => {
    it('never reveals more than the neighboring path', () => {
      expect(clampPathCarouselDrag(-width * 2.4, 0, width, 3)).toBe(-width);
      expect(clampPathCarouselDrag(width * 2, 1, width, 3)).toBe(width);
    });

    it('resists past the ends instead of opening another path', () => {
      expect(clampPathCarouselDrag(200, 0, width, 3)).toBeLessThanOrEqual(PATH_EDGE_RUBBER_PX);
      expect(clampPathCarouselDrag(200, 0, width, 3)).toBeGreaterThan(0);
      expect(clampPathCarouselDrag(-200, 2, width, 3)).toBeGreaterThanOrEqual(-PATH_EDGE_RUBBER_PX);
      expect(clampPathCarouselDrag(-200, 2, width, 3)).toBeLessThan(0);
    });
  });

  describe('horizontalWheelDelta', () => {
    it('reads a horizontal trackpad swipe toward the next path', () => {
      expect(horizontalWheelDelta({ deltaX: 80, deltaY: 6 })).toBe(80);
      expect(horizontalWheelDelta({ deltaX: -40, deltaY: 4 })).toBe(-40);
    });

    it('leaves vertical scrolling to the page', () => {
      expect(horizontalWheelDelta({ deltaX: 4, deltaY: 80 })).toBe(0);
    });

    it('treats shift plus the wheel as horizontal', () => {
      expect(horizontalWheelDelta({ deltaX: 0, deltaY: 48, shiftKey: true })).toBe(48);
    });
  });

  describe('settleDurationMs', () => {
    it('keeps a short settle quick and a full slide under the cap', () => {
      expect(settleDurationMs(0)).toBe(0);
      expect(settleDurationMs(40)).toBe(110);
      expect(settleDurationMs(400)).toBeGreaterThan(110);
      expect(settleDurationMs(400)).toBeLessThanOrEqual(190);
      expect(settleDurationMs(1400)).toBe(190);
    });
  });

  describe('dragFromTranslate', () => {
    it('reads the nearest path and the offset still in between', () => {
      expect(dragFromTranslate(-width * 1.2, width, 4, 0)).toEqual({
        startIndex: 1,
        dragPx: -width * 0.2,
      });
    });
  });
});
