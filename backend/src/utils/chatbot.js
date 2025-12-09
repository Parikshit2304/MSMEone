const lunr = require('lunr');

let searchIndex;
let documents = [];

const initializeChatbot = async () => {
  console.log('Initializing chatbot...');
  
  // Load FAQ data
  documents = getFAQDocuments();
  
  // Create search index
  searchIndex = lunr(function () {
    this.ref('id');
    this.field('question');
    this.field('answer');
    this.field('keywords');
    this.field('category');
    
    documents.forEach(function (doc) {
      this.add(doc);
    }, this);
  });
  
  console.log('Chatbot initialized with', documents.length, 'documents');
};

const processUserQuery = async (inputText, language = 'en', userId = null, chatSession = null) => {
  try {
    // Normalize input
    const normalizedInput = inputText.toLowerCase().trim();
    
    // Intent detection
    const intent = detectIntent(normalizedInput);
    
    // Process based on intent
    let response;
    switch (intent.name) {
      case 'scheme_eligibility':
        response = await handleSchemeEligibility(userId);
        break;
      case 'registration_help':
        response = handleRegistrationHelp(intent.entities);
        break;
      case 'required_documents':
        response = handleRequiredDocuments(intent.entities);
        break;
      case 'status_check':
        response = await handleStatusCheck(userId);
        break;
      case 'renewal_info':
        response = handleRenewalInfo(intent.entities);
        break;
      case 'contact_support':
        response = handleContactSupport();
        break;
      case 'general_faq':
      default:
        response = handleGeneralQuery(normalizedInput);
        break;
    }
    
    return {
      replyText: response.text,
      replyActions: response.actions || [],
      ttsUrl: null // In production, generate TTS audio file URL
    };
    
  } catch (error) {
    console.error('Error processing chat query:', error);
    return {
      replyText: language === 'hi' 
        ? 'क्षमा करें, आपके प्रश्न का उत्तर देने में कोई समस्या हुई है।'
        : 'Sorry, I encountered an error processing your question.',
      replyActions: []
    };
  }
};

const detectIntent = (input) => {
  const intents = [
    {
      name: 'scheme_eligibility',
      patterns: ['scheme', 'eligible', 'benefit', 'apply', 'government scheme', 'subsidy'],
      entities: []
    },
    {
      name: 'registration_help',
      patterns: ['register', 'form', 'step', 'how to', 'msme registration', 'udyam'],
      entities: []
    },
    {
      name: 'required_documents',
      patterns: ['document', 'upload', 'certificate', 'license', 'fssai', 'gst', 'pan', 'aadhaar'],
      entities: extractLicenseType(input)
    },
    {
      name: 'status_check',
      patterns: ['status', 'track', 'progress', 'application status', 'approved'],
      entities: []
    },
    {
      name: 'renewal_info',
      patterns: ['renew', 'renewal', 'expire', 'validity', 'extend'],
      entities: extractLicenseType(input)
    },
    {
      name: 'contact_support',
      patterns: ['help', 'support', 'contact', 'call', 'email', 'assistance'],
      entities: []
    }
  ];
  
  for (const intent of intents) {
    if (intent.patterns.some(pattern => input.includes(pattern))) {
      return intent;
    }
  }
  
  return { name: 'general_faq', entities: [] };
};

const extractLicenseType = (input) => {
  const licenses = ['fssai', 'gst', 'dpcc', 'factory', 'fire noc', 'drug license'];
  return licenses.filter(license => input.includes(license));
};

const handleSchemeEligibility = async (userId) => {
  if (!userId) {
    return {
      text: 'Please log in to check your scheme eligibility. I can help you find government schemes once you complete your MSME registration.',
      actions: [
        { label: 'Login', url: '/login' }
      ]
    };
  }
  
  return {
    text: 'Let me check the government schemes you are eligible for based on your business profile...',
    actions: [
      { label: 'View Eligible Schemes', url: '/schemes' },
      { label: 'Apply for Schemes', url: '/schemes/apply' }
    ]
  };
};

