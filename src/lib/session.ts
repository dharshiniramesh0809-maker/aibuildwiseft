import { useCallback, useEffect, useState } from "react";

/** Value kept in sessionStorage: cleared when the browser tab closes. */
export function useSessionValue<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      // ignore unreadable storage
    }
    setReady(true);
  }, [key]);

  const update = useCallback(
    (next: T) => {
      setValue(next);
      try {
        sessionStorage.setItem(key, JSON.stringify(next));
      } catch {
        // ignore full or blocked storage
      }
    },
    [key],
  );

  return [value, update, ready] as const;
}

export const SESSION_KEY = "buildwise.session";
export interface DemoSession {
  email: string;
}

export function clearDemoSession() {
  try {
    for (const key of Object.keys(sessionStorage)) {
      if (key.startsWith("buildwise.")) sessionStorage.removeItem(key);
    }
  } catch {
    // ignore
  }
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}
