"use client";

import { useEffect, useMemo, useRef } from "react";

/**
 * Returns a debounced version of the given callback.
 * @param callback - Function to debounce
 * @param delay - Delay in milliseconds
 */
export function useDebouncedCallback<TArgs extends unknown[]>(
  callback: (...args: TArgs) => void,
  delay: number
) {
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const debounced = useMemo(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;

    const fn = (...args: TArgs) => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        callbackRef.current(...args);
      }, delay);
    };

    const withCancel = fn as ((...args: TArgs) => void) & {
      cancel: () => void;
    };

    withCancel.cancel = () => {
      if (timer) clearTimeout(timer);
    };

    return withCancel;
  }, [delay]);

  useEffect(() => {
    return () => debounced.cancel();
  }, [debounced]);

  return debounced;
}
