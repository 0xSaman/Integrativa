import type { Metadata } from 'next'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/inter'
import './globals.css'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.bioShort,
  openGraph: { title: site.title, description: site.bioShort, locale: 'pt_BR', type: 'website' },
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
