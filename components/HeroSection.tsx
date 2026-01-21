import React from 'react';
import { HeroTranslations } from '../types';

interface HeroSectionProps {
  translations: HeroTranslations;
}

const HeroSection: React.FC<HeroSectionProps> = ({ translations }) => {
  return (
    <header className="relative pt-32 pb-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1
          id="hero-title"
          className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-emerald-400"
        >
          {translations.title}
        </h1>
        <p id="hero-subtitle" className="mt-4 text-xl text-gray-300 max-w-2xl mx-auto">
          {translations.subtitle}
        </p>
        <div className="mt-10">
          <a
            href="#pricing"
            id="hero-cta"
            className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-all transform hover:scale-105"
          >
            {translations.cta}
          </a>
        </div>
      </div>
      {/* Animated Background Element */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600 rounded-full filter blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600 rounded-full filter blur-[100px]"></div>
      </div>
    </header>
  );
};

export default HeroSection;
