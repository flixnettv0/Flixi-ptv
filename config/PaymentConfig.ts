import { PaymentConfigType } from '../types';

/**
 * تكوين نظام الدفع والباقات
 * Payment System Configuration
 */
export const PaymentConfig: PaymentConfigType = {
  // المفتاح العام للتكامل مع الواجهة الأمامية
  publicKey: '391932a4-c329-4660-9e39-3ad79cff3f6f',

  // خيارات العملات المتاحة
  currency: 'USD',

  // تعريف الباقات
  plans: [
    {
      id: 'plan_3_months',
      duration: 3,
      label_ar: '3 أشهر',
      label_en: '3 Months',
      price: 25,
      popular: false,
      features: ['4K/UHD Quality', 'Anti-Freeze Tech', 'Free Setup'],
    },
    {
      id: 'plan_6_months',
      duration: 6,
      label_ar: '6 أشهر',
      label_en: '6 Months',
      price: 45,
      popular: true, // الباقة الأكثر مبيعاً
      features: ['4K/UHD Quality', 'Anti-Freeze Tech', 'Free Setup', 'Priority Support'],
    },
    {
      id: 'plan_12_months',
      duration: 12,
      label_ar: '12 شهراً',
      label_en: '12 Months',
      price: 70,
      popular: false,
      features: ['4K/UHD Quality', 'Anti-Freeze Tech', 'Free Setup', 'Priority Support', '2 Connections'],
    },
  ],

  // تكوين API (للاستخدام الداخلي في الواجهة)
  apiEndpoints: {
    createInvoice: '/api/create-payment',
    checkStatus: '/api/check-payment',
  },
};
