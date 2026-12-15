// The preloader holds the first page back until it lifts; what plays as the page opens (the h1 rising) waits for it
// here. Resolved by Preloader as its sheet starts to lift, at once when it does not show (a later load in the same
// visit, reduced motion), and never needed on the server.
let release: () => void = () => {};
const ready: Promise<void> =
  typeof window === "undefined"
    ? Promise.resolve()
    : new Promise<void>((resolve) => {
        release = resolve;
      });

export const pageReady = () => ready;
export const markPageReady = () => release();

// Set in sessionStorage once the preloader has shown; the root layout's inline script reads it before the first
// paint, so a later load in the same visit never flashes the sheet.
export const PRELOAD_SEEN_KEY = "nx-pre";
