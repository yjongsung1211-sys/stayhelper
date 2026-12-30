import React from 'react';

interface ToolJsonLdProps {
  name: string;
  description: string;
  url: string;
  category?: string;
}

export default function ToolJsonLd({
  name,
  description,
  url,
  category = 'LifestyleApplication',
}: ToolJsonLdProps) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    description,
    url,
    applicationCategory: category,
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
