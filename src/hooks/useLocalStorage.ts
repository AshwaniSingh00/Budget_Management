import { useState, useCallback, useRef, useEffect } from "react";

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((prev: T) => T)) => void] {

  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = typeof window !== 'undefined' ? localStorage.getItem(key) : null;
      // eslint-disable-next-line no-console
      console.log(`[useLocalStorage] init read ${key} =>`, item);
      return item ? JSON.parse(item) : initialValue;
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(`[useLocalStorage] failed to read ${key}`, e);
      return initialValue;
    }
  });

  // keep a ref to the latest storedValue so we can synchronously compute
  // functional updates even if the component unmounts immediately after
  const latestRef = useRef<T>(storedValue);
  useEffect(() => {
    latestRef.current = storedValue;
  }, [storedValue]);

  const setValue = useCallback((value: T | ((prev: T) => T)) => {
    // compute newValue synchronously using latestRef for functional updates
    const newValue = typeof value === 'function'
      ? (value as (prev: T) => T)(latestRef.current)
      : value;

    try {
      if (typeof window !== 'undefined') {
        const serialized = JSON.stringify(newValue);
        // eslint-disable-next-line no-console
        console.log(`[useLocalStorage] set ${key} =>`, serialized);
        localStorage.setItem(key, serialized);
      }
    } catch (e) {
      // eslint-disable-next-line no-console
      console.error(`[useLocalStorage] failed to write ${key}`, e);
    }

    // update state afterwards (async safe)
    setStoredValue(newValue);
  }, [key]);

  return [storedValue, setValue];
}