import Script from "next/script";

/**
 * Hidden Google Translate widget (English/French), mounted once in the root layout. The header's
 * LanguageToggle drives it by setting the `googtrans` cookie and reloading; this component only
 * needs to exist on the page for that cookie to take effect.
 */
export function GoogleTranslate() {
  return (
    <>
      <div id="google_translate_element" aria-hidden="true" suppressHydrationWarning />
      <Script id="google-translate-init" strategy="afterInteractive">
        {`function googleTranslateElementInit(){new google.translate.TranslateElement({pageLanguage:"en",includedLanguages:"en,fr",autoDisplay:false},"google_translate_element");}`}
      </Script>
      <Script src="https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit" strategy="afterInteractive" />
    </>
  );
}
