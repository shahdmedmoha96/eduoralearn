import { useTranslation } from 'react-i18next';

/** L('English', 'عربي') picks the current language. */
export function useLang() {
  const { i18n } = useTranslation();
  const ar = i18n.language === 'ar';
  const toggle = () => {
    const next = ar ? 'en' : 'ar';
    try { localStorage.setItem('lms.lang', next); } catch { /* private mode */ }
    window.location.reload(); // restores the original strings cleanly
  };
  return { ar, toggle, L: (en, arabic) => (ar ? arabic : en) };
}
