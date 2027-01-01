import { readPreference, savePreference } from './utils/storage.js';

// New Year party: confetti at midnight on 1 January, or on a visitor's first visit during
// those 24 hours, on their own clock,
// once per visitor per year, then the new year drawn in zeros and ones, and a fresh build of the page.
// Open the page with ?party to preview it at any time.
const MINUTE = 60_000, DAY = 86_400_000;
const PARTY_DAYS = 1; // 1 January only: 24 hours from midnight.

// Milliseconds until the party for this visitor; 0 means now. `lastYear` is the last year celebrated.
export function partyDelay(now, lastYear = 0) {
  const year = now.getFullYear();
  if (now < new Date(year, 0, 1 + PARTY_DAYS) && lastYear !== year) return 0;
  return new Date(year + 1, 0, 1) - now;
}

// The confetti code is only downloaded when a party is near.
const load = () => import('./confetti.js');
const pageReady = async () => {
  while (document.querySelector('.build-stage, .build-pending')) await new Promise(done => setTimeout(done, 150));
};
async function celebrate(year, rebuild) {
  try { const [{ celebrateYear }] = await Promise.all([load(), pageReady()]); await celebrateYear(year, rebuild); } catch { /* Offline: no party. */ }
}

export function initializeNewYear(rebuild) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (new URLSearchParams(location.search).has('party')) celebrate(new Date(Date.now() + 31 * DAY).getFullYear(), rebuild);
  let timer = 0, lastYear = 0;
  function check() {
    clearTimeout(timer);
    // Another tab may have celebrated already.
    lastYear = Math.max(lastYear, Number(readPreference('party', 0)) || 0);
    const now = new Date(), delay = partyDelay(now, lastYear);
    if (delay === 0) {
      // A hidden tab waits: the visitor sees it when they come back to it.
      if (document.hidden) return;
      lastYear = now.getFullYear(); savePreference('party', String(lastYear));
      // Without storage the visit cannot be remembered, so only midnight counts; otherwise every page load would repeat it.
      if (readPreference('party', '') === String(lastYear) || now - new Date(lastYear, 0, 1) < MINUTE) celebrate(lastYear, rebuild);
    } else if (delay <= MINUTE) load().catch(() => {});
    // Wake up a minute early to download, then exactly at midnight. Browsers cap long timers, so re-check daily.
    const next = partyDelay(new Date(), lastYear);
    timer = setTimeout(check, Math.min(next > MINUTE ? next - MINUTE + 1 : next, DAY));
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  check();
}
