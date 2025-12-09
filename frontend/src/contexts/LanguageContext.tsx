import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'hi';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.dashboard': 'Dashboard',
    'nav.registration': 'Registration',
    'nav.schemes': 'Schemes',
    'nav.ubic': 'UBIC Card',
    'nav.documents': 'Documents',
    'nav.support': 'Support',
    'nav.zones': 'MSME Vikas Kendra',
    'nav.infrastructure': 'Infrastructure',
    'nav.training': 'Training',
    'nav.compliance': 'Compliance',
    'nav.credit': 'Credit Marketplace',
    'nav.exim': 'Export/Import',
    'nav.community': 'Community',
    'nav.logout': 'Logout',
    
    // Common
    'common.save': 'Save',
    'common.submit': 'Submit',
    'common.cancel': 'Cancel',
    'common.next': 'Next',
    'common.previous': 'Previous',
    'common.loading': 'Loading...',
    'common.error': 'Error',
    'common.success': 'Success',
    'common.book': 'Book',
    'common.enroll': 'Enroll',
    'common.apply': 'Apply',
    'common.view': 'View',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.search': 'Search',
    'common.filter': 'Filter',
    
    // Authentication
    'auth.login': 'Login',
    'auth.loginType': 'Login Type',
    'auth.aadhaar': 'Aadhaar',
    'auth.pan': 'PAN',
    'auth.udyam': 'UDYAM',
    'auth.gstin': 'GSTIN',
    'auth.identifier': 'Identifier',
    'auth.otp': 'OTP',
    'auth.sendOtp': 'Send OTP',
    'auth.verifyOtp': 'Verify OTP',
    
    // Registration
    'reg.title': 'MSME Registration Form',
    'reg.step1': 'Aadhaar Verification',
    'reg.step2': 'PAN Verification',
    'reg.step3': 'Personal Details',
    'reg.step4': 'Enterprise Details',
    'reg.step5': 'Bank Details',
    'reg.step6': 'Business Details',
    'reg.step7': 'License Registration',
    
    // Dashboard
    'dash.welcome': 'Welcome to One Nation, One Portal',
    'dash.metrics': 'Key Metrics',
    'dash.registrations': 'Total Registrations',
    'dash.licenses': 'Active Licenses',
    'dash.pending': 'Pending Approvals',
    'dash.compliance': 'Compliance Score',
    
    // Smart Zones
    'zone.title': 'Smart Industrial Zones',
    'zone.myZone': 'My Zone',
    'zone.services': 'Zone Services',
    'zone.infrastructure': 'Infrastructure',
    'zone.training': 'Training Programs',
    'zone.community': 'Community',
    
    // Infrastructure
    'infra.title': 'Infrastructure Booking',
    'infra.available': 'Available',
    'infra.booked': 'Booked',
    'infra.myBookings': 'My Bookings',
    
    // Training
    'training.title': 'Training Programs',
    'training.upcoming': 'Upcoming Sessions',
    'training.enrolled': 'My Enrollments',
    'training.completed': 'Completed',
    
    // Compliance
    'compliance.title': 'Compliance Tracker',
    'compliance.upcoming': 'Upcoming Deadlines',
    'compliance.overdue': 'Overdue Items',
    'compliance.completed': 'Completed',
    
    // Credit
    'credit.title': 'Credit Marketplace',
    'credit.offers': 'Loan Offers',
    'credit.applications': 'My Applications',
    'credit.compare': 'Compare Offers',
    
    // Chatbot
    'chat.title': 'MSME Assistant',
    'chat.placeholder': 'Ask me anything about MSME services...',
    'chat.voiceInput': 'Voice Input',
    'chat.listening': 'Listening...'
  },
  hi: {
    // Navigation
    'nav.home': 'होम',
    'nav.dashboard': 'डैशबोर्ड',
    'nav.registration': 'पंजीकरण',
    'nav.schemes': 'योजनाएं',
    'nav.ubic': 'यूबिक कार्ड',
    'nav.documents': 'दस्तावेज़',
    'nav.support': 'सहायता',
    'nav.zones': 'स्मार्ट जोन',
    'nav.infrastructure': 'इंफ्रास्ट्रक्चर',
    'nav.training': 'प्रशिक्षण',
    'nav.compliance': 'अनुपालन',
    'nav.credit': 'क्रेडिट मार्केटप्लेस',
    'nav.exim': 'निर्यात/आयात',
    'nav.community': 'समुदाय',
    'nav.logout': 'लॉगआउट',
    
    // Common
    'common.save': 'सहेजें',
    'common.submit': 'जमा करें',
    'common.cancel': 'रद्द करें',
    'common.next': 'अगला',
    'common.previous': 'पिछला',
    'common.loading': 'लोड हो रहा है...',
    'common.error': 'त्रुटि',
    'common.success': 'सफलता',
    'common.book': 'बुक करें',
    'common.enroll': 'नामांकन',
    'common.apply': 'आवेदन करें',
    'common.view': 'देखें',
    'common.edit': 'संपादित करें',
    'common.delete': 'हटाएं',
    'common.search': 'खोजें',
    'common.filter': 'फिल्टर',
    
    // Authentication
    'auth.login': 'लॉगिन',
    'auth.loginType': 'लॉगिन प्रकार',
    'auth.aadhaar': 'आधार',
    'auth.pan': 'पैन',
    'auth.udyam': 'उद्यम',
    'auth.gstin': 'जीएसटीआईएन',
    'auth.identifier': 'पहचानकर्ता',
    'auth.otp': 'ओटीपी',
    'auth.sendOtp': 'ओटीपी भेजें',
    'auth.verifyOtp': 'ओटीपी सत्यापित करें',
    
    // Registration
    'reg.title': 'एमएसएमई पंजीकरण फॉर्म',
    'reg.step1': 'आधार सत्यापन',
    'reg.step2': 'पैन सत्यापन',
    'reg.step3': 'व्यक्तिगत विवरण',
    'reg.step4': 'उद्यम विवरण',
    'reg.step5': 'बैंक विवरण',
    'reg.step6': 'व्यापार विवरण',
    'reg.step7': 'लाइसेंस पंजीकरण',
    
    // Dashboard
    'dash.welcome': 'वन नेशन वन पोर्टल में आपका स्वागत है',
    'dash.metrics': 'मुख्य मेट्रिक्स',
    'dash.registrations': 'कुल पंजीकरण',
    'dash.licenses': 'सक्रिय लाइसेंस',
    'dash.pending': 'लंबित अनुमोदन',
    'dash.compliance': 'अनुपालन स्कोर',
    
    // Smart Zones
    'zone.title': 'स्मार्ट औद्योगिक क्षेत्र',
    'zone.myZone': 'मेरा जोन',
    'zone.services': 'जोन सेवाएं',
    'zone.infrastructure': 'इंफ्रास्ट्रक्चर',
    'zone.training': 'प्रशिक्षण कार्यक्रम',
    'zone.community': 'समुदाय',
    
    // Infrastructure
    'infra.title': 'इंफ्रास्ट्रक्चर बुकिंग',
    'infra.available': 'उपलब्ध',
    'infra.booked': 'बुक किया गया',
    'infra.myBookings': 'मेरी बुकिंग',
    
    // Training
    'training.title': 'प्रशिक्षण कार्यक्रम',
    'training.upcoming': 'आगामी सत्र',
    'training.enrolled': 'मेरे नामांकन',
    'training.completed': 'पूर्ण',
    
    // Compliance
    'compliance.title': 'अनुपालन ट्रैकर',
    'compliance.upcoming': 'आगामी समय सीमा',
    'compliance.overdue': 'देर से आइटम',
    'compliance.completed': 'पूर्ण',
    
    // Credit
    'credit.title': 'क्रेडिट मार्केटप्लेस',
    'credit.offers': 'ऋण प्रस्ताव',
    'credit.applications': 'मेरे आवेदन',
    'credit.compare': 'प्रस्तावों की तुलना करें',
    
    // Chatbot
    'chat.title': 'एमएसएमई सहायक',
    'chat.placeholder': 'एमएसएमई सेवाओं के बारे में कुछ भी पूछें...',
    'chat.voiceInput': 'आवाज इनपुट',
    'chat.listening': 'सुन रहा है...'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['en']] || key;
  };

  const value = {
    language,
    setLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};