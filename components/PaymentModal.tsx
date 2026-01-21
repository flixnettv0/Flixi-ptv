import React, { useState, useEffect } from 'react';
import { PaymentConfig } from '../config/PaymentConfig';
import { Plan, PaymentTranslations, CreatePaymentPayload } from '../types';
import { createPayment } from '../services/paymentService';

declare global {
  interface Window {
    turnstile: {
      reset: (widgetId: string) => void;
      render: (element: HTMLElement | string, options: { sitekey: string; theme?: 'light' | 'dark' }) => string;
    };
  }
}

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: Plan | null;
  translations: PaymentTranslations;
  lang: string;
  addToast: (message: string, type: 'success' | 'error' | 'info') => void;
  dir: 'rtl' | 'ltr';
}

const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  selectedPlan,
  translations,
  lang,
  addToast,
  dir,
}) => {
  const [email, setEmail] = useState<string>('');
  const [macAddress, setMacAddress] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [turnstileWidgetId, setTurnstileWidgetId] = useState<string | null>(null);

  const cfTurnstileRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'; // Prevent scrolling background
      if (cfTurnstileRef.current && window.turnstile && !turnstileWidgetId) {
        // Render Turnstile widget when modal opens and it's not already rendered
        const widgetId = window.turnstile.render(cfTurnstileRef.current, {
          sitekey: '0x4AAAAAAA...', // Replace with your actual sitekey
          theme: 'dark',
        });
        setTurnstileWidgetId(widgetId);
      } else if (turnstileWidgetId && window.turnstile) {
        // Reset if already rendered
        window.turnstile.reset(turnstileWidgetId);
      }
    } else {
      document.body.style.overflow = 'auto'; // Restore scrolling
      if (turnstileWidgetId && window.turnstile) {
        window.turnstile.reset(turnstileWidgetId); // Reset on close as well
      }
      setEmail(''); // Clear form on close
      setMacAddress('');
    }

    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, turnstileWidgetId]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedPlan) return;

    setIsSubmitting(true);
    const formData = new FormData(e.currentTarget);
    const cfToken = formData.get('cf-turnstile-response') as string;

    const payload: CreatePaymentPayload = {
      planId: selectedPlan.id,
      email: email,
      mac: macAddress,
      cfToken: cfToken,
      lang: lang,
    };

    const result = await createPayment(payload);

    if (result.success && result.invoiceUrl) {
      addToast('Redirecting to payment page...', 'info');
      window.location.href = result.invoiceUrl;
    } else {
      addToast(result.error || 'Payment initialization failed. Please try again.', 'error');
      setIsSubmitting(false);
      if (turnstileWidgetId && window.turnstile) {
        window.turnstile.reset(turnstileWidgetId);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="payment-modal"
      className="fixed inset-0 z-50 overflow-y-auto"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        {/* Background overlay */}
        <div
          className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity"
          aria-hidden="true"
          onClick={onClose}
        ></div>

        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">
          &#8203;
        </span>

        <div className="inline-block align-bottom bg-slate-800 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full border border-slate-700">
          <div className="px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="sm:flex sm:items-start">
              <div
                className={`mt-3 text-center sm:mt-0 sm:w-full ${dir === 'rtl' ? 'sm:mr-4 sm:text-right' : 'sm:ml-4 sm:text-left'}`}
              >
                <h3 className="text-lg leading-6 font-medium text-white mb-4" id="modal-title">
                  {translations.title}
                </h3>

                {/* Payment Form */}
                <form id="payment-form" className="space-y-4" onSubmit={handleSubmit}>
                  <input type="hidden" id="selected-plan-id" value={selectedPlan?.id || ''} />

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                      {translations.email_label}
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="mac-address" className="block text-sm font-medium text-gray-300 mb-1">
                      {translations.mac_label}
                    </label>
                    <input
                      type="text"
                      id="mac-address"
                      value={macAddress}
                      onChange={(e) => setMacAddress(e.target.value)}
                      placeholder="00:1A:2B:..."
                      className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Cloudflare Turnstile Widget */}
                  <div ref={cfTurnstileRef} className="cf-turnstile mt-4" data-sitekey="0x4AAAAAAA..." data-theme="dark"></div>

                  <div className="mt-4 bg-slate-900 p-3 rounded border border-slate-600">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-400">Total:</span>
                      <span id="checkout-price" className="text-xl font-bold text-emerald-400">
                        ${selectedPlan?.price.toFixed(2) || '0.00'}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`mt-5 sm:mt-4 flex ${dir === 'rtl' ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}
                  >
                    <button
                      type="submit"
                      id="btn-pay"
                      disabled={isSubmitting}
                      className={`
                        w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2
                        bg-indigo-600 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none
                        ${dir === 'rtl' ? 'sm:mr-3' : 'sm:ml-3'} sm:w-auto sm:text-sm
                        relative overflow-hidden
                      `}
                    >
                      {isSubmitting ? (
                        <>
                          <i className="fas fa-spinner fa-spin mr-2"></i> Processing...
                        </>
                      ) : (
                        <>
                          <i className={`fas fa-lock ${dir === 'rtl' ? 'ml-2' : 'mr-2'}`}></i> {translations.pay_now}
                        </>
                      )}
                      {/* Shine effect for the button */}
                      {!isSubmitting && (
                        <span className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shine"></span>
                      )}
                    </button>
                    <button
                      type="button"
                      id="btn-cancel"
                      onClick={onClose}
                      disabled={isSubmitting}
                      className="mt-3 w-full inline-flex justify-center rounded-md border border-slate-600 shadow-sm px-4 py-2 bg-transparent text-base font-medium text-gray-300 hover:bg-slate-700 focus:outline-none sm:mt-0 sm:w-auto sm:text-sm"
                    >
                      {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;
