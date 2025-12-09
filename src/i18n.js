import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// استيراد مباشر لملفات الترجمة
import enTranslation from './locales/en.json';
import arTranslation from './locales/ar.json';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: enTranslation // تأكد إن الاسم هنا يطابق الـ import فوق
      },
      ar: {
        translation: arTranslation
      }
    },
    fallbackLng: 'en', // لو معرفش يجيب اللغة، يرجع للإنجليزي
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: false // دي مهمة عشان تمنع أخطاء التحميل
    }
  });

export default i18n;