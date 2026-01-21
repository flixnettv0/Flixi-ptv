import React, { useEffect, useState } from 'react';
import { Translations } from '../config/Translations';

interface SuccessPageProps {
  currentLang: string;
  dir: 'rtl' | 'ltr';
}

const SuccessPage: React.FC<SuccessPageProps> = ({ currentLang, dir }) => {
  const [orderId, setOrderId] = useState<string | null>(null);
  const t = Translations[currentLang];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setOrderId(params.get('order') || null);
  }, []);

  return (
    <div className="bg-slate-900 text-white flex items-center justify-center h-screen" dir={dir}>
      <div className="text-center p-8 bg-slate-800 rounded-2xl shadow-2xl max-w-md border border-emerald-500/30">
        <div className="w-20 h-20 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/50">
          <i className="fas fa-check text-4xl text-white"></i>
        </div>
        <h1 className="text-3xl font-bold mb-4 text-white">
          {currentLang === 'ar' ? 'تم استلام طلبك!' : 'Your order has been received!'}
        </h1>
        <p className="text-gray-400 mb-8">
          {currentLang === 'ar' ? 'شكراً لاشتراكك. رقم الطلب الخاص بك هو:' : 'Thank you for your subscription. Your order ID is:'}
          <br />
          <span id="order-id" className="text-indigo-400 font-mono mt-2 block">
            {orderId || 'N/A'}
          </span>
        </p>
        <p className="text-sm text-gray-500 mb-6">
          {currentLang === 'ar'
            ? 'سنقوم بإرسال تفاصيل التفعيل إلى بريدك الإلكتروني فور تأكيد الشبكة لعملية الدفع.'
            : 'We will send the activation details to your email as soon as the network confirms the payment.'}
        </p>
        <a href="/" className="inline-block bg-indigo-600 px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition">
          {currentLang === 'ar' ? 'العودة للرئيسية' : 'Return to Home'}
        </a>
      </div>
    </div>
  );
};

export default SuccessPage;
