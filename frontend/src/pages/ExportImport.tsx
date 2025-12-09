import React, { useState } from 'react';
import { 
  Plane, 
  FileText, 
  Globe, 
  Truck, 
  CheckCircle, 
  Clock,
  AlertCircle,
  ExternalLink,
  Download
} from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const ExportImport: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'overview' | 'iec' | 'documents' | 'logistics'>('overview');

  const iecSteps = [
    {
      step: 1,
      title: 'Online Application',
      description: 'Fill IEC application form on DGFT website',
      status: 'pending',
      documents: ['PAN Card', 'Bank Certificate', 'Cancelled Cheque']
    },
    {
      step: 2,
      title: 'Document Upload',
      description: 'Upload required documents and pay fees',
      status: 'pending',
      documents: ['Aadhaar Card', 'Passport Size Photo', 'Address Proof']
    },
    {
      step: 3,
      title: 'Verification',
      description: 'DGFT verification of documents and details',
      status: 'pending',
      documents: []
    },
    {
      step: 4,
      title: 'IEC Issuance',
      description: 'Download IEC certificate from DGFT portal',
      status: 'pending',
      documents: []
    }
  ];

  const exportDocuments = [
    {
      name: 'Commercial Invoice',
      description: 'Bill for goods sold to foreign buyer',
      template: 'commercial-invoice-template.pdf',
      required: true
    },
    {
      name: 'Packing List',
      description: 'Detailed list of goods being exported',
      template: 'packing-list-template.pdf',
      required: true
    },
    {
      name: 'Bill of Lading',
      description: 'Transport document for sea freight',
      template: 'bill-of-lading-template.pdf',
      required: true
    },
    {
      name: 'Certificate of Origin',
      description: 'Document certifying country of origin',
      template: 'certificate-origin-template.pdf',
      required: false
    },
    {
      name: 'Export License',
      description: 'Required for restricted goods',
      template: 'export-license-template.pdf',
      required: false
    }
  ];

  const logisticsPartners = [
    {
      name: 'DHL Express',
      type: 'Courier',
      services: ['Door-to-door delivery', 'Express shipping', 'Customs clearance'],
      contact: '1800-111-345',
      website: 'https://dhl.com'
    },
    {
      name: 'Maersk Line',
      type: 'Sea Freight',
      services: ['Container shipping', 'LCL services', 'Port handling'],
      contact: '022-6112-8000',
      website: 'https://maersk.com'
    },
    {
      name: 'Blue Dart',
      type: 'Domestic Courier',
      services: ['Pan-India delivery', 'Cash on delivery', 'Reverse logistics'],
      contact: '1860-233-1234',
      website: 'https://bluedart.com'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          Export-Import Support Center
        </h1>
        <p className="text-blue-100 text-lg">
          Complete guidance for MSMEs to enter global markets
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Globe className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Export Markets</p>
              <p className="text-2xl font-bold text-gray-900">195+</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <FileText className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">IEC Applications</p>
              <p className="text-2xl font-bold text-gray-900">1,250+</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Truck className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Logistics Partners</p>
              <p className="text-2xl font-bold text-gray-900">50+</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <Plane className="h-6 w-6 text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-600">Export Value</p>
              <p className="text-2xl font-bold text-gray-900">₹2.5Cr</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex space-x-8 px-6">
            {[
              { key: 'overview', label: 'Overview', icon: Globe },
              { key: 'iec', label: 'IEC Registration', icon: FileText },
              { key: 'documents', label: 'Export Documents', icon: FileText },
              { key: 'logistics', label: 'Logistics Partners', icon: Truck }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key as any)}
                className={`flex items-center space-x-2 py-4 border-b-2 text-sm font-medium transition-colors ${
                  activeTab === key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-blue-900 mb-4">
                    Export Readiness Checklist
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <span className="text-sm text-gray-700">MSME Registration Complete</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-yellow-600" />
                      <span className="text-sm text-gray-700">IEC Registration Pending</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <AlertCircle className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-700">Export Documentation</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <AlertCircle className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-700">Logistics Partner Selection</span>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-green-900 mb-4">
                    Export Benefits for MSMEs
                  </h3>
                  <ul className="text-sm text-green-800 space-y-2">
                    <li>• Duty drawback on exported goods</li>
                    <li>• MEIS (Merchandise Exports from India Scheme)</li>
                    <li>• Export promotion capital goods scheme</li>
                    <li>• Interest equalization scheme</li>
                    <li>• Market development assistance</li>
                  </ul>
                </div>
              </div>

              <div className="bg-white border border-gray-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Export Process Flow
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  {[
                    { step: 1, title: 'IEC Registration', icon: '📋' },
                    { step: 2, title: 'Product Certification', icon: '✅' },
                    { step: 3, title: 'Find Buyers', icon: '🤝' },
                    { step: 4, title: 'Documentation', icon: '📄' },
                    { step: 5, title: 'Shipment & Payment', icon: '🚢' }
                  ].map((item) => (
                    <div key={item.step} className="text-center">
                      <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-lg">{item.icon}</span>
                      </div>
                      <h4 className="font-medium text-gray-900 text-sm">{item.title}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'iec' && (
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">
                  Import Export Code (IEC) Registration
                </h3>
                <p className="text-sm text-blue-800">
                  IEC is a mandatory requirement for export-import business in India. It's a 10-digit code issued by DGFT.
                </p>
              </div>

              <div className="space-y-4">
                {iecSteps.map((step) => (
                  <div key={step.step} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start space-x-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        step.status === 'completed' ? 'bg-green-100 text-green-600' :
                        step.status === 'in-progress' ? 'bg-blue-100 text-blue-600' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {step.step}
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 mb-1">{step.title}</h4>
                        <p className="text-sm text-gray-600 mb-3">{step.description}</p>
                        
                        {step.documents.length > 0 && (
                          <div>
                            <p className="text-xs text-gray-500 mb-2">Required documents:</p>
                            <div className="flex flex-wrap gap-2">
                              {step.documents.map((doc, index) => (
                                <span
                                  key={index}
                                  className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                                >
                                  {doc}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                        Start
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <h4 className="font-medium text-yellow-900 mb-2">Important Notes</h4>
                <ul className="text-sm text-yellow-800 space-y-1">
                  <li>• IEC is valid for lifetime and doesn't require renewal</li>
                  <li>• Processing time: 7-10 working days</li>
                  <li>• Fee: ₹500 for online application</li>
                  <li>• One IEC per PAN is allowed</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-6">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-green-900 mb-2">
                  Export Documentation Templates
                </h3>
                <p className="text-sm text-green-800">
                  Download ready-to-use templates for export documentation
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {exportDocuments.map((doc, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-medium text-gray-900">{doc.name}</h4>
                          {doc.required && (
                            <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded">
                              Required
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{doc.description}</p>
                      </div>
                      
                      <button className="flex items-center space-x-1 px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                        <Download className="h-3 w-3" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-medium text-blue-900 mb-2">Documentation Guidelines</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• All documents must be on company letterhead</li>
                  <li>• Ensure accuracy in product descriptions and values</li>
                  <li>• Get documents attested by authorized agencies</li>
                  <li>• Keep digital and physical copies for records</li>
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'logistics' && (
            <div className="space-y-6">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h3 className="text-lg font-semibold text-purple-900 mb-2">
                  Logistics & Shipping Partners
                </h3>
                <p className="text-sm text-purple-800">
                  Connect with verified logistics partners for seamless export operations
                </p>
              </div>

              <div className="space-y-4">
                {logisticsPartners.map((partner, index) => (
                  <div key={index} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="text-lg font-semibold text-gray-900">{partner.name}</h4>
                          <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                            {partner.type}
                          </span>
                        </div>
                        
                        <div className="mb-3">
                          <p className="text-sm font-medium text-gray-700 mb-1">Services:</p>
                          <div className="flex flex-wrap gap-2">
                            {partner.services.map((service, serviceIndex) => (
                              <span
                                key={serviceIndex}
                                className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                              >
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <span>📞 {partner.contact}</span>
                          <a 
                            href={partner.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center space-x-1 text-blue-600 hover:text-blue-700"
                          >
                            <span>Website</span>
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <button className="px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700 transition-colors">
                          Get Quote
                        </button>
                        <button className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded hover:bg-gray-200 transition-colors">
                          Contact
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="flex items-center space-x-3 p-4 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors text-left">
            <FileText className="h-6 w-6 text-blue-600" />
            <div>
              <p className="font-medium text-blue-900">Apply for IEC</p>
              <p className="text-sm text-blue-700">Start IEC registration</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 bg-green-50 hover:bg-green-100 rounded-lg transition-colors text-left">
            <Globe className="h-6 w-6 text-green-600" />
            <div>
              <p className="font-medium text-green-900">Market Research</p>
              <p className="text-sm text-green-700">Find export opportunities</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors text-left">
            <Truck className="h-6 w-6 text-purple-600" />
            <div>
              <p className="font-medium text-purple-900">Book Logistics</p>
              <p className="text-sm text-purple-700">Compare shipping rates</p>
            </div>
          </button>

          <button className="flex items-center space-x-3 p-4 bg-orange-50 hover:bg-orange-100 rounded-lg transition-colors text-left">
            <Plane className="h-6 w-6 text-orange-600" />
            <div>
              <p className="font-medium text-orange-900">Export Training</p>
              <p className="text-sm text-orange-700">Join export readiness program</p>
            </div>
          </button>
        </div>
      </div>

      {/* External Resources */}
      <div className="bg-gray-50 rounded-xl p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          External Resources
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="https://dgft.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <ExternalLink className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-900">DGFT Portal</span>
          </a>

          <a
            href="https://fidr.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <ExternalLink className="h-4 w-4 text-green-600" />
            <span className="text-sm font-medium text-gray-900">FIDR Portal</span>
          </a>

          <a
            href="https://indiantradeportal.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <ExternalLink className="h-4 w-4 text-orange-600" />
            <span className="text-sm font-medium text-gray-900">Trade Portal</span>
          </a>

          <a
            href="https://apeda.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center space-x-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow"
          >
            <ExternalLink className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium text-gray-900">APEDA</span>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ExportImport;