const handleRegistrationHelp = (entities) => {
  return {
    text: `Here's how to complete your MSME registration:

1. **Aadhaar Verification** - Enter your 12-digit Aadhaar number first
2. **PAN Verification** - Enter your PAN number and organization type  
3. **Personal Details** - Fill in your contact and demographic information
4. **Enterprise Details** - Enter your business name and address
5. **Bank Details** - Provide your bank account information
6. **Business Details** - Specify industry type and turnover details

Based on your business type and turnover, additional license sections will appear automatically (FSSAI, GST, DPCC, etc.).`,
    actions: [
      { label: 'Start Registration', url: '/registration' },
      { label: 'Continue Draft', url: '/registration/continue' }
    ]
  };
};

const handleRequiredDocuments = (entities) => {
  const licenseType = entities.length > 0 ? entities[0] : null;
  
  const documentLists = {
    fssai: [
      'FSSAI Application Form',
      'Identity Proof (Aadhaar/PAN)',
      'Address Proof of Premises',
      'NOC from Municipality/Panchayat',
      'Water Analysis Report',
      'Layout Plan of Premises'
    ],
    gst: [
      'GST Registration Form',
      'PAN Card',
      'Aadhaar Card',
      'Business Registration Certificate', 
      'Bank Account Details',
      'Address Proof of Business Premises'
    ],
    dpcc: [
      'DPCC Application Form',
      'Industrial Layout Plan',
      'Water Consumption Details',
      'Pollution Control Equipment Details',
      'Environmental Impact Assessment'
    ],
    general: [
      'Aadhaar Card',
      'PAN Card', 
      'Bank Account Details',
      'Business Address Proof',
      'Identity Proof of Proprietor/Partners'
    ]
  };
  
  const docs = documentLists[licenseType] || documentLists.general;
  const licenseText = licenseType ? `${licenseType.toUpperCase()} registration` : 'MSME registration';
  
  return {
    text: `Here are the required documents for ${licenseText}:

${docs.map((doc, index) => `${index + 1}. ${doc}`).join('\n')}

Make sure all documents are clear, valid, and in PDF/JPEG format before uploading.`,
    actions: [
      { label: 'Upload Documents', url: '/documents' },
      { label: 'Continue Registration', url: '/registration' }
    ]
  };
};

const handleStatusCheck = async (userId) => {
  if (!userId) {
    return {
      text: 'Please log in to check your application status.',
      actions: [{ label: 'Login', url: '/login' }]
    };
  }
  
  return {
    text: 'Let me check your application status...',
    actions: [
      { label: 'View Dashboard', url: '/dashboard' },
      { label: 'Track Applications', url: '/applications' }
    ]
  };
};

const handleRenewalInfo = (entities) => {
  const licenseType = entities.length > 0 ? entities[0] : 'license';
  
  return {
    text: `Information about ${licenseType} renewal:

• Most licenses need renewal before expiry date
• You'll receive notifications 30 days before expiry
• Renewal applications can be submitted online
• Required documents may vary by license type
• Processing time is typically 15-30 working days

Check your dashboard for specific renewal dates and requirements.`,
    actions: [
      { label: 'View Renewals', url: '/renewals' },
      { label: 'Dashboard', url: '/dashboard' }
    ]
  };
};

const handleContactSupport = () => {
  return {
    text: `**Contact Support**

📞 **Helpline**: 1800-XXX-XXXX (Toll Free)
📧 **Email**: support@msme.delhi.gov.in
🕒 **Hours**: Monday to Friday, 9:00 AM to 6:00 PM

**Regional Offices:**
• Delhi North: 011-XXXXXXXX
• Delhi South: 011-XXXXXXXX  
• Delhi East: 011-XXXXXXXX
• Delhi West: 011-XXXXXXXX

You can also submit a support ticket through the portal.`,
    actions: [
      { label: 'Submit Ticket', url: '/support/ticket' },
      { label: 'Live Chat', url: '/support/chat' }
    ]
  };
};

