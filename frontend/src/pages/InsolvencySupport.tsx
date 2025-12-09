import React, { useState } from 'react';
import { 
  AlertTriangle, 
  FileText, 
  Users, 
  Calculator,
  Clock,
  CheckCircle,
  Phone,
  Mail,
  Calendar
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const InsolvencySupport: React.FC = () => {
  const { t } = useLanguage();
  const [selectedOption, setSelectedOption] = useState<string>('');

  const insolvencyOptions = [
    {
      id: 'voluntary_closure',
      title: 'Voluntary Business Closure',
      description: 'Close your business voluntarily with proper legal procedures',
      icon: '🏢',
      timeline: '3-6 months',
      cost: '₹25,000 - ₹50,000',
      requirements: ['No pending liabilities', 'Tax clearances', 'Employee settlements']
    },
    {
      id: 'debt_restructuring',
      title: 'Debt Restructuring',
      description: 'Restructure your debts to make them manageable',
      icon: '📊',
      timeline: '2-4 months',
      cost: '₹15,000 - ₹30,000',
      requirements: ['Financial statements', 'Creditor agreements', 'Restructuring plan']
    },
    {
      id: 'insolvency_proceedings',
      title: 'Insolvency Proceedings',
      description: 'Formal insolvency process under IBC for debt resolution',
      icon: '⚖️',
      timeline: '6-12 months',
      cost: '₹1,00,000 - ₹3,00,000',
      requirements: ['Minimum debt ₹1 crore', 'Insolvency Professional', 'NCLT approval']
    }
  ];

  const insolvencyProfessionals = [
    {
      name: 'CA Rajesh Kumar',
      qualification: 'Chartered Accountant, Insolvency Professional',
      experience: '15 years',
      specialization: 'Corporate Insolvency, Debt Restructuring',
      contact: '+91-9876543210',
      email: 'rajesh.kumar@ip.com',
      location: 'Delhi',
      rating: 4.8,
      cases: 45
    },
    {
      name: 'Adv. Priya Sharma',
      qualification: 'Advocate, Insolvency Professional',
      experience: '12 years',
      specialization: 'MSME Insolvency, Voluntary Liquidation',
      contact: '+91-9876543211',
      email: 'priya.sharma@ip.com',
      location: 'Delhi NCR',
      rating: 4.7,
      cases: 38
    },
    {
      name: 'CS Amit Singh',
      qualification: 'Company Secretary, Insolvency Professional',
      experience: '10 years',
      specialization: 'Fast Track Insolvency, Debt Recovery',
      contact: '+91-9876543212',
      email: 'amit.singh@ip.com',
      location: 'Gurgaon',
      rating: 4.6,
      cases: 32
    }
  ];

  const processSteps = [
    {
      step: 1,
      title: 'Initial Assessment',
      description: 'Evaluate your business situation and explore options',
      duration: '1-2 weeks'
    },
    {
      step: 2,
      title: 'Documentation',
      description: 'Prepare all required documents and financial statements',
      duration: '2-3 weeks'
    },
    {
      step: 3,
      title: 'Professional Consultation',
      description: 'Meet with assigned Insolvency Professional',
      duration: '1 week'
    },
    {
      step: 4,
      title: 'Application Filing',
      description: 'File application with appropriate authorities',
      duration: '1-2 weeks'
    },
    {
      step: 5,
      title: 'Process Execution',
      description: 'Execute the chosen insolvency/closure process',
      duration: 'Varies by option'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          Insolvency & Exit Support
        </h1>
        <p className="text-red-100 text-lg">
          Professional guidance for business closure and debt resolution
        </p>
      </div>

      {/* Warning Notice */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex items-start space-x-3">
          <AlertTriangle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-lg font-semibold text-yellow-900 mb-2">
              Important Notice
            </h3>
            <p className="text-sm text-yellow-800 mb-3">
              Business closure and insolvency are serious decisions that can have long-term implications. 
              We strongly recommend consulting with professionals before proceeding.
            </p>
            <div className="flex space-x-4">
              <button className="flex items-center space-x-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors">
                <Phone className="h-4 w-4" />
                <span>Call Helpline: 1800-XXX-XXXX</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-white text-yellow-800 border border-yellow-300 rounded-lg hover:bg-yellow-50 transition-colors">
                <Calendar className="h-4 w-4" />
                <span>Book Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Options Selection */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Choose Your Option
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {insolvencyOptions.map((option) => (
            <div
              key={option.id}
              className={`border-2 rounded-lg p-6 cursor-pointer transition-all ${
                selectedOption === option.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => setSelectedOption(option.id)}
            >
              <div className="text-center mb-4">
                <div className="text-4xl mb-2">{option.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {option.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {option.description}
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Timeline:</span>
                  <span className="font-medium text-gray-900">{option.timeline}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Est. Cost:</span>
                  <span className="font-medium text-gray-900">{option.cost}</span>
                </div>
              </div>

              <div className="mt-4">
                <p className="text-xs text-gray-500 mb-2">Key Requirements:</p>
                <ul className="text-xs text-gray-600 space-y-1">
                  {option.requirements.map((req, index) => (
                    <li key={index} className="flex items-center space-x-1">
                      <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {selectedOption && (
          <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-blue-900">
                  Ready to proceed with {insolvencyOptions.find(o => o.id === selectedOption)?.title}?
                </h4>
                <p className="text-sm text-blue-800">
                  We'll connect you with a qualified professional to guide you through the process.
                </p>
              </div>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Process Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          General Process Timeline
        </h2>
        
        <div className="space-y-4">
          {processSteps.map((step, index) => (
            <div key={step.step} className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-sm font-bold text-blue-600">
                {step.step}
              </div>
              
              <div className="flex-1">
                <h4 className="font-medium text-gray-900 mb-1">{step.title}</h4>
                <p className="text-sm text-gray-600 mb-1">{step.description}</p>
                <span className="text-xs text-blue-600 font-medium">{step.duration}</span>
              </div>

              {index < processSteps.length - 1 && (
                <div className="w-px h-8 bg-gray-200 ml-4"></div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Insolvency Professionals */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Qualified Insolvency Professionals
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {insolvencyProfessionals.map((professional, index) => (
            <div key={index} className="border border-gray-200 rounded-lg p-6">
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Users className="h-8 w-8 text-gray-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {professional.name}
                </h3>
                <p className="text-sm text-gray-600">{professional.qualification}</p>
              </div>

              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Experience:</span>
                  <span className="font-medium text-gray-900">{professional.experience}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Cases Handled:</span>
                  <span className="font-medium text-gray-900">{professional.cases}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Rating:</span>
                  <span className="font-medium text-yellow-600">⭐ {professional.rating}</span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs text-gray-500 mb-1">Specialization:</p>
                <p className="text-sm text-gray-700">{professional.specialization}</p>
              </div>

              <div className="space-y-2 text-xs text-gray-600 mb-4">
                <div className="flex items-center space-x-2">
                  <Phone className="h-3 w-3" />
                  <span>{professional.contact}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="h-3 w-3" />
                  <span>{professional.email}</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 bg-blue-600 text-white py-2 px-3 rounded text-sm hover:bg-blue-700 transition-colors">
                  Book Consultation
                </button>
                <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded text-sm hover:bg-gray-200 transition-colors">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Resources */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Helpful Resources
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="https://ibbi.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <FileText className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-900">IBBI Portal</span>
          </a>

          <a
            href="https://nclt.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <FileText className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium text-gray-900">NCLT</span>
          </a>

          <a
            href="#"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <Calculator className="h-4 w-4 text-orange-600" />
            <span className="text-sm font-medium text-gray-900">Debt Calculator</span>
          </a>

          <a
            href="#"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <Users className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium text-gray-900">Support Groups</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default InsolvencySupport;