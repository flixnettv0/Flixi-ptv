import React from 'react';
import { Plan } from '../types';

interface PlanCardProps {
  plan: Plan;
  lang: string;
  popularText: string;
  selectText: string;
  openModal: (planId: string) => void;
  dir: 'rtl' | 'ltr';
}

const PlanCard: React.FC<PlanCardProps> = ({ plan, lang, popularText, selectText, openModal, dir }) => {
  const planLabel = lang === 'ar' ? plan.label_ar : plan.label_en;
  const featuresHtml = plan.features.map((f) => (
    <li key={f} className="flex items-center text-gray-300 mb-2">
      <i className={`fas fa-check text-emerald-400 ${dir === 'rtl' ? 'ml-2' : 'mr-2'}`}></i> {f}
    </li>
  ));

  return (
    <div
      className={`
        relative bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col
        transition-transform duration-300 ease-in-out hover:translate-y-[-5px] hover:shadow-lg
        ${plan.popular ? 'border-2 border-secondary' : ''}
      `}
    >
      {plan.popular && (
        <div
          className={`
            absolute top-4 ${dir === 'rtl' ? 'left-4' : 'right-4'}
            bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full
          `}
        >
          {popularText}
        </div>
      )}
      <h3 className="text-2xl font-bold text-white mb-2">{planLabel}</h3>
      <div className="text-4xl font-bold text-indigo-400 mb-6">${plan.price}</div>
      <ul className="mb-8 flex-grow">{featuresHtml}</ul>
      <button
        onClick={() => openModal(plan.id)}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors"
      >
        {selectText}
      </button>
    </div>
  );
};

export default PlanCard;
