import HomePageClient from '@/components/HomePageClient';

export default function HomePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'ADVIKS Softech',
    image: 'https://adviks-softech.vercel.app/logo.png',
    url: 'https://adviks-softech.vercel.app',
    telephone: '+919370750263',
    priceRange: '₹₹₹',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Pune',
      addressRegion: 'Maharashtra',
      addressCountry: 'India',
    },
    description:
      'ADVIKS Softech delivers enterprise business software, custom digital platforms, smart automation, and high-ROI performance marketing in India.',
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '48',
    },
    sameAs: [
      'https://www.linkedin.com/company/adviks-software-solutions/posts/?feedView=all',
      'https://www.instagram.com/adviks_softech/',
    ],
  };

  return (
    <>
      {/* Technical SEO: Structured JSON-LD Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageClient />
    </>
  );
}
