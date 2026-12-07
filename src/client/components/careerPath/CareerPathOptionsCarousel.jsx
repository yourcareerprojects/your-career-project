import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Box, Typography, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useTranslation } from 'react-i18next';
import {
  clampPathCarouselDrag,
  dragFromTranslate,
  horizontalWheelDelta,
  resolvePathCarouselIndex,
  settleDurationMs,
} from '../../utils/careerPathCarouselSwipe';

const SETTLE_EASE = 'cubic-bezier(0, 0, 0.2, 1)';
const AXIS_LOCK_PX = 10;
const WHEEL_SETTLE_MS = 100;

function readTranslateX(el) {
  const transform = window.getComputedStyle(el).transform;
  if (!transform || transform === 'none') return 0;
  const match = transform.match(/matrix(?:3d)?\(([^)]+)\)/);
  if (!match) return 0;
  const parts = match[1].split(',').map((part) => Number.parseFloat(part.trim()));
  if (parts.length === 16) return parts[12] || 0;
  if (parts.length === 6) return parts[4] || 0;
  return 0;
}

function writeTrackTransform(el, index, dragPx, width) {
  if (!el) return;
  el.style.transition = 'none';
  const x = width > 0 ? (-index * width) + dragPx : 0;
  el.style.transform = `translate3d(${x}px, 0, 0)`;
}

/**
 * Ease from the track's current position onto a path.
 * The start position is flushed in this frame so the slide begins on the next
 * paint instead of waiting out an extra frame of stillness.
 * @returns {number} duration in ms, or 0 when there is nothing to animate
 */
function animateTrackTo(el, index, width) {
  if (!el) return 0;
  const x = width > 0 ? -index * width : 0;
  const current = readTranslateX(el);
  const distance = Math.abs(x - current);
  const ms = settleDurationMs(distance);
  if (ms === 0) {
    writeTrackTransform(el, index, 0, width);
    return 0;
  }
  el.style.transition = 'none';
  el.style.transform = `translate3d(${current}px, 0, 0)`;
  void el.offsetWidth;
  el.style.transition = `transform ${ms}ms ${SETTLE_EASE}`;
  el.style.transform = `translate3d(${x}px, 0, 0)`;
  return ms;
}

/**
 * Horizontal swipe carousel for drafted career paths.
 * The track is positioned in JS and always rests on one path. Native scroll-snap
 * was landing between paths and skipping one, because a flick's momentum and the
 * mid-gesture height change fought the snap points.
 */
