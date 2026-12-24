import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { vazir } from "@/app/Fonts";

import "./globals.css";
import AnalyticsTracker from "@/components/analytics/AnalyticsTracker";
import Header from "@/components/module/header/Header";
import Footer from "@/components/module/footer/Footer";
import FloatingCallBar from "@/components/module/FloatingCallBar";

export const metadata: Metadata = {
  metadataBase: new URL("https://toloozendegi.ir"),

  title: {
    default: "کمپ ترک اعتیاد طلوع زندگی | مرکز درمان و بازتوانی در تهران",
    template: "%s | طلوع زندگی",
  },

  description:
    "کمپ ترک اعتیاد طلوع زندگی در استان تهران؛ پذیرش شبانه‌روزی و ۲۴ ساعته مراجعان آقا و خانم، مشاوره رایگان ترک اعتیاد، سم‌زدایی اصولی انواع مواد صنعتی و سنتی با دسترسی سریع از اسلامشهر، جنوب و غرب تهران.",

  keywords: [
    "کمپ ترک اعتیاد تهران",
    "کمپ ترک اعتیاد در اسلامشهر",
    "کمپ ترک اعتیاد جنوب تهران",
    "کمپ ترک اعتیاد غرب تهران",
    "کمپ ترک اعتیاد اتوبان سعیدی",
    "کمپ ترک اعتیاد جاده ساوه",
    "کمپ ترک اعتیاد بهارستان",
    "کمپ چهاردانگه",
    "کمپ رایگان",
    "کمپ ترک اعتیاد رایگان",
    "کمپ ترک ترک اعتیاد رایگان",
    "کمپ رایگان تهران",
    "کمپ رایگان چهاردانگه",
    "مشاوره رایگان ترک اعتیاد",
    "پذیرش بیمار اعتیاد شبانه‌روزی / ۲۴ ساعته",
    "ترک متادون چند روز طول میکشد",
    "بهترین روش ترک شیشه در کمپ",
    "ترک قرص ب۲ (بوپرنورفین)",
    "ترک گل و ماریجوانا بدون بازگشت",
    "علائم خماری تریاک و شیره",
    "ترک مواد مخدر",
    "ترک ماده مخدر گل",
    "کمپ طلوع زندگی",
  ],

  authors: [{ name: "طلوع زندگی" }],
  creator: "طلوع زندگی",
  publisher: "طلوع زندگی",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "طلوع زندگی",
    title: "کمپ ترک اعتیاد طلوع زندگی | تهران",
    description:
      "مرکز درمان و بازتوانی وابستگی به انواع مواد مخدر با پذیرش ۲۴ ساعته و مشاوره رایگان در تهران.",
    url: "https://toloozendegi.ir",
    images: [
      {
        url: "/image/banner1.webp",
        width: 1200,
        height: 630,
        alt: "کمپ ترک اعتیاد طلوع زندگی تهران",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "کمپ ترک اعتیاد طلوع زندگی",
    description: "مرکز درمان و بازتوانی طلوع زندگی در استان تهران.",
    images: ["/image/banner1.webp"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://toloozendegi.ir/#organization",

  name: "طلوع زندگی",
  url: "https://toloozendegi.ir/",

  logo: {
    "@type": "ImageObject",
    url: "https://toloozendegi.ir/image/logo.webp",
  },

  description:
    "کمپ ترک اعتیاد و مرکز درمان و بازتوانی وابستگی به مواد با ارائه خدمات حمایتی، مشاوره‌ای و برنامه‌های بازتوانی شبانه‌روزی.",

  telephone: ["+989122268806"],

  email: "info@toloozendegi.com",

  address: {
    "@type": "PostalAddress",
    addressRegion: "تهران",
    addressLocality: "چهاردانگه",
    addressCountry: "IR",
  },

  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+989122268806",
      contactType: "customer service",
      availableLanguage: ["fa"],
    },
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://toloozendegi.ir/#website",

  url: "https://toloozendegi.ir/",
  name: "طلوع زندگی",

  description:
    "وب‌سایت رسمی طلوع زندگی؛ مرکز درمان و بازتوانی وابستگی به مواد.",

  publisher: {
    "@id": "https://toloozendegi.ir/#organization",
  },

  inLanguage: "fa-IR",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" className={vazir.variable}>
      <body>
        <AnalyticsTracker />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteSchema),
          }}
        />

        <Header />

        {children}

        <Footer />
        <FloatingCallBar />
        <GoogleAnalytics gaId="G-ZSNJ9R3L2V" />
      </body>
    </html>
  );
}
