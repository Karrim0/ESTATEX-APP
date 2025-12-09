import { createContext, useContext, useState, useMemo, useCallback } from 'react';

// ============================================
// 1. CURRENCY CONTEXT (للعملة)
// ============================================
const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
  const [currency, setCurrency] = useState(() => {
    return localStorage.getItem('currency') || 'USD';
  });

  const handleSetCurrency = useCallback((newCurrency) => {
    setCurrency(newCurrency);
    localStorage.setItem('currency', newCurrency);
  }, []);

  const value = useMemo(() => ({
    currency,
    setCurrency: handleSetCurrency
  }), [currency, handleSetCurrency]);

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
};

// ✅ Hook للوصول للعملة
export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return context;
};

// ============================================
// 2. FORMAT CONTEXT (للتنسيق)
// ============================================
const FormatContext = createContext();

export const FormatProvider = ({ children }) => {
  const { currency } = useCurrency();

  // تنسيق الأسعار حسب العملة
  const formatPrice = useCallback((price) => {
    if (!price && price !== 0) return 'N/A';

    const rates = {
      USD: { symbol: '$', rate: 1, locale: 'en-US' },
      EUR: { symbol: '€', rate: 0.92, locale: 'de-DE' },
      GBP: { symbol: '£', rate: 0.79, locale: 'en-GB' },
      EGP: { symbol: 'EGP', rate: 30.9, locale: 'ar-EG' },
      SAR: { symbol: 'SAR', rate: 3.75, locale: 'ar-SA' },
      AED: { symbol: 'AED', rate: 3.67, locale: 'ar-AE' },
    };

    const currencyData = rates[currency] || rates.USD;
    const convertedPrice = price * currencyData.rate;

    try {
      return new Intl.NumberFormat(currencyData.locale, {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      }).format(convertedPrice);
    } catch (error) {
      // Fallback if currency formatting fails
      return `${currencyData.symbol}${convertedPrice.toLocaleString()}`;
    }
  }, [currency]);

  // تنسيق التواريخ
  const formatDate = useCallback((date) => {
    if (!date) return 'N/A';
    try {
      return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }).format(new Date(date));
    } catch (error) {
      return date;
    }
  }, []);

  // تنسيق الأرقام
  const formatNumber = useCallback((number) => {
    if (!number && number !== 0) return 'N/A';
    try {
      return new Intl.NumberFormat('en-US').format(number);
    } catch (error) {
      return number;
    }
  }, []);

  const value = useMemo(() => ({
    formatPrice,
    formatDate,
    formatNumber,
  }), [formatPrice, formatDate, formatNumber]);

  return (
    <FormatContext.Provider value={value}>
      {children}
    </FormatContext.Provider>
  );
};

// ✅ Hook للوصول لوظائف التنسيق
export const useFormat = () => {
  const context = useContext(FormatContext);
  if (!context) {
    throw new Error('useFormat must be used within FormatProvider');
  }
  return context;
};

// ============================================
// 3. APP PROVIDER (المزود الرئيسي)
// ============================================
export const AppProvider = ({ children }) => {
  return (
    <CurrencyProvider>
      <FormatProvider>
        {children}
      </FormatProvider>
    </CurrencyProvider>
  );
};

// ============================================
// 4. LEGACY SUPPORT (للتوافق مع الكود القديم)
// ============================================
// إذا كان عندك كود قديم يستخدم useAppContext
export const useAppContext = () => {
  const currencyContext = useCurrency();
  const formatContext = useFormat();
  
  return {
    ...currencyContext,
    ...formatContext,
  };
};

// Default export
export default AppProvider;