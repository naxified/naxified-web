// The preloader holds the first page back until it lifts; what plays as the page opens (the h1 rising) waits for it
// here. Resolved by Preloader once the sheet starts to lift, at once when it does not show (a later load in the same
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

// Set in sessionStorage once the preloader has lifted; a later load in the same visit never shows it.
export const PRELOAD_SEEN_KEY = "nx-pre";
// Fired on window by the preloader script as the sheet starts to lift.
export const PRELOAD_OUT_EVENT = "nx:pre-out";
// The sheet stays at least this long from the start of the page load (one turn of the mark's loader) and lifts by
// the longer time even if a picture is still loading (ms).
const MIN = 1100;
const MAX = 2600;

// The preloader runs from this inline script in <head>, not from React: on the live server the page's JavaScript
// starts some 3s after the first paint, and the sheet must not wait for it. It marks <html data-pre>: "seen" (a
// later load in the visit: the sheet never shows), then "out" once the page has loaded (but not before MIN) or at
// MAX, whichever comes first; the CSS lifts the sheet on "out" (globals.css).
export const PRELOAD_SCRIPT = `(function(){var d=document.documentElement;try{if(sessionStorage.getItem("${PRELOAD_SEEN_KEY}")){d.dataset.pre="seen";return}}catch(e){}if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;var go=function(){if(d.dataset.pre)return;d.dataset.pre="out";try{sessionStorage.setItem("${PRELOAD_SEEN_KEY}","1")}catch(e){}dispatchEvent(new Event("${PRELOAD_OUT_EVENT}"))};var at=function(ms){setTimeout(go,Math.max(0,ms-performance.now()))};at(${MAX});addEventListener("load",function(){at(${MIN})})})()`;
