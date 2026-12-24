import { buildMetadata } from '@/lib/seo'
import { siteCopy } from '@/lib/site'
import ServicesPage from '@/services/app/page/services'

export const metadata = buildMetadata({ title: siteCopy.nav.services, path: '/services' })

export default function Page() {
  return <ServicesPage />
}
