"use client";

import { useRouter, usePathname } from 'next/navigation';

export default function LanguageSwitcher({ currentLang }: { currentLang: 'en' | 'vi' }) {
  const router = useRouter();
  const pathname = usePathname();

  const switchLanguage = (newLang: 'en' | 'vi') => {
    // If the path is /en or /vi, replace it with the new language
    if (!pathname) return;
    const segments = pathname.split('/');
    if (segments.length > 1 && (segments[1] === 'en' || segments[1] === 'vi')) {
      segments[1] = newLang;
    }
    router.push(segments.join('/') || '/');
  };

  return (
    <div className="absolute top-4 right-4 flex space-x-2">
      <button
        onClick={() => switchLanguage('en')}
        className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${
          currentLang === 'en'
            ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300'
            : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
        }`}
      >
        EN
      </button>
      <button
        onClick={() => switchLanguage('vi')}
        className={`px-3 py-1 text-sm font-medium rounded-full transition-colors ${
          currentLang === 'vi'
            ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300'
            : 'text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
        }`}
      >
        VI
      </button>
    </div>
  );
}
