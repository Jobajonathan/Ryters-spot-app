import Script from 'next/script'
import { CONSENT_KEY } from '@/lib/analytics'

/**
 * The single GA4 installation for the whole app (public site and portal).
 * Rendered by the root layout only when IS_PRODUCTION and a measurement ID
 * is configured, so local and preview traffic never reaches production reports.
 * Consent Mode defaults to denied until the visitor allows analytics.
 */
export default function Analytics({ id }: { id: string }) {
  if (!/^G-[A-Z0-9]+$/.test(id)) return null
  const init = `
window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
var c='denied';try{c=localStorage.getItem('${CONSENT_KEY}')==='granted'?'granted':'denied'}catch(e){}
gtag('consent','default',{analytics_storage:c,ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
gtag('js',new Date());
gtag('config','${id}');`
  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">{init}</Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
    </>
  )
}
