"use client";

import { useEffect, useCallback } from "react";

type KeyMap = Record<string, () => void>;

export function useKeyboard(keyMap: KeyMap, enabled = true) {
  const stableHandler = useCallback(
    (e: KeyboardEvent) => {
      const fn = keyMap[e.key];
      if (fn) fn();
    },
    [keyMap]
  );

  useEffect(() => {
    if (!enabled) return;
    document.addEventListener("keydown", stableHandler);
    return () => document.removeEventListener("keydown", stableHandler);
  }, [stableHandler, enabled]);
}
