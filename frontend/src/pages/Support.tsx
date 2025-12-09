import React, { useState } from 'react';
import { Phone, Mail, Clock, MessageCircle, FileText, ExternalLink, MapPin } from 'lucide-react';

const Support: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('general');

  const supportCategories = [
    { id: 'general', name: 'General Inquiry', icon: MessageCircle },
    { id: 'registration', name: 'Registration Help', icon: FileText },
    { id: 'technical', name: 'Technical Support', icon: Phone },
    { id: 'schemes', name: 'Schemes & Benefits', icon: ExternalLink }
  ];

  const faqs = [
    {
      category: 'general',
      question: 'How do I start my MSME registration?',
      answer: 'Begin with Aadhaar verification, followed by PAN verification, then complete the 7-step registration process through our portal.'
    },
    {
      category: 'registration',
      question: 'What documents are required for FSSAI registration?',
      answer: 'You need FSSAI application form, identity proof, address proof, NOC from municipality, water analysis report, and layout plan of premises.'
    },
    {
      category: 'technical',
      question: 'Why am I unable to upload documents?',
      answer: 'Ensure your file is under 5MB and in supported formats (PDF, JPEG, PNG, DOC). Clear your browser cache and try again.'
    },
    {
      category: 'schemes',
      question: 'How do I check my scheme eligibility?',
      answer: 'Complete your MSME registration first. The system will automatically show eligible schemes based on your business profile.'
    }
  ];

  const filteredFAQs = faqs.filter(faq => faq.category === selectedCategory);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          Support & Help Center
        </h1>
        <p className="text-indigo-100 text-lg">
          Get assistance with your MSME registration and government schemes
        </p>
      </div>

      {/* Contact Information */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <Phone className="h-6 w-6 text-blue-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Helpline</h3>
          <p className="text-sm text-gray-600 mb-2">Toll Free</p>
          <p className="font-medium text-blue-600">1800-XXX-XXXX</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <Mail className="h-6 w-6 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Email Support</h3>
          <p className="text-sm text-gray-600 mb-2">General Queries</p>
          <p className="font-medium text-green-600">support@msme.delhi.gov.in</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
            <Clock className="h-6 w-6 text-orange-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Working Hours</h3>
          <p className="text-sm text-gray-600 mb-2">Monday to Friday</p>
          <p className="font-medium text-orange-600">9:00 AM - 6:00 PM</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <MessageCircle className="h-6 w-6 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
          <p className="text-sm text-gray-600 mb-2">Instant Support</p>
          <p className="font-medium text-purple-600">Available 24/7</p>
        </div>
      </div>

      {/* Regional Offices */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Regional Support Offices
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-medium text-gray-900">Delhi North</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Covering North Delhi districts
                </p>
                <p className="text-sm font-medium text-blue-600 mt-2">
                  📞 011-XXXXXXXX
                </p>
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-medium text-gray-900">Delhi South</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Covering South Delhi districts
                </p>
                <p className="text-sm font-medium text-green-600 mt-2">
                  📞 011-XXXXXXXX
                </p>
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-orange-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-medium text-gray-900">Delhi East</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Covering East Delhi districts
                </p>
                <p className="text-sm font-medium text-orange-600 mt-2">
                  📞 011-XXXXXXXX
                </p>
              </div>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-medium text-gray-900">Delhi West</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Covering West Delhi districts
                </p>
                <p className="text-sm font-medium text-purple-600 mt-2">
                  📞 011-XXXXXXXX
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-900">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="border-b border-gray-200">
          <div className="flex space-x-8 px-6">
            {supportCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <category.icon className="h-4 w-4" />
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Content */}
        <div className="p-6">
          <div className="space-y-6">
            {filteredFAQs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-medium text-gray-900 mb-2">
                  {faq.question}
                </h3>
                <p className="text-sm text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Quick Actions
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="flex items-center space-x-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-left">
            <MessageCircle className="h-6 w-6 text-blue-600" />
            <div>
              <p className="font-medium text-blue-900">Start Live Chat</p>
              <p className="text-sm text-blue-700">Get instant help</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left">
            <FileText className="h-6 w-6 text-green-600" />
            <div>
              <p className="font-medium text-green-900">Submit Ticket</p>
              <p className="text-sm text-green-700">Detailed support request</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-left">
            <Phone className="h-6 w-6 text-purple-600" />
            <div>
              <p className="font-medium text-purple-900">Schedule Call</p>
              <p className="text-sm text-purple-700">Book consultation</p>
            </div>
          </button>
        </div>
      </div>

      {/* External Resources */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          External Resources
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="https://udyamregistration.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <ExternalLink className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-900">Udyam Portal</span>
          </a>

          <a
            href="https://gst.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <ExternalLink className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium text-gray-900">GST Portal</span>
          </a>

          <a
            href="https://fssai.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <ExternalLink className="h-4 w-4 text-orange-600" />
            <span className="text-sm font-medium text-gray-900">FSSAI Portal</span>
          </a>

          <a
            href="https://msme.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <ExternalLink className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium text-gray-900">MSME Ministry</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Support;