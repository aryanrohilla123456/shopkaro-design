import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'fa' | 'ps';

interface Translations {
  [key: string]: {
    en: string;
    fa: string;
    ps: string;
  };
}

const translations: Translations = {
  appName: {
    en: 'AZIZAR',
    fa: 'عزیزار',
    ps: 'عزیزار'
  },
  home: {
    en: 'Home',
    fa: 'خانه',
    ps: 'کور'
  },
  categories: {
    en: 'Categories',
    fa: 'دسته‌بندی‌ها',
    ps: 'کټګورۍ'
  },
  messages: {
    en: 'Messages',
    fa: 'پیام‌ها',
    ps: 'پیغامونه'
  },
  profile: {
    en: 'Profile',
    fa: 'پروفایل',
    ps: 'پروفایل'
  },
  sellNow: {
    en: 'Sell Now',
    fa: 'فروش کنید',
    ps: 'اوس وپلورئ'
  },
  search: {
    en: 'Search products...',
    fa: 'جستجوی محصولات...',
    ps: 'محصولات ولټوئ...'
  },
  login: {
    en: 'Login',
    fa: 'ورود',
    ps: 'ننوتل'
  },
  register: {
    en: 'Register',
    fa: 'ثبت نام',
    ps: 'راجستر'
  },
  logout: {
    en: 'Logout',
    fa: 'خروج',
    ps: 'وتل'
  },
  featuredProducts: {
    en: 'Featured Products',
    fa: 'محصولات ویژه',
    ps: 'ځانګړي محصولات'
  },
  newArrivals: {
    en: 'New Arrivals',
    fa: 'تازه واردها',
    ps: 'نوي راغلي'
  },
  viewAll: {
    en: 'View All',
    fa: 'مشاهده همه',
    ps: 'ټول وګورئ'
  },
  price: {
    en: 'Price',
    fa: 'قیمت',
    ps: 'قیمت'
  },
  condition: {
    en: 'Condition',
    fa: 'وضعیت',
    ps: 'حالت'
  },
  new: {
    en: 'New',
    fa: 'نو',
    ps: 'نوی'
  },
  used: {
    en: 'Used',
    fa: 'استفاده شده',
    ps: 'کارول شوی'
  },
  location: {
    en: 'Location',
    fa: 'موقعیت',
    ps: 'ځای'
  },
  contactSeller: {
    en: 'Contact Seller',
    fa: 'تماس با فروشنده',
    ps: 'پلورونکي سره اړیکه'
  },
  admin: {
    en: 'Admin Dashboard',
    fa: 'پنل مدیریت',
    ps: 'اداري ډشبورډ'
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const isRTL = language === 'fa' || language === 'ps';

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      <div dir={isRTL ? 'rtl' : 'ltr'}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
