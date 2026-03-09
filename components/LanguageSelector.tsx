'use client';

import { useRouter, usePathname } from 'next/navigation';
import { locales, localeNames, type Locale } from '@/lib/i18n';

interface LanguageSelectorProps {
  onClose?: () => void;
}

export default function LanguageSelector({ onClose }: LanguageSelectorProps) {
  const router = useRouter();
  const pathname = usePathname();

  const changeLanguage = (locale: Locale) => {
    // Remove the current locale from the path if it exists
    const pathWithoutLocale = pathname.replace(/^\/(en|es|fr|de|it|pt|nl|ru|zh|ja|ko|ar|hi|ur|tr|id|th|vi|pl|sv)/, '');
    
    // Add the new locale to the path
    const newPath = `/${locale}${pathWithoutLocale || ''}`;
    
    router.push(newPath);
    if (onClose) onClose();
  };

  return (
    <div className="bg-white text-gray-800 rounded-lg shadow-xl p-4 max-h-96 overflow-y-auto w-64">
      <h3 className="font-bold mb-2 text-primary">Select Language</h3>
      <div className="space-y-1">
        {locales.map((locale) => (
          <button
            key={locale}
            onClick={() => changeLanguage(locale)}
            className="block w-full text-left px-3 py-2 hover:bg-light rounded transition"
          >
            {localeNames[locale]}
          </button>
        ))}
      </div>
    </div>
  );
}
