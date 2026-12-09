import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** false durante o render no servidor e na hidratação; true depois, no navegador. */
export function useIsClient() {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
}
