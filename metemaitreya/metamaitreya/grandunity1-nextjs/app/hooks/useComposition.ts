import { useCallback, useRef } from 'react';

export function useComposition<
  T extends HTMLInputElement | HTMLTextAreaElement = HTMLInputElement
>(options: {
  onKeyDown?: (e: React.KeyboardEvent<T>) => void;
  onCompositionStart?: (e: React.CompositionEvent<T>) => void;
  onCompositionEnd?: (e: React.CompositionEvent<T>) => void;
} = {}) {
  const isComposingRef = useRef(false);

  const handleCompositionStart = useCallback((e: React.CompositionEvent<T>) => {
    isComposingRef.current = true;
    options.onCompositionStart?.(e);
  }, [options.onCompositionStart]);

  const handleCompositionEnd = useCallback((e: React.CompositionEvent<T>) => {
    isComposingRef.current = false;
    options.onCompositionEnd?.(e);
  }, [options.onCompositionEnd]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent<T>) => {
    const isComposing = isComposingRef.current;
    if (e.key === 'Enter' && isComposing) {
      return;
    }
    options.onKeyDown?.(e);
  }, [options.onKeyDown]);

  return {
    onCompositionStart: handleCompositionStart,
    onCompositionEnd: handleCompositionEnd,
    onKeyDown: handleKeyDown,
  };
}