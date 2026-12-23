import { useCallback, useEffect, useRef, useState } from 'react';

interface UseHorizontalGalleryOptions {
  itemCount: number;
  disabled?: boolean;
}

export function useHorizontalGallery({ itemCount, disabled = false }: UseHorizontalGalleryOptions) {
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

  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startScrollLeft: 0,
    lastDragEndTime: 0,
    activeIndex: 0,
  });

  const updateMetrics = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const max = Math.max(0, el.scrollWidth - el.clientWidth);
    const scrollLeft = el.scrollLeft;
    const rawProgress = max > 0 ? Math.max(0, Math.min(1, scrollLeft / max)) : 0;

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
    let closestIndex = 0;

    if (scrollLeft >= max - 12 && cards.length > 0) {
      closestIndex = cards.length - 1;
    } else if (scrollLeft > 12 && cards.length > 0) {
      const viewportAnchor = el.getBoundingClientRect().left + el.clientWidth * 0.35;
      let closestDist = Number.POSITIVE_INFINITY;
      cards.forEach((card, idx) => {
        const rect = card.getBoundingClientRect();
        const dist = Math.abs(rect.left + rect.width * 0.5 - viewportAnchor);
        if (dist < closestDist) {
          closestDist = dist;
          closestIndex = idx;
        }
      });
    }

    if (dragRef.current.activeIndex !== closestIndex) {
      dragRef.current.activeIndex = closestIndex;
      setActiveIndex(closestIndex);
    }
  }, [itemCount]);

  useEffect(() => {
    if (!trackEl) return;
    dragRef.current.activeIndex = 0;
    setActiveIndex(0);
    trackEl.scrollLeft = 0;
    updateMetrics();
  }, [itemCount, trackEl, updateMetrics]);

  useEffect(() => {
    if (!trackEl || disabled) return;

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return;
      const target = e.target as Node | null;
      if (window.innerWidth < 768 && target && !trackEl.contains(target)) return;
      if (trackEl.scrollWidth <= trackEl.clientWidth) return;

      const scale = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? trackEl.clientWidth * 0.8 : 1;
      const delta = (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * scale;
      if (Math.abs(delta) < 0.5) return;

      e.preventDefault();
      trackEl.scrollLeft += delta;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if ((e.target as HTMLElement | null)?.closest('a[href]')) return;
      dragRef.current.active = true;
      dragRef.current.moved = false;
      dragRef.current.startX = e.clientX;
      dragRef.current.startScrollLeft = trackEl.scrollLeft;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d.active) return;
      const dx = e.clientX - d.startX;
      if (!d.moved && Math.abs(dx) > 6) {
        d.moved = true;
        setIsDragging(true);
      }
      if (d.moved) {
        e.preventDefault();
        trackEl.scrollLeft = d.startScrollLeft - dx;
      }
    };

    const handlePointerUp = () => {
      const d = dragRef.current;
      if (!d.active) return;
      d.active = false;
      if (d.moved) {
        d.lastDragEndTime = performance.now();
        setIsDragging(false);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: false });
    trackEl.addEventListener('scroll', updateMetrics, { passive: true });
    trackEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove, { passive: false });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    window.addEventListener('resize', updateMetrics, { passive: true });

    return () => {
      window.removeEventListener('wheel', handleWheel);
      trackEl.removeEventListener('scroll', updateMetrics);
      trackEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('resize', updateMetrics);
    };
  }, [disabled, trackEl, updateMetrics]);

  const scrollByStep = useCallback((direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-gallery-card]'));
    if (cards.length === 0) return;

    const nextIdx = Math.max(0, Math.min(cards.length - 1, dragRef.current.activeIndex + direction));
    const paddingLeft = Number.parseFloat(window.getComputedStyle(el).paddingLeft) || 20;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollTo({
      left: Math.max(0, cards[nextIdx].offsetLeft - paddingLeft),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, []);

  const shouldSuppressClick = useCallback(
    () => performance.now() - dragRef.current.lastDragEndTime < 140,
    []
  );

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
