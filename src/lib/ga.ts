/**
 * Google Analytics 4 (property "Zombie Reality Breach" in the KaMa Studios account, set up 2026-12-16).
 * Basic consent mode: nothing from Google loads and no cookie is set before the visitor agrees in the banner.
 * "Statistik" grants analytics_storage only; "Werbung und Profile" also grants the ad signals (Google Signals:
 * demographics, interests, cross-device). Revoking switches tracking off at once and deletes the _ga cookies.
 */
export const GA_ID = 'G-W1LPPDNKST';

declare global {
  interface Window { dataLayer?: unknown[] }
}

let loaded = false;
let active = false;

// gtag.js only accepts the Arguments object, not an array.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ||= []).push(arguments);
}

function consent(ads: boolean) {
  const ad = ads ? 'granted' : 'denied';
  return { analytics_storage: 'granted', ad_storage: ad, ad_user_data: ad, ad_personalization: ad };
}

function deleteGoogleCookies() {
  const host = location.hostname;
  const domains = ['', host, '.' + host, '.' + host.split('.').slice(-2).join('.')];
  for (const part of document.cookie.split(';')) {
    const name = part.split('=')[0].trim();
    if (!/^(_ga|_gid|_gat|_gcl)/.test(name)) continue;
    for (const domain of domains) document.cookie = `${name}=; Max-Age=0; path=/${domain ? '; domain=' + domain : ''}`;
  }
}

/** Brings Google Analytics in line with the stored choice. Called on load and after every change of it. */
export function syncGoogle(enabled: boolean, ads: boolean) {
  (window as unknown as Record<string, unknown>)['ga-disable-' + GA_ID] = !enabled;
  if (!enabled) {
    if (loaded) gtag('consent', 'update', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    if (active || loaded) deleteGoogleCookies();
    active = false;
    return;
  }
  active = true;
  if (!loaded) {
    loaded = true;
    gtag('consent', 'default', consent(ads));
    gtag('set', { allow_google_signals: ads, allow_ad_personalization_signals: ads });
    gtag('js', new Date());
    gtag('config', GA_ID);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(script);
  } else {
    gtag('consent', 'update', consent(ads));
    gtag('set', { allow_google_signals: ads, allow_ad_personalization_signals: ads });
  }
}

/** Mirrors one of our own analytics events into Google Analytics while it is switched on. */
export function googleEvent(name: string, params: Record<string, string | number>) {
  if (active) gtag('event', name, params);
}