const handleGeneralQuery = (input) => {
  // Search through FAQ documents
  const results = searchIndex.search(input);
  
  if (results.length > 0) {
    const bestMatch = documents.find(doc => doc.id === results[0].ref);
    return {
      text: bestMatch.answer,
      actions: [
        { label: 'More FAQs', url: '/help/faq' },
        { label: 'Contact Support', url: '/support' }
      ]
    };
  }
  
  return {
    text: `I'm here to help with MSME registration and government schemes. You can ask me about:

• MSME registration process and steps
• Required documents for various licenses  
• Government schemes and eligibility
• Application status and tracking
• License renewals and compliance
• Contact information for support

What would you like to know?`,
    actions: [
      { label: 'Registration Help', url: '/help/registration' },
      { label: 'View Schemes', url: '/schemes' },
      { label: 'Contact Support', url: '/support' }
    ]
  };
};

const getFAQDocuments = () => {
  return [
    {
      id: '1',
      question: 'How to register for MSME?',
      answer: 'MSME registration involves 7 steps: Aadhaar verification, PAN verification, personal details, enterprise details, bank details, business details, and conditional license registrations based on your business type.',
      keywords: ['register', 'msme', 'udyam', 'steps'],
      category: 'registration'
    },
    {
      id: '2', 
      question: 'What documents are required for GST registration?',
      answer: 'For GST registration, you need: PAN card, Aadhaar card, business registration certificate, bank account details, address proof of business premises, and photographs.',
      keywords: ['gst', 'documents', 'required'],
      category: 'documents'
    },
    {
      id: '3',
      question: 'Which government schemes are available for Delhi MSMEs?',
      answer: 'Delhi offers various schemes including Capital Subsidy, Interest Subsidy, Marketing Assistance, Technology Upgradation, Skill Development, and Export Promotion schemes for MSMEs.',
      keywords: ['schemes', 'delhi', 'government', 'subsidy', 'benefits'],
      category: 'schemes'
    },
    {
      id: '4',
      question: 'How to check application status?',
      answer: 'You can check your application status by logging into the portal and visiting your dashboard. You\'ll see real-time updates on all your registrations and applications.',
      keywords: ['status', 'track', 'application', 'progress'],
      category: 'status'
    },
    {
      id: '5',
      question: 'When do I need FSSAI license?',
      answer: 'FSSAI license is required if your industry type is "Food Products". The system will automatically show FSSAI registration section if this applies to your business.',
      keywords: ['fssai', 'food', 'license', 'when', 'required'],
      category: 'licenses'
    },
    {
      id: '6',
      question: 'How to renew expired licenses?',
      answer: 'License renewal can be done online through the portal. You\'ll receive notifications before expiry. Visit the renewals section in your dashboard to start the process.',
      keywords: ['renewal', 'renew', 'expire', 'expired', 'license'],
      category: 'renewal'
    },
    {
      id: '7',
      question: 'What is UBIC card and how to get it?',
      answer: 'UBIC (Unified Business Identity Card) is a digital identity card for your business. You can generate it from your dashboard after your MSME registration is approved.',
      keywords: ['ubic', 'card', 'identity', 'digital', 'generate'],
      category: 'ubic'
    },
    {
      id: '8',
      question: 'GST registration threshold limits',
      answer: 'GST registration is required if your annual goods turnover exceeds ₹20 lakhs or services turnover exceeds ₹10 lakhs. The system will automatically show GST section if you meet these criteria.',
      keywords: ['gst', 'threshold', 'limit', 'turnover', 'automatic'],
      category: 'gst'
    }
  ];
};

module.exports = {
  initializeChatbot,
  processUserQuery
};