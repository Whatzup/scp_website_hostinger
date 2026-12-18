import React, { useState, useCallback } from 'react';

export function useSwipeIndex(totalItems: number) {
  const [scrollIdx, setScrollIdx] = useState(0);

  const handleScroll = useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const { scrollLeft, clientWidth } = e.currentTarget;
      if (clientWidth > 0 && totalItems > 0) {
        const nextIdx = Math.round(scrollLeft / (clientWidth * 0.8));
        setScrollIdx(Math.min(totalItems - 1, Math.max(0, nextIdx)));
      }
    },
    [totalItems]
  );

  return { scrollIdx, handleScroll };
}
