const base = 'https://modernprojects.sa'
export const orgSchema = {
  '@context': 'https://schema.org', '@type': 'Organization',
  name: 'Modern Specialties for Projects', alternateName: 'MSP', url: base, logo: base + '/logo.png',
  foundingDate: '2024', email: 'info@modernprojects.sa', telephone: '+966549953399', areaServed: 'SA',
  description: 'Saudi lighting solutions and project supply company: architectural and decorative lighting, technical support, supply and installation.',
  address: ['Riyadh', 'Jeddah', 'Dammam'].map(c => ({ '@type': 'PostalAddress', addressLocality: c, addressCountry: 'SA' })),
}
export const breadcrumb = items => ({ '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n[0], item: base + n[1] })) })
