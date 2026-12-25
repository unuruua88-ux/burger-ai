import React from 'react';
import { LANGUAGES, useLang } from '../i18n';

const LanguageSwitch: React.FC = () => {
  const { lang, setLang } = useLang();

  return (
    <div role="group" aria-label="Хэл сонгох / Language" className="flex overflow-hidden rounded-lg border border-white/50 text-sm">
      {LANGUAGES.map(({ code, label, name }) => (
        <button
          key={code}
          type="button"
          lang={code}
          title={name}
          aria-pressed={lang === code}
          onClick={() => setLang(code)}
          className={`px-2 py-1 font-semibold transition-colors ${lang === code ? 'bg-white text-red-600' : 'hover:bg-white/20'}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitch;
