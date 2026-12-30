import { Space_Grotesk, Instrument_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SITE_CONFIG } from "@/lib/constants";
import Script from "next/script";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: { canonical: "/" },
  icons: {
    icon: "/divo-logo.jpg?v=2",
    shortcut: "/divo-logo.jpg?v=2",
    apple: "/divo-logo.jpg?v=2",
  },
  title: "Divo | Web Development & Digital Marketing Agency in Navi Mumbai & India",
  description:
    "Divo is a digital marketing & web development agency in Mumbai & Navi Mumbai building high-converting Next.js websites, SEO, and Google Ads.",
  keywords: [
    "digital marketing agency",
    "digital marketing agency in Navi Mumbai",
    "web development company Navi Mumbai",
    "SEO agency Navi Mumbai",
    "digital marketing agency in Indore",
    "web development company Madhya Pradesh",
    "Pan India digital marketing agency",
    "AI SEO platform development",
    "digital marketing agency in India",
    "website design for interior designers Mumbai",
    "b2b ecommerce development company India",
    "digital marketing for academies Navi Mumbai",
    "export company website design Mumbai",
    "digital marketing agency in Mumbai",
    "web development company Mumbai",
    "SEO optimization services",
    "Google Ads management India",
    "social media marketing agency",
    "branding and UI UX design",
    "Next.js website development",
  ],
  authors: [{ name: "Divo" }],
  creator: "Divo",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://divo.co.in",
    siteName: "Divo",
    title: "Divo | Digital Marketing & Web Development Agency",
    description:
      "We create powerful digital experiences that generate leads, increase sales, and build strong brands.",
    images: [
      {
        url: "/divo-logo.jpg",
        width: 1024,
        height: 683,
        alt: "Divo - Digital Marketing & Web Development Agency",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Divo | Digital Marketing Agency",
    description:
      "We create powerful digital experiences that generate leads, increase sales, and build strong brands.",
    images: ["/divo-logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        name: "Divo",
        url: SITE_CONFIG.url,
        logo: `${SITE_CONFIG.url}/divo-logo.jpg`,
        image: `${SITE_CONFIG.url}/divo-logo.jpg`,
        description:
          "Digital marketing and web development agency in Mumbai helping businesses grow through high-converting websites, SEO, Google Ads, and branding.",
        telephone: "+91-87670-67884",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Mumbai",
          addressRegion: "Maharashtra",
          addressCountry: "IN",
        },
        areaServed: [
          { "@type": "City", name: "Mumbai" },
          { "@type": "City", name: "Navi Mumbai" },
          { "@type": "City", name: "Indore" },
          { "@type": "State", name: "Maharashtra" },
          { "@type": "State", name: "Madhya Pradesh" },
          { "@type": "Country", name: "India" },
        ],
        knowsAbout: [
          "Web Development",
          "Search Engine Optimization",
          "Google Ads",
          "Social Media Marketing",
          "Branding",
          "Content Marketing",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-87670-67884",
          contactType: "customer service",
          availableLanguage: ["English", "Hindi"],
        },
      },
      {
        "@type": "WebSite",
        name: "Divo",
        url: SITE_CONFIG.url,
      },
    ],
  };

  return (
    <html lang="en" className={`${instrumentSans.variable} ${spaceGrotesk.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased font-sans bg-[var(--canvas)] text-[var(--text)]">
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <Analytics />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-948X1VDD6J" strategy="afterInteractive" />
        <Script id="divo-google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-948X1VDD6J');
        `}</Script>
      </body>
    </html>
  );
}
