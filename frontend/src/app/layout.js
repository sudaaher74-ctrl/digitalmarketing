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
  title: "Divo | Digital Marketing & Web Development Agency",
  description:
    "We help businesses grow through powerful digital marketing strategies, high-converting websites, SEO optimization, Google Ads, and branding solutions. Get a free consultation today.",
  keywords: [
    "digital marketing agency",
    "web development",
    "SEO optimization",
    "Google Ads management",
    "social media marketing",
    "branding",
    "website design",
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
        width: 6144,
        height: 4096,
        alt: "Divo - Digital Marketing Agency",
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
    "@type": "Organization",
    name: "Divo",
    url: "https://divo.co.in",
    description:
      "Digital marketing and web development agency helping businesses grow through powerful digital experiences.",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-87670-67884",
      contactType: "customer service",
      availableLanguage: ["English", "Hindi"],
    },
    logo: `${SITE_CONFIG.url}/divo-logo.jpg`,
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
