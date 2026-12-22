import { useEffect, useState } from "react";

// Gives back the value only after it stops changing for 300 ms
export function useDebounce(value: string, delay = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay); // start timer
    return () => clearTimeout(timer); // cleanup: cancel the old timer
  }, [value, delay]); // run again when value changes

  return debounced;
}
