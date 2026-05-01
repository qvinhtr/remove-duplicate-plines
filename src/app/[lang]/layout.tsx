import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import { getDictionary } from "@/dictionaries";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as 'en' | 'vi';
  const dict = getDictionary(lang);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://removeduplicatelines.online';

  return {
    title: dict.seo.title,
    description: dict.seo.description,
    keywords: dict.seo.keywords,
    metadataBase: new URL(baseUrl),
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || "",
    },
    icons: {
      icon: '/logo.png',
      apple: '/logo.png',
    },
    alternates: {
      canonical: `/${lang}`,
      languages: {
        'en': '/en',
        'vi': '/vi',
        'x-default': '/en',
      },
    },
    openGraph: {
      title: dict.seo.title,
      description: dict.seo.description,
      url: `/${lang}`,
      siteName: 'Remove Duplicate Lines',
      locale: lang === 'en' ? 'en_US' : 'vi_VN',
      type: 'website',
      images: [
        {
          url: '/og_image.png',
          width: 1200,
          height: 630,
          alt: 'Remove Duplicate Lines Online',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: dict.seo.title,
      description: dict.seo.description,
      images: ['/og_image.png'],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export async function generateStaticParams() {
  return [{ lang: 'en' }, { lang: 'vi' }];
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as 'en' | 'vi';
  return (
    <html lang={lang} className="dark h-full antialiased">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-full flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
