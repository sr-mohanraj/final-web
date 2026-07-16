import Script from "next/script";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

// Renders nothing unless NEXT_PUBLIC_GA_ID is set - no placeholder tracking ID
// ships to production. Set the env var once a real GA4 property exists.
export function Analytics() {
  if (!GA_ID) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
