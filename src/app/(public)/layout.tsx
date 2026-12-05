import './site.css'
import SiteHeader from '@/components/site/SiteHeader'
import SiteFooter from '@/components/site/SiteFooter'
import ConsentBanner from '@/components/site/ConsentBanner'
import { getGa4Id } from '@/lib/analytics-server'
import { IS_PRODUCTION } from '@/lib/site'

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const ga4Id = await getGa4Id()
  return (
    <div className="rs">
      <a href="#main" className="rs-skip">Skip to content</a>
      {!IS_PRODUCTION && (
        <p className="rs-preview-ribbon">Private preview. Not the live site, and hidden from search engines.</p>
      )}
      <SiteHeader />
      <main id="main" tabIndex={-1}>{children}</main>
      <SiteFooter />
      <ConsentBanner enabled={Boolean(ga4Id)} />
    </div>
  )
}
