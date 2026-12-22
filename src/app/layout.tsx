import type { Metadata } from 'next'
import '@fontsource/young-serif'
import '@fontsource-variable/figtree'
import '@fontsource/allison'
import './globals.css'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.bioShort,
  openGraph: { title: site.title, description: site.bioShort, locale: 'pt_BR', type: 'website', images: [{ url: '/dra-bianca-bragaglia.jpg', width: 1200, height: 1500, alt: site.name }] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Physician',
    name: site.name,
    medicalSpecialty: 'Medicina Integrativa',
    identifier: site.crm,
    telephone: `+${site.whatsapp}`,
    url: site.url,
    sameAs: [site.instagram],
    logo: `${site.url}/brand/logo-dra-bianca.png`,
    image: `${site.url}/dra-bianca-bragaglia.jpg`,
  }
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
