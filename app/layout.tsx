import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Chatbot from "@/components/chatbot";
import { SITE_URL } from "@/lib/site";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Roaring Brook Title & Escrow | Title Insurance & Closings in Melbourne, Brevard County & Florida",
  description:
    "Attorney-owned title insurance, title searches, examination, and real estate closings in Melbourne and Brevard County, with remote and mobile closings across Florida. Led by attorney Chris Kimler.",
  openGraph: {
    type: "website",
    siteName: "Roaring Brook Title & Escrow Agency",
    locale: "en_US",
    url: SITE_URL,
    images: [{ url: "/logo-rb-horizontal-navy.png", alt: "Roaring Brook Title & Escrow Agency" }],
  },
  twitter: { card: "summary_large_image" },
  verification: { google: "oXz_AyANcNrcO2DhcjAQO2XpE6XPqgsHKj-7ZZiFkkU" },
};

const BUSINESS_ID = `${SITE_URL}/#business`;
const CHRIS_ID = `${SITE_URL}/about#chris-kimler`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["TitleInsuranceAgency", "LocalBusiness", "ProfessionalService"],
      "@id": BUSINESS_ID,
      name: "Roaring Brook Title & Escrow Agency",
      alternateName: "Roaring Brook Title and Escrow",
      url: SITE_URL,
      logo: `${SITE_URL}/logo-rb-horizontal-navy.png`,
      image: `${SITE_URL}/logo-rb-horizontal-navy.png`,
      description:
        "Attorney-owned title insurance agency providing title searches, title examination, owner's and lender's title insurance, and real estate closings in Melbourne, Brevard County, and throughout Florida.",
      founder: { "@id": CHRIS_ID },
      employee: { "@id": CHRIS_ID },
      telephone: "+1-321-498-0135",
      email: "chris@kimlerlaw.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1900 South Harbor City Boulevard, Suite 200",
        addressLocality: "Melbourne",
        addressRegion: "FL",
        postalCode: "32901",
        addressCountry: "US",
      },
      areaServed: [
        { "@type": "State", name: "Florida" },
        { "@type": "AdministrativeArea", name: "Brevard County, FL" },
        ...[
          "Melbourne",
          "Palm Bay",
          "Cocoa Beach",
          "Satellite Beach",
          "Indialantic",
          "Viera",
          "Suntree",
          "Rockledge",
          "Titusville",
          "Merritt Island",
        ].map((name) => ({ "@type": "City", name: `${name}, FL` })),
      ],
      knowsAbout: [
        "Title insurance",
        "Owner's title insurance",
        "Lender's title insurance",
        "Title search",
        "Title examination",
        "Real estate closings",
        "Escrow",
        "Florida real estate",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Title and closing services",
        itemListElement: [
          "Title insurance",
          "Title search",
          "Title examination",
          "Residential real estate closings",
          "Commercial real estate closings",
          "Refinance closings",
          "Remote and mobile closings",
        ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
      },
    },
    {
      "@type": "Person",
      "@id": CHRIS_ID,
      name: "Christopher R. Kimler",
      honorificSuffix: "Esq.",
      jobTitle: "Attorney and Title Agent",
      url: `${SITE_URL}/about`,
      image: `${SITE_URL}/chris-kimler.jpg`,
      worksFor: { "@id": BUSINESS_ID },
      knowsAbout: ["Real property law", "Title insurance", "Probate", "Trusts"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Roaring Brook Title & Escrow Agency",
      publisher: { "@id": BUSINESS_ID },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} scroll-smooth`}
    >
      <body className="font-sans antialiased">
        {/* Film-grain texture overlay */}
        <div className="grain-overlay" aria-hidden="true" />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <Chatbot />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <script src="https://www.google.com/recaptcha/api.js?render=6Le1-4ItAAAAADafk3549bl24rTRVN9V8a0q4kGo" async defer />
      </body>
    </html>
  );
}
