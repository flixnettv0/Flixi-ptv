import { CreatePaymentPayload, CreatePaymentResponse } from '../types';
import { PaymentConfig } from '../config/PaymentConfig';

export const createPayment = async (
  payload: CreatePaymentPayload,
): Promise<CreatePaymentResponse> => {
  try {
    const response = await fetch(PaymentConfig.apiEndpoints.createInvoice, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return { success: false, error: errorData.error || 'Failed to create payment' };
    }

    const result: CreatePaymentResponse = await response.json();
    return result;
  } catch (error: unknown) {
    console.error('Payment Service Error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An unknown error occurred.',
    };
  }
};
