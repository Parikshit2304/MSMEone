import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  CreditCard, 
  Building, 
  TrendingUp, 
  Filter,
  Search,
  Star,
  Clock,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';
import { useLanguage } from '../contexts/LanguageContext';
import LoadingSpinner from '../components/LoadingSpinner';

interface CreditOffer {
  id: string;
  lenderName: string;
  lenderType: string;
  productName: string;
  minAmount: number;
  maxAmount: number;
  interestRate: number;
  processingFee?: number;
  tenure: string;
  collateral: string;
  features: string[];
  applicationUrl?: string;
}

interface LoanApplication {
  id: string;
  amount: number;
  purpose: string;
  status: string;
  createdAt: string;
  offer: {
    lenderName: string;
    productName: string;
    lenderType: string;
  };
}

const CreditMarketplace: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'offers' | 'applications'>('offers');
  const [selectedLenderType, setSelectedLenderType] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');

  const { data: offersData, isLoading: offersLoading } = useQuery({
    queryKey: ['credit', 'offers', selectedLenderType],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (selectedLenderType) params.append('lenderType', selectedLenderType);
      
      const response = await axios.get(`${API_BASE_URL}/credit/offers?${params}`);
      return response.data;
    }
  });

  const { data: applicationsData, isLoading: applicationsLoading } = useQuery<LoanApplication[]>({
    queryKey: ['credit', 'applications'],
    queryFn: async () => {
      const response = await axios.get(`${API_BASE_URL}/credit/applications/my`);
      return response.data;
    }
  });

  const { data: dashboardData } = useQuery({
    queryKey: ['credit', 'dashboard'],
    queryFn: async () => {
      const response = await axios.get(`${API_BASE_URL}/credit/dashboard`);
      return response.data;
    }
  });

  if (offersLoading && activeTab === 'offers') {
    return <LoadingSpinner text="Loading credit offers..." />;
  }

  if (applicationsLoading && activeTab === 'applications') {
    return <LoadingSpinner text="Loading applications..." />;
  }

  const getLenderTypeColor = (type: string) => {
    switch (type) {
      case 'government':
        return 'bg-green-100 text-green-800';
      case 'bank':
        return 'bg-blue-100 text-blue-800';
      case 'nbfc':
        return 'bg-purple-100 text-purple-800';
      case 'fintech':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'under_review':
        return 'bg-yellow-100 text-yellow-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      case 'disbursed':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredOffers = offersData?.offers?.filter((offer: CreditOffer) =>
    offer.lenderName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    offer.productName.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          {t('credit.title')}
        </h1>
        <p className="text-green-100 text-lg">
          Compare and apply for the best loan offers for your MSME
        </p>
      </div>

      {/* Dashboard Summary */}
      {dashboardData && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Applications</p>
                <p className="text-2xl font-bold text-gray-900">
                  {dashboardData.stats.totalApplications}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Approved</p>
                <p className="text-2xl font-bold text-green-600">
                  {dashboardData.stats.approvedApplications}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Amount Applied</p>
                <p className="text-2xl font-bold text-purple-600">
                  ₹{(dashboardData.stats.totalAmountApplied / 100000).toFixed(1)}L
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Building className="h-6 w-6 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Available Offers</p>
                <p className="text-2xl font-bold text-orange-600">
                  {offersData?.offers?.length || 0}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <div className="flex space-x-8 px-6">
            {[
              { key: 'offers', label: t('credit.offers'), icon: CreditCard },
              { key: 'applications', label: t('credit.applications'), icon: CheckCircle }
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
          {activeTab === 'offers' ? (
            <div className="space-y-6">
              {/* Filters */}
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search lenders or products..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <select
                    value={selectedLenderType}
                    onChange={(e) => setSelectedLenderType(e.target.value)}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">All Lender Types</option>
                    <option value="government">Government</option>
                    <option value="bank">Banks</option>
                    <option value="nbfc">NBFCs</option>
                    <option value="fintech">FinTech</option>
                  </select>
                  
                  <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                    <Filter className="h-4 w-4" />
                    <span>More Filters</span>
                  </button>
                </div>
              </div>

              {/* Offers Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {filteredOffers.map((offer: CreditOffer) => (
                  <div
                    key={offer.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">
                          {offer.productName}
                        </h3>
                        <p className="text-gray-600">{offer.lenderName}</p>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLenderTypeColor(offer.lenderType)}`}>
                        {offer.lenderType}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Interest Rate</p>
                        <p className="text-xl font-bold text-green-600">{offer.interestRate}% p.a.</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Loan Amount</p>
                        <p className="font-semibold text-gray-900">
                          ₹{(offer.minAmount / 100000).toFixed(1)}L - ₹{(offer.maxAmount / 100000).toFixed(1)}L
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Tenure</p>
                        <p className="font-semibold text-gray-900">{offer.tenure}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Collateral</p>
                        <p className="font-semibold text-gray-900 capitalize">{offer.collateral.replace('_', ' ')}</p>
                      </div>
                    </div>

                    {offer.features && offer.features.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-medium text-gray-900 mb-2">Key Features:</p>
                        <div className="flex flex-wrap gap-1">
                          {offer.features.slice(0, 3).map((feature, index) => (
                            <span
                              key={index}
                              className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded"
                            >
                              {feature}
                            </span>
                          ))}
                          {offer.features.length > 3 && (
                            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
                              +{offer.features.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    <div className="flex space-x-3">
                      <button className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                        Apply Now
                      </button>
                      <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredOffers.length === 0 && (
                <div className="text-center py-12">
                  <CreditCard className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No offers found
                  </h3>
                  <p className="text-gray-600">
                    Try adjusting your search or filter criteria
                  </p>
                </div>
              )}
            </div>
          ) : (
            /* Applications Tab */
            <div className="space-y-4">
              {applicationsData && applicationsData.length > 0 ? (
                applicationsData.map((application) => (
                  <div
                    key={application.id}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {application.offer.productName}
                          </h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(application.status)}`}>
                            {application.status.replace('_', ' ')}
                          </span>
                        </div>
                        
                        <p className="text-gray-600 mb-2">{application.offer.lenderName}</p>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                          <div>
                            <p className="text-gray-600">Amount</p>
                            <p className="font-semibold text-gray-900">₹{application.amount.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Purpose</p>
                            <p className="font-semibold text-gray-900">{application.purpose}</p>
                          </div>
                          <div>
                            <p className="text-gray-600">Applied On</p>
                            <p className="font-semibold text-gray-900">
                              {new Date(application.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-600">Lender Type</p>
                            <p className="font-semibold text-gray-900 capitalize">
                              {application.offer.lenderType}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <button className="px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors">
                          View Details
                        </button>
                        {application.status === 'draft' && (
                          <button className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded hover:bg-gray-200 transition-colors">
                            Continue
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12">
                  <CheckCircle className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    No applications yet
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Start by exploring loan offers and apply for the ones that suit your needs
                  </p>
                  <button
                    onClick={() => setActiveTab('offers')}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Browse Offers
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Recommended Offers */}
      {dashboardData?.recommendedOffers && dashboardData.recommendedOffers.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <Star className="h-5 w-5 text-yellow-500" />
            <h2 className="text-xl font-semibold text-gray-900">
              Recommended for You
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {dashboardData.recommendedOffers.map((offer: CreditOffer) => (
              <div
                key={offer.id}
                className="border border-yellow-200 bg-yellow-50 rounded-lg p-4"
              >
                <h3 className="font-semibold text-gray-900 mb-1">{offer.productName}</h3>
                <p className="text-sm text-gray-600 mb-2">{offer.lenderName}</p>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-green-600">{offer.interestRate}% p.a.</span>
                  <button className="px-3 py-1 bg-yellow-600 text-white text-sm rounded hover:bg-yellow-700 transition-colors">
                    Apply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CreditMarketplace;