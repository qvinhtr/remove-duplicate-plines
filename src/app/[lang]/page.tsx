import DuplicateRemover from "@/components/DuplicateRemover";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { getDictionary } from "@/dictionaries";

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const resolvedParams = await params;
  const lang = resolvedParams.lang as 'en' | 'vi';
  const dict = getDictionary(lang);

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://removeduplicatelines.online';
  const url = `${baseUrl}/${lang}`;

  const jsonLdSoftware = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: dict.seo.title,
    description: dict.seo.description,
    url: url,
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };

  const jsonLdFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: dict.faq.q1,
        acceptedAnswer: {
          '@type': 'Answer',
          text: dict.faq.a1,
        },
      },
      {
        '@type': 'Question',
        name: dict.faq.q2,
        acceptedAnswer: {
          '@type': 'Answer',
          text: dict.faq.a2,
        },
      },
      {
        '@type': 'Question',
        name: dict.faq.q3,
        acceptedAnswer: {
          '@type': 'Answer',
          text: dict.faq.a3,
        },
      },
      {
        '@type': 'Question',
        name: dict.faq.q4,
        acceptedAnswer: {
          '@type': 'Answer',
          text: dict.faq.a4,
        },
      },
    ],
  };

  return (
    <main className="min-h-screen pb-20 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSoftware) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdFaq) }}
      />
      <LanguageSwitcher currentLang={lang} />

      {/* Hero Section */}
      <div className="bg-gradient-to-b from-indigo-50/50 to-slate-50 dark:from-slate-900 dark:to-slate-950 pt-16 pb-12 px-4 sm:px-6 lg:px-8 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto text-center mt-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
            {dict.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            {dict.hero.subtitle}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <DuplicateRemover dict={dict.remover} />
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{dict.faq.title}</h2>
        </div>
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-all hover:shadow-md">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{dict.faq.q1}</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {dict.faq.a1}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-all hover:shadow-md">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{dict.faq.q2}</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {dict.faq.a2}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-all hover:shadow-md">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{dict.faq.q3}</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {dict.faq.a3}
            </p>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 transition-all hover:shadow-md">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{dict.faq.q4}</h3>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {dict.faq.a4}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
