import { useSyncExternalStore } from "react";

const MOBILE_QUERY = "(max-width: 767px)";

// Tells React when the screen crosses the mobile size.
function subscribe(onChange: () => void) {
  const screen = window.matchMedia(MOBILE_QUERY);
  screen.addEventListener("change", onChange);
  return () => screen.removeEventListener("change", onChange);
}

export function useIsMobile() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false // the server has no screen, so start with desktop
  );
}
