import React, { useState, useEffect, useCallback } from 'react';
import { HeroTranslations, PricingTranslations, PaymentTranslations, Plan, ToastMessage } from '../types';
import HeroSection from '../components/HeroSection';
import PricingSection from '../components/PricingSection';
import PaymentModal from '../components/PaymentModal';
// Import PaymentConfig directly
import { PaymentConfig } from '../config/PaymentConfig';

interface HomePageProps {
  heroTranslations: HeroTranslations;
  pricingTranslations: PricingTranslations;
  paymentTranslations: PaymentTranslations;
  currentLang: string;
  addToast: (message: string, type: 'success' | 'error' | 'info') => void;
  dir: 'rtl' | 'ltr';
}

const HomePage: React.FC<HomePageProps> = ({
  heroTranslations,
  pricingTranslations,
  paymentTranslations,
  currentLang,
  addToast,
  dir,
}) => {
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [selectedPlanForPayment, setSelectedPlanForPayment] = useState<Plan | null>(null);

  const openPaymentModal = useCallback((plan: Plan) => {
    setSelectedPlanForPayment(plan);
    setIsPaymentModalOpen(true);
  }, []);

  const closePaymentModal = useCallback(() => {
    setIsPaymentModalOpen(false);
    setSelectedPlanForPayment(null);
  }, []);

  // Simple device detection, as requested in original JS
  useEffect(() => {
    if (Notification.permission === 'default') {
      Notification.requestPermission();
    }
    const detectDevice = () => {
      const ua = navigator.userAgent;
      let deviceType = 'Unknown';
      if (/Android/i.test(ua)) deviceType = 'Android';
      else if (/iPhone|iPad|iPod/i.test(ua)) deviceType = 'iOS';
      else if (/Windows/i.test(ua)) deviceType = 'Windows';
      else if (/SmartTV|Tizen|Web0S/i.test(ua)) deviceType = 'Smart TV';

      console.log('Detected Device:', deviceType);
    };
    if (Notification.permission === 'granted') {
      new Notification('Welcome to Flix-IPTV!', {
        body: 'Check out our amazing plans!',
        icon: 'https://picsum.photos/64/64', // Placeholder icon
      });
    }

    detectDevice();
  }, []);

  return (
    <>
      <HeroSection translations={heroTranslations} />
      <PricingSection
        translations={pricingTranslations}
        lang={currentLang}
        openPaymentModal={(planId) => {
          // Access PaymentConfig directly
          const plan = PaymentConfig.plans.find(
            (p: Plan) => p.id === planId,
          );
          if (plan) {
            openPaymentModal(plan);
          } else {
            addToast('Selected plan not found.', 'error');
          }
        }}
        dir={dir}
      />
      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={closePaymentModal}
        selectedPlan={selectedPlanForPayment}
        translations={paymentTranslations}
        lang={currentLang}
        addToast={addToast}
        dir={dir}
      />
    </>
  );
};

export default HomePage;