const PATH_SWIPE_DISTANCE_RATIO = 0.2;
const PATH_SWIPE_COMMIT_MAX_PX = 96;
const PATH_SWIPE_FLICK_PX_PER_MS = 0.5;
const PATH_SWIPE_FLICK_MIN_PX = 28;
const PATH_EDGE_RUBBER_PX = 40;
const WHEEL_LINE_PX = 16;
const WHEEL_PAGE_PX = 120;
const SETTLE_MIN_MS = 110;
const SETTLE_MAX_MS = 190;

/**
 * How long the track should take to finish on a path.
 * A short remaining distance settles quickly. A full slide stays under 190ms
 * so the ease does not linger after the finger has lifted.
 */
function settleDurationMs(distancePx) {
  const distance = Math.abs(distancePx);
  if (!Number.isFinite(distance) || distance < 1) return 0;
  return Math.round(Math.min(SETTLE_MAX_MS, Math.max(SETTLE_MIN_MS, distance * 0.42)));
}

function clampIndex(index, last) {
  if (!Number.isFinite(index)) return 0;
  return Math.min(Math.max(Math.round(index), 0), Math.max(last, 0));
}

/**
 * Slide to rest on after a horizontal swipe.
 * A gesture moves at most one path, and a short drag snaps back.
 * dragPx is the finger delta: negative moves toward the next slide.
 */
function resolvePathCarouselIndex({
  startIndex,
  dragPx,
  slideWidth,
  slideCount,
  velocityPxPerMs = 0,
}) {
  const count = Number.isFinite(slideCount) ? Math.max(0, Math.floor(slideCount)) : 0;
  if (count === 0) return 0;
  const last = count - 1;
  const start = clampIndex(startIndex, last);
  const width = slideWidth > 0 ? slideWidth : 0;
  // Cap the commit distance so a wide desktop slide does not demand a drag
  // across a fifth of the screen before the next path will stick.
  const distanceThreshold = Math.min(width * PATH_SWIPE_DISTANCE_RATIO, PATH_SWIPE_COMMIT_MAX_PX);
  const sameDirection = dragPx !== 0 && Math.sign(velocityPxPerMs) === Math.sign(dragPx);
  const flicked = sameDirection
    && Math.abs(dragPx) >= PATH_SWIPE_FLICK_MIN_PX
    && Math.abs(velocityPxPerMs) >= PATH_SWIPE_FLICK_PX_PER_MS;
  const dragged = width > 0 && Math.abs(dragPx) >= distanceThreshold;
  if (!flicked && !dragged) return start;
  const delta = dragPx < 0 ? 1 : -1;
  return clampIndex(start + delta, last);
}

/**
 * Keep the track within one slide of the gesture start.
 * Pulling past the first or last path resists instead of revealing another slide.
 */
function clampPathCarouselDrag(dragPx, startIndex, slideWidth, slideCount) {
  const count = Number.isFinite(slideCount) ? Math.max(0, Math.floor(slideCount)) : 0;
  if (count === 0 || !(slideWidth > 0) || !Number.isFinite(dragPx)) return 0;
  const last = count - 1;
  const start = clampIndex(startIndex, last);
  if (dragPx < 0) {
    if (start >= last) return -Math.min(PATH_EDGE_RUBBER_PX, Math.abs(dragPx) * 0.35);
    return -Math.min(slideWidth, Math.abs(dragPx));
  }
  if (start <= 0) return Math.min(PATH_EDGE_RUBBER_PX, dragPx * 0.35);
  return Math.min(slideWidth, dragPx);
}

/**
 * Recover the nearest slide and the leftover offset from a translateX value,
 * so a new gesture can continue from an in-flight animation without a jump.
 */
function dragFromTranslate(translateX, slideWidth, slideCount, fallbackIndex = 0) {
  const count = Number.isFinite(slideCount) ? Math.max(0, Math.floor(slideCount)) : 0;
  const last = Math.max(count - 1, 0);
  const startFallback = clampIndex(fallbackIndex, last);
  if (!(slideWidth > 0) || !Number.isFinite(translateX)) {
    return { startIndex: startFallback, dragPx: 0 };
  }
  const startIndex = clampIndex(Math.round(-translateX / slideWidth), last);
  return {
    startIndex,
    dragPx: translateX + startIndex * slideWidth,
  };
}

function wheelPixels(delta, deltaMode) {
  if (!Number.isFinite(delta) || delta === 0) return 0;
  if (deltaMode === 1) return delta * WHEEL_LINE_PX;
  if (deltaMode === 2) return Math.sign(delta) * WHEEL_PAGE_PX;
  return delta;
}

/**
 * Horizontal wheel or trackpad travel, in pixels toward the next slide.
 * Returns 0 when the gesture is vertical so the page can scroll.
 * Shift plus a vertical wheel is treated as horizontal.
 */
function horizontalWheelDelta({
  deltaX = 0,
  deltaY = 0,
  deltaMode = 0,
  shiftKey = false,
} = {}) {
  let x = wheelPixels(deltaX, deltaMode);
  let y = wheelPixels(deltaY, deltaMode);
  if (shiftKey && Math.abs(x) < Math.abs(y)) {
    x = y;
    y = wheelPixels(deltaX, deltaMode);
  }
  if (!(Math.abs(x) > Math.abs(y)) || x === 0) return 0;
  return x;
}

module.exports = {
  PATH_SWIPE_DISTANCE_RATIO,
  PATH_SWIPE_COMMIT_MAX_PX,
  PATH_SWIPE_FLICK_PX_PER_MS,
  PATH_SWIPE_FLICK_MIN_PX,
  PATH_EDGE_RUBBER_PX,
  resolvePathCarouselIndex,
  clampPathCarouselDrag,
  dragFromTranslate,
  horizontalWheelDelta,
  settleDurationMs,
};