export default function CareerPathOptionsCarousel({ slides, renderSlide }) {
  const { t } = useTranslation('dashboard');
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const slideRefs = useRef([]);
  const gestureRef = useRef(null);
  const wheelRef = useRef(null);
  const pointerWindowCleanupRef = useRef(null);
  const indexRef = useRef(0);
  const previewIndexRef = useRef(0);
  const draggingRef = useRef(false);
  const slideCountRef = useRef(0);
  const commitIndexRef = useRef(null);
  const prefersReducedMotionRef = useRef(prefersReducedMotion);
  const settlingRef = useRef(false);
  const settleListenerRef = useRef(null);
  const settleTimerRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [settling, setSettling] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [trackHeight, setTrackHeight] = useState(null);

  prefersReducedMotionRef.current = prefersReducedMotion;
  indexRef.current = activeIndex;
  previewIndexRef.current = previewIndex;

  const slideCount = Array.isArray(slides) ? slides.length : 0;
  slideCountRef.current = slideCount;

  const setPreview = (index) => {
    const next = Math.min(Math.max(index, 0), Math.max(slideCount - 1, 0));
    previewIndexRef.current = next;
    setPreviewIndex(next);
  };

  const endSettle = () => {
    const track = trackRef.current;
    if (track && settleListenerRef.current) {
      track.removeEventListener('transitionend', settleListenerRef.current);
    }
    settleListenerRef.current = null;
    window.clearTimeout(settleTimerRef.current);
    if (!settlingRef.current) return;
    settlingRef.current = false;
    setSettling(false);
  };

  const commitIndex = (target, animate) => {
    const el = trackRef.current;
    const width = viewportRef.current?.clientWidth || 0;
    const next = Math.min(Math.max(target, 0), Math.max(slideCount - 1, 0));
    endSettle();
    indexRef.current = next;
    setActiveIndex(next);
    setPreview(next);
    draggingRef.current = false;
    setDragging(false);
    if (!animate || prefersReducedMotionRef.current || !el) {
      writeTrackTransform(el, next, 0, width);
      return;
    }
    const ms = animateTrackTo(el, next, width);
    if (ms <= 0) return;
    settlingRef.current = true;
    setSettling(true);
    const onEnd = (event) => {
      if (event.target !== el || event.propertyName !== 'transform') return;
      endSettle();
    };
    settleListenerRef.current = onEnd;
    el.addEventListener('transitionend', onEnd);
    settleTimerRef.current = window.setTimeout(endSettle, ms + 40);
  };
  commitIndexRef.current = commitIndex;

  const clearWheelGesture = () => {
    if (!wheelRef.current) return;
    window.clearTimeout(wheelRef.current.timer);
    wheelRef.current = null;
  };

  useEffect(() => () => {
    endSettle();
    clearWheelGesture();
    pointerWindowCleanupRef.current?.();
  }, []);

  useEffect(() => {
    const last = Math.max(slideCount - 1, 0);
    if (indexRef.current <= last) return;
    indexRef.current = last;
    previewIndexRef.current = last;
    setActiveIndex(last);
    setPreviewIndex(last);
    writeTrackTransform(
      trackRef.current,
      last,
      0,
      viewportRef.current?.clientWidth || 0
    );
  }, [slideCount]);

  useLayoutEffect(() => {
    const el = viewportRef.current;
    if (!el) return undefined;
    const measure = () => {
      const next = el.clientWidth;
      setViewportWidth((current) => (current === next ? current : next));
    };
    measure();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [slideCount]);

  useLayoutEffect(() => {
    if (draggingRef.current || settlingRef.current) return;
    writeTrackTransform(trackRef.current, indexRef.current, 0, viewportWidth);
  }, [viewportWidth, settling]);

  useEffect(() => {
    const el = viewportRef.current;
    if (!el || slideCount < 2) return undefined;

    const settleWheel = () => {
      const wheel = wheelRef.current;
      wheelRef.current = null;
      if (!wheel) return;
      const width = viewportRef.current?.clientWidth || 0;
      const target = resolvePathCarouselIndex({
        startIndex: wheel.startIndex,
        dragPx: wheel.traveled,
        slideWidth: width,
        slideCount: slideCountRef.current,
      });
      commitIndexRef.current?.(target, true);
    };

    const onWheel = (event) => {
      if (slideCountRef.current < 2 || gestureRef.current) return;
      const delta = horizontalWheelDelta(event);
      if (!delta) return;
      event.preventDefault();

      const width = el.clientWidth || 0;
      if (!wheelRef.current) {
        const track = trackRef.current;
        const current = dragFromTranslate(
          track ? readTranslateX(track) : 0,
          width,
          slideCountRef.current,
          indexRef.current
        );
        window.clearTimeout(wheelRef.current?.timer);
        endSettle();
        wheelRef.current = {
          startIndex: current.startIndex,
          traveled: current.dragPx,
          timer: 0,
        };
        draggingRef.current = true;
        setDragging(true);
      }

      const wheel = wheelRef.current;
      window.clearTimeout(wheel.timer);
      wheel.traveled -= delta;
      const visualDrag = clampPathCarouselDrag(
        wheel.traveled,
        wheel.startIndex,
        width,
        slideCountRef.current
      );
      writeTrackTransform(trackRef.current, wheel.startIndex, visualDrag, width);
      const revealed = visualDrag < -12
        ? wheel.startIndex + 1
        : visualDrag > 12
          ? wheel.startIndex - 1
          : wheel.startIndex;
      const nextPreview = Math.min(
        Math.max(revealed, 0),
        Math.max(slideCountRef.current - 1, 0)
      );
      if (nextPreview !== previewIndexRef.current) {
        previewIndexRef.current = nextPreview;
        setPreviewIndex(nextPreview);
      }
      wheel.timer = window.setTimeout(settleWheel, WHEEL_SETTLE_MS);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('wheel', onWheel);
      if (wheelRef.current) {
        window.clearTimeout(wheelRef.current.timer);
        wheelRef.current = null;
      }
    };
  }, [slideCount]);

  useLayoutEffect(() => {
    if (!isMobile) {
      setTrackHeight(null);
      return undefined;
    }
    // Keep the current height until the slide has finished. Resizing during the
    // ease makes the path jump vertically while it is still moving sideways.
    if (settlingRef.current) return undefined;

    const measure = () => {
      const heights = slideRefs.current.map((node) => node?.offsetHeight || 0);
      const base = heights[indexRef.current] || 0;
      const preview = draggingRef.current ? (heights[previewIndexRef.current] || 0) : 0;
      const height = Math.max(base, preview);
      setTrackHeight(height > 0 ? height : null);
    };

    measure();
    if (typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(measure);
    slideRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, [isMobile, slides, activeIndex, previewIndex, dragging, settling]);

  const endGesture = (event, cancelled) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    gestureRef.current = null;
    if (gesture.axis !== 'x') {
      if (!wheelRef.current && draggingRef.current) {
        const width = viewportRef.current?.clientWidth || 0;
        const track = trackRef.current;
        const current = dragFromTranslate(
          track ? readTranslateX(track) : 0,
          width,
          slideCount,
          indexRef.current
        );
        if (Math.abs(current.dragPx) > 1) {
          commitIndex(current.startIndex, true);
        } else {
          draggingRef.current = false;
          setDragging(false);
        }
      }
      return;
    }

    const width = viewportRef.current?.clientWidth || 0;
    const travel = cancelled
      ? 0
      : gesture.baseDrag + (event.clientX - gesture.startX);
    const idleMs = event.timeStamp - gesture.lastT;
    const velocity = cancelled || idleMs > 80 ? 0 : gesture.velocity;
    const target = resolvePathCarouselIndex({
      startIndex: gesture.startIndex,
      dragPx: travel,
      slideWidth: width,
      slideCount,
      velocityPxPerMs: velocity,
    });
    commitIndex(target, true);
  };

  const onPointerDown = (event) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (slideCount < 2) return;
    if (wheelRef.current) {
      window.clearTimeout(wheelRef.current.timer);
      wheelRef.current = null;
    }
    if (event.pointerType === 'mouse') {
      // Keep the drag from turning into a text selection, and follow the cursor
      // after it leaves the path.
      event.preventDefault();
    }
    gestureRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startIndex: indexRef.current,
      baseDrag: 0,
      axis: null,
      lastX: event.clientX,
      lastT: event.timeStamp,
      velocity: 0,
    };

    const pointerId = event.pointerId;
    const handleMove = (moveEvent) => {
      if (moveEvent.pointerId !== pointerId) return;
      onPointerMove(moveEvent);
    };
    const handleUp = (upEvent) => {
      if (upEvent.pointerId !== pointerId) return;
      stopTracking();
      endGesture(upEvent, false);
    };
    const handleCancel = (cancelEvent) => {
      if (cancelEvent.pointerId !== pointerId) return;
      stopTracking();
      endGesture(cancelEvent, true);
    };
    const stopTracking = () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleCancel);
      if (pointerWindowCleanupRef.current === stopTracking) {
        pointerWindowCleanupRef.current = null;
      }
    };
    pointerWindowCleanupRef.current?.();
    pointerWindowCleanupRef.current = stopTracking;
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleCancel);
  };

  const onPointerMove = (event) => {
    const gesture = gestureRef.current;
    if (!gesture || gesture.pointerId !== event.pointerId) return;
    const dx = event.clientX - gesture.startX;
    const dy = event.clientY - gesture.startY;

    if (!gesture.axis) {
      if (Math.abs(dx) < AXIS_LOCK_PX && Math.abs(dy) < AXIS_LOCK_PX) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        gestureRef.current = null;
        return;
      }
      const width = viewportRef.current?.clientWidth || 0;
      const track = trackRef.current;
      const current = dragFromTranslate(
        track ? readTranslateX(track) : 0,
        width,
        slideCount,
        indexRef.current
      );
      endSettle();
      const settled = Math.abs(current.dragPx) < 1;
      gesture.axis = 'x';
      gesture.startIndex = current.startIndex;
      // A settled path follows the finger from the start of the touch, including
      // the few pixels used to decide this is a horizontal swipe. An in-flight
      // animation keeps its current offset so the track does not jump.
      gesture.baseDrag = settled ? dx : current.dragPx;
      gesture.startX = event.clientX;
      draggingRef.current = true;
      setDragging(true);
      if (event.currentTarget.setPointerCapture) {
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
        } catch {
          /* The pointer can already be gone. The swipe still follows while it is down. */
        }
      }
    }

    if (gesture.axis !== 'x') return;
    if (event.cancelable) event.preventDefault();

    const dt = event.timeStamp - gesture.lastT;
    if (dt > 0) {
      const instant = (event.clientX - gesture.lastX) / dt;
      gesture.velocity = (gesture.velocity * 0.65) + (instant * 0.35);
    }
    gesture.lastX = event.clientX;
    gesture.lastT = event.timeStamp;

    const width = viewportRef.current?.clientWidth || 0;
    const fingerDx = event.clientX - gesture.startX;
    const visualDrag = clampPathCarouselDrag(
      gesture.baseDrag + fingerDx,
      gesture.startIndex,
      width,
      slideCount
    );
    writeTrackTransform(trackRef.current, gesture.startIndex, visualDrag, width);

    const revealed = visualDrag < -12
      ? gesture.startIndex + 1
      : visualDrag > 12
        ? gesture.startIndex - 1
        : gesture.startIndex;
    if (revealed !== previewIndexRef.current) setPreview(revealed);
  };

  if (!Array.isArray(slides) || slides.length === 0) return null;

  const activeSlide = slides[activeIndex] || slides[0];

  return (
    <Box
      component="section"
      aria-roledescription="carousel"
      aria-labelledby="career-path-active-title"
      sx={{ width: '100%', maxWidth: '100%', overflowX: 'hidden' }}
    >
      <Box
        role="tablist"
        aria-label={t('careerPathPlanning.overview.pathsCarousel.dots')}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
          event.preventDefault();
          const delta = event.key === 'ArrowRight' ? 1 : -1;
          commitIndex(activeIndex + delta, true);
        }}
        sx={{
          display: 'flex',
          justifyContent: 'center',
          gap: 1,
          mb: 2,
        }}
      >
        {slides.map((slide, index) => (
          <Box
            key={slide.id}
            component="button"
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-controls={`career-path-slide-${slide.id}`}
            aria-label={t('careerPathPlanning.overview.pathsCarousel.goToSlide', {
              index: index + 1,
              title: slide.title,
            })}
            title={slide.title}
            onClick={() => commitIndex(index, true)}
            sx={{
              width: index === activeIndex ? 20 : 8,
              height: 8,
              borderRadius: 4,
              border: 'none',
              p: 0,
              cursor: 'pointer',
              bgcolor: index === activeIndex ? 'primary.main' : 'action.disabledBackground',
              transition: 'width 0.2s ease, background-color 0.2s ease',
            }}
          />
        ))}
      </Box>

      <Typography
        id="career-path-active-title"
        variant="h6"
        component="h3"
        aria-live="polite"
        sx={{ fontWeight: 700, mb: 1.5, px: 0.5 }}
      >
        {activeSlide.title}
      </Typography>

      <Box
        ref={viewportRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endGesture}
        onPointerCancel={(event) => endGesture(event, true)}
        sx={{
          width: '100%',
          maxWidth: '100%',
          overflow: 'hidden',
          touchAction: 'pan-y',
          cursor: dragging ? 'grabbing' : 'grab',
          userSelect: dragging ? 'none' : 'auto',
          WebkitUserSelect: dragging ? 'none' : 'auto',
          ...(isMobile && trackHeight
            ? { height: trackHeight }
            : null),
        }}
      >
        <Box
          ref={trackRef}
          sx={{
            display: 'flex',
            alignItems: 'flex-start',
            width: '100%',
            willChange: dragging || settling ? 'transform' : 'auto',
          }}
        >
          {slides.map((slide, index) => (
            <Box
              key={slide.id}
              id={`career-path-slide-${slide.id}`}
              ref={(el) => {
                slideRefs.current[index] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={t('careerPathPlanning.overview.pathsCarousel.slide', {
                current: index + 1,
                total: slides.length,
                title: slide.title,
              })}
              aria-hidden={index !== activeIndex}
              sx={{
                flex: '0 0 auto',
                width: viewportWidth > 0 ? `${viewportWidth}px` : '100%',
                minWidth: viewportWidth > 0 ? `${viewportWidth}px` : 0,
                boxSizing: 'border-box',
              }}
            >
              {renderSlide(slide, index)}
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
