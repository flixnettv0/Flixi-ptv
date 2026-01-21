import React from 'react';
import { Translations } from '../config/Translations';
import { NavTranslations } from '../types';
import { useLocation } from 'react-router-dom';

interface NavbarProps {
  currentLang: string;
  setLanguage: (lang: string) => void;
  translations: NavTranslations;
  dir: 'rtl' | 'ltr';
}

const Navbar: React.FC<NavbarProps> = ({ currentLang, setLanguage, translations, dir }) => {
  const location = useLocation();

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setLanguage(e.target.value);
  };

  const navLinks = [
    { name: translations.home, path: '#' },
    { name: translations.pricing, path: '#pricing' },
    // Add other links if needed
  ];

  return (
    <nav className="fixed w-full z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <span className="text-2xl font-bold text-indigo-500">
              Flix<span className="text-white">IPTV</span>
            </span>
          </div>
          <div className="hidden md:block">
            <div className={`ml-10 flex items-baseline ${dir === 'rtl' ? 'space-x-reverse space-x-4' : 'space-x-4'}`}>
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  className={`
                    text-gray-300 hover:bg-slate-700 hover:text-white
                    px-3 py-2 rounded-md text-sm font-medium
                    ${location.hash === link.path ? 'bg-indigo-600' : ''}
                  `}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
          <div className="relative">
            <select
              id="lang-selector"
              value={currentLang}
              onChange={handleLanguageChange}
              className="bg-slate-800 border border-slate-600 rounded px-2 py-1 text-sm focus:outline-none focus:border-indigo-500"
            >
              {Object.keys(Translations).map((langKey) => (
                <option key={langKey} value={langKey}>
                  {langKey === 'ar'
                    ? 'العربية'
                    : langKey === 'en'
                    ? 'English'
                    : langKey === 'fr'
                    ? 'Français'
                    : langKey === 'es'
                    ? 'Español'
                    : langKey === 'he'
                    ? 'עברית'
                    : langKey}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
