import React from 'react';
import { Translations } from '../config/Translations';

interface CancelPageProps {
  currentLang: string;
  dir: 'rtl' | 'ltr';
}

const CancelPage: React.FC<CancelPageProps> = ({ currentLang, dir }) => {
  const t = Translations[currentLang];

  return (
    <div className="bg-slate-900 text-white flex items-center justify-center h-screen" dir={dir}>
      <div className="text-center p-8 bg-slate-800 rounded-2xl shadow-2xl max-w-md border border-red-500/30">
        <h1 className="text-3xl font-bold mb-4 text-red-500">
          {currentLang === 'ar' ? 'تم إلغاء العملية' : 'Operation Cancelled'}
        </h1>
        <p className="text-gray-400 mb-8">
          {currentLang === 'ar'
            ? 'لم يتم خصم أي مبلغ من رصيدك. هل واجهت مشكلة؟'
            : 'No amount has been deducted from your balance. Did you encounter a problem?'}
        </p>
        <a href="/" className="text-indigo-400 hover:text-indigo-300">
          {currentLang === 'ar' ? 'حاول مرة أخرى' : 'Try again'}
        </a>
      </div>
    </div>
  );
};

export default CancelPage;
