import { UIConfigType } from '../types';

/**
 * إعدادات واجهة المستخدم العامة
 */
export const UIConfig: UIConfigType = {
  theme: {
    primary: '#4f46e5',
    secondary: '#10b981',
    background: '#0f172a',
    text: '#f1f5f9',
  },
  features: {
    showMacDetection: true,
    enableAIHelper: true,
    enableLiveChat: true,
  },
  supportLinks: {
    whatsapp: 'https://wa.me/1234567890',
    telegram: 'https://t.me/flixiptv_support',
    messenger: 'https://m.me/flixiptv',
  },
  // قائمة القنوات المسموح بها لـ CORS إذا لزم الأمر
  cors: {
    origins: ['https://flix-iptv.pages.dev', 'http://localhost:8787'],
  },
};
