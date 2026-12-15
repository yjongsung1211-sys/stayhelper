import type { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.weddinghelper.love"),
  alternates: {
    canonical: "https://www.weddinghelper.love",
  },
  title: "WeddingHelper — Luxury Destination Weddings & Invitations",
  description:
    "Curated luxury destination wedding photography, couture bridal styling, and bespoke mobile wedding invitations. 12 global romantic themes & 240 master scenes.",
  keywords: [
    "WeddingHelper",
    "Luxury Weddings",
    "Destination Wedding",
    "Bridal Couture",
    "Mobile Wedding Invitation",
    "Paris Wedding",
    "Amalfi Wedding",
    "Kyoto Wedding",
    "Santorini Wedding"
  ],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "WeddingHelper · Where Forever Begins | Curated Luxury Weddings",
    description:
      "Curated luxury destination wedding photography & bespoke mobile wedding invitations.",
    url: "https://www.weddinghelper.love",
    siteName: "WeddingHelper",
    images: [
      {
        url: "/images/weddings/amalfi-cliff.jpg",
        width: 1200,
        height: 630,
        alt: "WeddingHelper Luxury Destination Wedding Editorial",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "WeddingHelper · Where Forever Begins | Curated Luxury Weddings",
    description:
      "Curated luxury destination wedding photography & bespoke mobile wedding invitations.",
    images: ["/images/weddings/amalfi-cliff.jpg"],
  },
};

const weddingJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "WeddingHelper",
  url: "https://www.weddinghelper.love",
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Web",
  description: "AI destination wedding photoshoots and bespoke luxury mobile wedding invitations.",
};

export default function WeddingHelperLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(weddingJsonLd) }}
      />
      {children}
    </div>
  );
}
