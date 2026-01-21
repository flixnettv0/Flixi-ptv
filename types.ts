export interface Plan {
  id: string;
  duration: number;
  label_ar: string;
  label_en: string;
  price: number;
  popular: boolean;
  features: string[];
}

export interface PaymentConfigType {
  publicKey: string;
  currency: string;
  plans: Plan[];
  apiEndpoints: {
    createInvoice: string;
    checkStatus: string;
  };
}

export interface NavTranslations {
  home: string;
  pricing: string;
  features: string;
  contact: string;
}

export interface HeroTranslations {
  title: string;
  subtitle: string;
  cta: string;
}

export interface PricingTranslations {
  title: string;
  month: string;
  select: string;
  popular: string;
}

export interface PaymentTranslations {
  title: string;
  email_label: string;
  mac_label: string;
  pay_now: string;
  secure_msg: string;
}

export interface StatusTranslations {
  success: string;
  pending: string;
  failed: string;
}

export interface LanguageContent {
  dir: 'rtl' | 'ltr';
  nav: NavTranslations;
  hero: HeroTranslations;
  pricing: PricingTranslations;
  payment: PaymentTranslations;
  status: StatusTranslations;
}

export interface TranslationsType {
  [key: string]: LanguageContent;
}

export interface ThemeConfig {
  primary: string;
  secondary: string;
  background: string;
  text: string;
}

export interface FeaturesConfig {
  showMacDetection: boolean;
  enableAIHelper: boolean;
  enableLiveChat: boolean;
}

export interface SupportLinks {
  whatsapp: string;
  telegram: string;
  messenger: string;
}

export interface CorsConfig {
  origins: string[];
}

export interface UIConfigType {
  theme: ThemeConfig;
  features: FeaturesConfig;
  supportLinks: SupportLinks;
  cors: CorsConfig;
}

export interface CreatePaymentPayload {
  planId: string;
  email: string;
  mac: string;
  cfToken: string;
  lang: string;
}

export interface CreatePaymentResponse {
  success: boolean;
  invoiceUrl?: string;
  orderId?: string;
  error?: string;
}

export interface ToastProps {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
  onDismiss: (id: string) => void;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}
