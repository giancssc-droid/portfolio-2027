import { useCallback, useEffect, useRef, useState } from 'react';

interface UseHorizontalGalleryOptions {
  itemCount: number;
  disabled?: boolean;
}

export function useHorizontalGallery({ itemCount, disabled = false }: UseHorizontalGalleryOptions) {
  // Callback ref state guarantees listeners ALWAYS attach when the element mounts
  // (including after AnimatePresence view switches).
  const [trackEl, setTrackEl] = useState<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const setTrackRef = useCallback((node: HTMLDivElement | null) => {
    trackRef.current = node;
    setTrackEl(node);
  }, []);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(itemCount > 1);

  const stateRef = useRef({
    currentX: 0,
    targetX: 0,
    rafId: 0,
    lastTime: 0,
    isPointerDown: false,
    hasDragged: false,
    lastDragEndTime: 0,
    startClientX: 0,
    lastClientX: 0,
    lastPointerTime: 0,
    velocity: 0,
    activeIndex: 0,
  });

  const getMaxScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el) return 0;
    return Math.max(0, el.scrollWidth - el.clientWidth);
  }, []);

  const clampX = useCallback(
    (x: number) => {
      const max = getMaxScroll();
      return Math.max(0, Math.min(max, x));
    },
    [getMaxScroll]
  );

  const updateVisualMetrics = useCallback(
    (scrollLeft: number) => {
      const el = trackRef.current;
      if (!el) return;

      const max = Math.max(1, el.scrollWidth - el.clientWidth);
      const rawProgress = Math.max(0, Math.min(1, scrollLeft / max));

      if (progressBarRef.current) {
        const minBar = itemCount > 0 ? 1 / itemCount : 0.1;
        const barScale = minBar + rawProgress * (1 - minBar);
        progressBarRef.current.style.transform = `scaleX(${barScale.toFixed(4)})`;
      }

      const nextCanPrev = scrollLeft > 8;
      const nextCanNext = scrollLeft < max - 8;
      setCanPrev((prev) => (prev === nextCanPrev ? prev : nextCanPrev));
      setCanNext((prev) => (prev === nextCanNext ? prev : nextCanNext));

      const cards = el.querySelectorAll<HTMLElement>('[data-gallery-card]');
      const viewportRect = el.getBoundingClientRect();
      const viewportCenter = viewportRect.left + viewportRect.width * 0.35;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      let closestIndex = 0;
      let closestDist = Number.POSITIVE_INFINITY;

      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.left + rect.width * 0.5;
        const dist = Math.abs(cardCenter - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIndex = idx;
        }

        if (!reducedMotion) {
          const parallaxImg = card.querySelector<HTMLElement>('[data-parallax-img]');
          if (parallaxImg) {
            const norm = Math.max(
              -1,
              Math.min(
                1,
                (cardCenter - (viewportRect.left + viewportRect.width * 0.5)) / viewportRect.width
              )
            );
            const shiftPx = norm * -9;
            parallaxImg.style.setProperty('--parallax-x', `${shiftPx.toFixed(2)}px`);
          }
        }
      });

      if (scrollLeft <= 12) {
        closestIndex = 0;
      } else if (scrollLeft >= max - 12 && cards.length > 0) {
        closestIndex = cards.length - 1;
      }

      if (stateRef.current.activeIndex !== closestIndex) {
        stateRef.current.activeIndex = closestIndex;
        setActiveIndex(closestIndex);
      }
    },
    [itemCount]
  );

  const startLoop = useCallback(() => {
    const s = stateRef.current;
    if (s.rafId) return;
    s.lastTime = performance.now();

    const step = (now: number) => {
      const el = trackRef.current;
      if (!el) {
        s.rafId = 0;
        return;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - s.lastTime) / 1000));
      s.lastTime = now;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const stiffness = s.isPointerDown ? 26 : 10.5;
      const factor = reducedMotion ? 1 : 1 - Math.exp(-stiffness * dt);

      const diff = s.targetX - s.currentX;
      if (Math.abs(diff) < 0.35 && !s.isPointerDown) {
        s.currentX = s.targetX;
        el.scrollLeft = s.currentX;
        updateVisualMetrics(s.currentX);
        s.rafId = 0;
        return;
      }

      s.currentX += diff * factor;
      el.scrollLeft = s.currentX;
      updateVisualMetrics(s.currentX);

      s.rafId = window.requestAnimationFrame(step);
    };

    s.rafId = window.requestAnimationFrame(step);
  }, [updateVisualMetrics]);

  // Reset cleanly whenever filtered list changes or track mounts
  useEffect(() => {
    if (!trackEl) return;
    const s = stateRef.current;
    s.targetX = 0;
    s.currentX = 0;
    s.activeIndex = 0;
    setActiveIndex(0);
    trackEl.scrollLeft = 0;
    const id = window.requestAnimationFrame(() => updateVisualMetrics(0));
    return () => window.cancelAnimationFrame(id);
  }, [itemCount, trackEl, updateVisualMetrics]);

  // Attach wheel (on window so scrolling anywhere over the gallery view works) + pointer drag
  useEffect(() => {
    if (!trackEl || disabled) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return; // keep browser pinch-zoom intact

      // On narrow mobile viewports allow normal vertical scrolling when cursor isn't inside track
      const target = e.target as Node | null;
      if (window.innerWidth < 768 && target && !trackEl.contains(target)) return;

      const max = getMaxScroll();
      if (max <= 0) return;

      const unitScale = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? trackEl.clientWidth * 0.8 : 1;
      const primaryDelta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX * unitScale : e.deltaY * unitScale;

      if (Math.abs(primaryDelta) < 0.5) return;

      e.preventDefault();
      const s = stateRef.current;
      if (!s.rafId) {
        s.currentX = trackEl.scrollLeft;
        s.targetX = trackEl.scrollLeft;
      }
      s.targetX = clampX(s.targetX + primaryDelta * 1.2);
      startLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target?.closest('a[href]')) return;

      const s = stateRef.current;
      s.isPointerDown = true;
      s.hasDragged = false;
      s.startClientX = e.clientX;
      s.lastClientX = e.clientX;
      s.lastPointerTime = performance.now();
      s.velocity = 0;
      if (!s.rafId) {
        s.currentX = trackEl.scrollLeft;
        s.targetX = trackEl.scrollLeft;
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const s = stateRef.current;
      if (!s.isPointerDown) return;

      const totalMove = Math.abs(e.clientX - s.startClientX);
      if (!s.hasDragged && totalMove > 6) {
        s.hasDragged = true;
        setIsDragging(true);
      }

      if (s.hasDragged) {
        e.preventDefault();
        const now = performance.now();
        const dt = Math.max(1, now - s.lastPointerTime);
        const dx = e.clientX - s.lastClientX;
        const instantVel = dx / dt;
        s.velocity = s.velocity * 0.55 + instantVel * 0.45;
        s.lastClientX = e.clientX;
        s.lastPointerTime = now;

        s.targetX = clampX(s.targetX - dx * 1.15);
        startLoop();
      }
    };

    const handlePointerUp = () => {
      const s = stateRef.current;
      if (!s.isPointerDown) return;

      s.isPointerDown = false;
      if (s.hasDragged) {
        s.lastDragEndTime = performance.now();
        setIsDragging(false);
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!reducedMotion && Math.abs(s.velocity) > 0.08) {
          s.targetX = clampX(s.targetX - s.velocity * 320);
          startLoop();
        }
      }
    };

    const handleNativeScroll = () => {
      const s = stateRef.current;
      if (!s.rafId) {
        s.currentX = trackEl.scrollLeft;
        s.targetX = trackEl.scrollLeft;
        updateVisualMetrics(trackEl.scrollLeft);
      }
    };

    const handleResize = () => {
      const s = stateRef.current;
      s.targetX = clampX(s.targetX);
      s.currentX = clampX(s.currentX);
      updateVisualMetrics(trackEl.scrollLeft);
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    trackEl.addEventListener('pointerdown', handlePointerDown);
    trackEl.addEventListener('scroll', handleNativeScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: false });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      trackEl.removeEventListener('pointerdown', handlePointerDown);
      trackEl.removeEventListener('scroll', handleNativeScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      if (stateRef.current.rafId) {
        window.cancelAnimationFrame(stateRef.current.rafId);
        stateRef.current.rafId = 0;
      }
    };
  }, [clampX, disabled, getMaxScroll, startLoop, trackEl, updateVisualMetrics]);

  const scrollByStep = useCallback(
    (direction: -1 | 1) => {
      const el = trackRef.current;
      if (!el) return;
      const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-gallery-card]'));
      if (cards.length === 0) return;

      const s = stateRef.current;
      if (!s.rafId) {
        s.currentX = el.scrollLeft;
        s.targetX = el.scrollLeft;
      }

      const nextIdx = Math.max(0, Math.min(cards.length - 1, s.activeIndex + direction));
      const targetCard = cards[nextIdx];
      const paddingLeft = Number.parseFloat(window.getComputedStyle(el).paddingLeft) || 20;
      s.targetX = clampX(targetCard.offsetLeft - paddingLeft);
      startLoop();
    },
    [clampX, startLoop]
  );

  const shouldSuppressClick = useCallback(() => {
    return performance.now() - stateRef.current.lastDragEndTime < 140;
  }, []);

  return {
    setTrackRef,
    progressBarRef,
    activeIndex,
    isDragging,
    canPrev,
    canNext,
    scrollByStep,
    shouldSuppressClick,
  };
}
