import { headers } from "next/headers";
import Script from "next/script";

// The CSP (src/middleware.ts) has no 'unsafe-inline', so every inline <Script> below must carry the
// request's nonce or the browser silently drops it (no error, script just never runs). If you add a new
// inline script here, copy the `nonce={nonce}` pattern — don't skip it.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;

/**
 * Loads GTM with Consent Mode v2 defaults set to "denied" (site serves EU and African visitors).
 * A stored choice is re-applied before the container loads. Renders nothing without NEXT_PUBLIC_GTM_ID.
 * Other platforms (Ads, Meta, LinkedIn…) are added inside GTM, never in this codebase.
 */
export async function GoogleTagManager() {
  if (!GTM_ID) return null;
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const init = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500});
try{var c=JSON.parse(localStorage.getItem('is_consent_v1')||'null');if(c){var g=function(v){return v?'granted':'denied'};gtag('consent','update',{analytics_storage:g(c.analytics),ad_storage:g(c.marketing),ad_user_data:g(c.marketing),ad_personalization:g(c.marketing)});}}catch(e){}
(function(w,d,s,l,i){w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`;
  return <Script id="gtm" strategy="afterInteractive" nonce={nonce} dangerouslySetInnerHTML={{ __html: init }} />;
}

/**
 * Loads GA4 directly (without GTM) with Consent Mode v2.
 * All consent types default to "denied"; only analytics_storage is granted on Accept.
 * Renders nothing without NEXT_PUBLIC_GA4_ID.
 */
export async function GoogleAnalytics() {
  if (!GA4_ID) return null;
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  // Consent defaults run before the gtag.js library loads.
  const consentDefaults = `
window.dataLayer=window.dataLayer||[];
function gtag(){dataLayer.push(arguments);}
gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
try{var c=JSON.parse(localStorage.getItem('is_consent_v1')||'null');if(c&&c.analytics){gtag('consent','update',{analytics_storage:'granted'});}}catch(e){}`;
  return (
    <>
      <Script id="ga4-consent" strategy="beforeInteractive" nonce={nonce} dangerouslySetInnerHTML={{ __html: consentDefaults }} />
      <Script
        id="ga4"
        src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
        strategy="afterInteractive"
        nonce={nonce}
      />
      <Script
        id="ga4-config"
        strategy="afterInteractive"
        nonce={nonce}
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA4_ID}',{send_page_view:false});`,
        }}
      />
    </>
  );
}

export function GoogleTagManagerNoScript() {
  if (!GTM_ID) return null;
  return (
    <noscript>
      <iframe
        src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
        height="0"
        width="0"
        style={{ display: "none", visibility: "hidden" }}
        title="Google Tag Manager"
      />
    </noscript>
  );
}
