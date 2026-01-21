import React from 'react';
import { PaymentConfig } from '../config/PaymentConfig';
import { PricingTranslations } from '../types';
import PlanCard from './PlanCard';

interface PricingSectionProps {
  translations: PricingTranslations;
  lang: string;
  openPaymentModal: (planId: string) => void;
  dir: 'rtl' | 'ltr';
}

const PricingSection: React.FC<PricingSectionProps> = ({ translations, lang, openPaymentModal, dir }) => {
  return (
    <section id="pricing" className="py-20 bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 id="pricing-title" className="text-3xl font-bold text-white">
            {translations.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PaymentConfig.plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              lang={lang}
              popularText={translations.popular}
              selectText={translations.select}
              openModal={openPaymentModal}
              dir={dir}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
