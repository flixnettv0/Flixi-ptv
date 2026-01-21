import React, { useState, useEffect, useCallback } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { Translations } from './config/Translations';
import HomePage from './pages/HomePage';
import SuccessPage from './pages/SuccessPage';
import CancelPage from './pages/CancelPage';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import { ToastMessage } from './types';

const App: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<string>(() => {
    return localStorage.getItem('flix_lang') || 'ar';
  });
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((message: string, type: 'success' | 'error' | 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prevToasts) => [...prevToasts, { id, message, type }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prevToasts) => prevToasts.filter((toast) => toast.id !== id));
  }, []);

  const setLanguage = useCallback((lang: string) => {
    if (Translations[lang]) {
      setCurrentLang(lang);
      localStorage.setItem('flix_lang', lang);
      document.documentElement.lang = lang;
      document.documentElement.dir = Translations[lang].dir;
    }
  }, []);

  useEffect(() => {
    // Set initial language on mount
    setLanguage(currentLang);
  }, [currentLang, setLanguage]);

  const currentTranslations = Translations[currentLang];
  const dir = currentTranslations.dir;

  return (
    <Router>
      <Navbar
        currentLang={currentLang}
        setLanguage={setLanguage}
        translations={currentTranslations.nav}
        dir={dir}
      />
      <main className="min-h-screen">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                heroTranslations={currentTranslations.hero}
                pricingTranslations={currentTranslations.pricing}
                paymentTranslations={currentTranslations.payment}
                currentLang={currentLang}
                addToast={addToast}
                dir={dir}
              />
            }
          />
          <Route path="/success.html" element={<SuccessPage currentLang={currentLang} dir={dir} />} />
          <Route path="/cancel.html" element={<CancelPage currentLang={currentLang} dir={dir} />} />
        </Routes>
      </main>
      <div id="toast-container" className={`fixed ${dir === 'rtl' ? 'left-4' : 'right-4'} bottom-4 z-[1000]`}>
        {toasts.map((toast) => (
          <Toast key={toast.id} {...toast} onDismiss={dismissToast} />
        ))}
      </div>
    </Router>
  );
};

export default App;
