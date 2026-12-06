'use client';

import type { RefObject } from 'react';
import { useCallback, useEffect, useState } from 'react';

interface ScrollControlState {
  canScrollPrev: boolean;
  canScrollNext: boolean;
}

export function useRtlScrollControls<T extends HTMLElement>(
  ref: RefObject<T | null>,
  recheckKey?: string | number,
) {
  const [state, setState] = useState<ScrollControlState>({
    canScrollPrev: false,
    canScrollNext: true,
  });

  const updateState = useCallback(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const offset = Math.abs(el.scrollLeft);

    const canScrollPrev = offset > 2;
    const canScrollNext = maxScroll - offset > 2;

    setState((prev) =>
      prev.canScrollPrev === canScrollPrev &&
      prev.canScrollNext === canScrollNext
        ? prev
        : { canScrollPrev, canScrollNext },
    );
  }, [ref]);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    const rafId = window.requestAnimationFrame(updateState);
    const observer = new ResizeObserver(updateState);

    observer.observe(el);
    el.addEventListener('scroll', updateState, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      el.removeEventListener('scroll', updateState);
    };
  }, [ref, updateState, recheckKey]);

  const scrollByStep = useCallback(
    (direction: 'prev' | 'next', minStep = 280) => {
      const el = ref.current;
      if (!el) {
        return;
      }

      const step = Math.max(minStep, el.clientWidth * 0.75);
      const delta = direction === 'next' ? -step : step;
      el.scrollBy({ left: delta, behavior: 'smooth' });
    },
    [ref],
  );

  return {
    canScrollPrev: state.canScrollPrev,
    canScrollNext: state.canScrollNext,
    scrollByStep,
  };
}