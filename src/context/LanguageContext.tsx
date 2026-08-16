'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'da' | 'ps';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isRTL: boolean;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.portfolio': 'Portfolio',
    'nav.about': 'About',
    'nav.process': 'Process',
    'nav.pricing': 'Pricing',
    'nav.blog': 'Blog',
    'nav.contact': 'Contact',
    'nav.cta': 'Let\'s Talk',
    'hero.badge': 'Available for New Projects',
    'hero.title': 'Designing Digital Experiences',
    'hero.highlight': 'That Grow Your Business',
    'hero.description': 'We create high-performance websites, software, brands, digital campaigns and creative experiences that help ambitious businesses stand out and grow.',
    'hero.cta1': 'Start a Project',
    'hero.cta2': 'View Our Work',
    'trusted.title': 'Technology We Work With',
    'stats.projects': 'Projects Delivered',
    'stats.clients': 'Happy Clients',
    'stats.services': 'Digital Services',
    'stats.years': 'Years Experience',
    'portfolio.title': 'Featured Work',
    'portfolio.subtitle': 'A selection of digital experiences we\'ve created for modern businesses.',
    'portfolio.view': 'View All Projects',
  },
  da: {
    'nav.home': 'خانه',
    'nav.services': 'خدمات',
    'nav.portfolio': 'نمونه کار',
    'nav.about': 'درباره',
    'nav.process': 'فرآیند',
    'nav.pricing': 'قیمت',
    'nav.blog': 'بلاگ',
    'nav.contact': 'تماس',
    'nav.cta': 'بیایید صحبت کنیم',
    'hero.badge': 'برای پروژه های جدید در دسترس',
    'hero.title': 'طراحی تجارب دیجیتال',
    'hero.highlight': 'که کسب و کار شما را رشد می دهند',
    'hero.description': 'ما وب سایت های عملکردی بالا، نرم افزار، برند، کمپین های دیجیتال و تجارب خلاقانه ای ایجاد می کنیم که به کسب و کارهای پر جنب و جوش کمک می کند تا متمایز شوند و رشد کنند.',
    'hero.cta1': 'شروع یک پروژه',
    'hero.cta2': 'نمونه کارهای ما را ببینید',
    'trusted.title': 'تکنولوژی هایی که ما با آن کار می کنیم',
    'stats.projects': 'پروژه های تحویل شده',
    'stats.clients': 'کلاینت های خوشحال',
    'stats.services': 'خدمات دیجیتال',
    'stats.years': 'سال های تجربه',
    'portfolio.title': 'کارهای برجسته',
    'portfolio.subtitle': 'انتخابی از تجارب دیجیتالی که برای کسب و کارهای مدرن ایجاد کرده ایم.',
    'portfolio.view': 'مشاهده تمام پروژه ها',
  },
  ps: {
    'nav.home': 'کور',
    'nav.services': 'خدمات',
    'nav.portfolio': 'نمونه کار',
    'nav.about': 'په اړه',
    'nav.process': 'پروسه',
    'nav.pricing': 'قيمت',
    'nav.blog': 'بلاگ',
    'nav.contact': 'اتصال',
    'nav.cta': 'راځي خبرې وکړو',
    'hero.badge': 'د نوو پروژو لپاره دستیار',
    'hero.title': 'ډیجیټل تجربو ډيزاين',
    'hero.highlight': 'چې ستاسو کسب تجارت وده کوي',
    'hero.description': 'موږ د لوړ کارکردونکي ویب سایتونه، سافتویر، برندونه، ډیجیټل کمپاینونه او خلاقانه تجربې رامینځته کوو چې د جوړو کسب و کاري مؤسسې سره مرسته کوي چې توپیر ولري او وده کړي.',
    'hero.cta1': 'پروژه شروع کړئ',
    'hero.cta2': 'زما کارونه وګورئ',
    'trusted.title': 'ټکنالوژی چې موږ یې سره کار کوو',
    'stats.projects': 'ترسره شوي پروژې',
    'stats.clients': 'خوشحال کلاینټ',
    'stats.services': 'ډیجیټل خدمات',
    'stats.years': 'د تجربې کالونه',
    'portfolio.title': 'برخې کام',
    'portfolio.subtitle': 'د ډیجیټل تجربو انتخاب چې موږ د جدید کسب و کاري لپاره رامینځته کړه.',
    'portfolio.view': 'تمام پروژې وګورئ',
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>('en');
  const [isRTL, setIsRTL] = useState(false);

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language | null;
    if (savedLanguage && ['en', 'da', 'ps'].includes(savedLanguage)) {
      setLanguage(savedLanguage);
      setIsRTL(savedLanguage !== 'en');
      document.documentElement.dir = savedLanguage !== 'en' ? 'rtl' : 'ltr';
    }
  }, []);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    setIsRTL(lang !== 'en');
    localStorage.setItem('language', lang);
    document.documentElement.dir = lang !== 'en' ? 'rtl' : 'ltr';
  };

  const t = (key: string): string => {
    return translations[language][key] || translations.en[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, isRTL, t }}>
      {children}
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
