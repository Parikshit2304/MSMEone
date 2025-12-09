import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Award, ExternalLink, Clock, MapPin, Building, AlertCircle } from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';
import LoadingSpinner from '../components/LoadingSpinner';

interface Scheme {
  schemeName: string;
  level: string;
  implementingAgency: string;
  category: string;
  benefitsOffered: string;
  whyEligible?: string;
  howToApply: string[];
  applicationLink: string;
  importantDates: {
    applyBy?: string;
  };
  eligible: boolean;
  conditionalEligibility?: {
    missing: string[];
  };
}

interface SchemesData {
  businessProfile: {
    enterpriseName: string;
    industryType: string;
    turnover: number;
    state: string;
  };
  schemesByCategory: {
    [category: string]: Scheme[];
  };
  totalEligible: number;
  totalConditional: number;
}

const Schemes: React.FC = () => {
  const { data: schemesData, isLoading, error } = useQuery<SchemesData>({
    queryKey: ['schemes', 'eligible'],
    queryFn: async () => {
      const response = await axios.get(`${API_BASE_URL}/schemes/eligible`);
      return response.data;
    }
  });

  if (isLoading) {
    return <LoadingSpinner text="Loading eligible schemes..." />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Failed to load schemes
          </h3>
          <p className="text-gray-600">
            Please ensure you have completed your MSME registration
          </p>
        </div>
      </div>
    );
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Finance':
        return '💰';
      case 'Marketing':
        return '📈';
      case 'Technology':
        return '🔧';
      case 'Skill':
        return '🎓';
      case 'Export':
        return '🌍';
      case 'Green':
        return '🌱';
      default:
        return '📋';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Finance':
        return 'bg-green-50 border-green-200 text-green-800';
      case 'Marketing':
        return 'bg-blue-50 border-blue-200 text-blue-800';
      case 'Technology':
        return 'bg-purple-50 border-purple-200 text-purple-800';
      case 'Skill':
        return 'bg-orange-50 border-orange-200 text-orange-800';
      case 'Export':
        return 'bg-indigo-50 border-indigo-200 text-indigo-800';
      case 'Green':
        return 'bg-emerald-50 border-emerald-200 text-emerald-800';
      default:
        return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          Government Schemes & Benefits
        </h1>
        <p className="text-blue-100 text-lg mb-4">
          Discover schemes you're eligible for based on your business profile
        </p>
        
        {schemesData?.businessProfile && (
          <div className="bg-white/10 rounded-lg p-4 mt-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-blue-200">Enterprise:</span>
                <p className="font-medium">{schemesData.businessProfile.enterpriseName}</p>
              </div>
              <div>
                <span className="text-blue-200">Industry:</span>
                <p className="font-medium">{schemesData.businessProfile.industryType}</p>
              </div>
              <div>
                <span className="text-blue-200">Turnover:</span>
                <p className="font-medium">₹{schemesData.businessProfile.turnover?.toLocaleString()}</p>
              </div>
              <div>
                <span className="text-blue-200">State:</span>
                <p className="font-medium">{schemesData.businessProfile.state}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Award className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-green-600 font-medium">Eligible Schemes</p>
              <p className="text-2xl font-bold text-green-900">{schemesData?.totalEligible || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Clock className="h-6 w-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-yellow-600 font-medium">Conditional Eligibility</p>
              <p className="text-2xl font-bold text-yellow-900">{schemesData?.totalConditional || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Building className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm text-blue-600 font-medium">Total Categories</p>
              <p className="text-2xl font-bold text-blue-900">
                {Object.keys(schemesData?.schemesByCategory || {}).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Schemes by Category */}
      {schemesData?.schemesByCategory && Object.keys(schemesData.schemesByCategory).length > 0 ? (
        <div className="space-y-8">
          {Object.entries(schemesData.schemesByCategory).map(([category, schemes]) => (
            <div key={category}>
              <div className="flex items-center space-x-3 mb-6">
                <span className="text-2xl">{getCategoryIcon(category)}</span>
                <h2 className="text-2xl font-bold text-gray-900">{category} Schemes</h2>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(category)}`}>
                  {schemes.length} scheme{schemes.length !== 1 ? 's' : ''}
                </span>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {schemes.map((scheme, index) => (
                  <div
                    key={index}
                    className={`bg-white rounded-xl shadow-sm border-2 p-6 hover:shadow-md transition-shadow ${
                      scheme.eligible 
                        ? 'border-green-200 bg-green-50/30' 
                        : scheme.conditionalEligibility 
                        ? 'border-yellow-200 bg-yellow-50/30'
                        : 'border-gray-200'
                    }`}
                  >
                    {/* Scheme Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {scheme.schemeName}
                        </h3>
                        <div className="flex items-center space-x-4 text-sm text-gray-600">
                          <div className="flex items-center space-x-1">
                            <MapPin className="h-4 w-4" />
                            <span>{scheme.level}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Building className="h-4 w-4" />
                            <span>{scheme.implementingAgency}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                        scheme.eligible 
                          ? 'bg-green-100 text-green-800' 
                          : scheme.conditionalEligibility 
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {scheme.eligible ? 'Eligible' : scheme.conditionalEligibility ? 'Conditional' : 'Not Eligible'}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">Benefits Offered:</h4>
                      <p className="text-sm text-gray-700">{scheme.benefitsOffered}</p>
                    </div>

                    {/* Eligibility Reason */}
                    {scheme.whyEligible && (
                      <div className="mb-4">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Why You're Eligible:</h4>
                        <p className="text-sm text-green-700">{scheme.whyEligible}</p>
                      </div>
                    )}

                    {/* Conditional Eligibility */}
                    {scheme.conditionalEligibility && (
                      <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <h4 className="text-sm font-medium text-yellow-900 mb-2">Missing Requirements:</h4>
                        <ul className="text-sm text-yellow-800 space-y-1">
                          {scheme.conditionalEligibility.missing.map((item, idx) => (
                            <li key={idx} className="flex items-center space-x-2">
                              <span className="w-1.5 h-1.5 bg-yellow-600 rounded-full"></span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* How to Apply */}
                    <div className="mb-4">
                      <h4 className="text-sm font-medium text-gray-900 mb-2">How to Apply:</h4>
                      <ol className="text-sm text-gray-700 space-y-1">
                        {scheme.howToApply.slice(0, 3).map((step, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <span className="text-blue-600 font-medium">{idx + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Important Dates */}
                    {scheme.importantDates.applyBy && (
                      <div className="mb-4 flex items-center space-x-2 text-sm text-orange-600">
                        <Clock className="h-4 w-4" />
                        <span>Apply by: {new Date(scheme.importantDates.applyBy).toLocaleDateString()}</span>
                      </div>
                    )}

                    {/* Action Button */}
                    <div className="flex space-x-3">
                      <a
                        href={scheme.applicationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          scheme.eligible
                            ? 'bg-green-600 hover:bg-green-700 text-white'
                            : scheme.conditionalEligibility
                            ? 'bg-yellow-600 hover:bg-yellow-700 text-white'
                            : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                        }`}
                      >
                        <span>{scheme.eligible ? 'Apply Now' : scheme.conditionalEligibility ? 'View Details' : 'Learn More'}</span>
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Award className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-medium text-gray-900 mb-2">
            No Schemes Available
          </h3>
          <p className="text-gray-600 mb-6">
            Complete your MSME registration to discover eligible government schemes and benefits.
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Complete Registration
          </button>
        </div>
      )}
    </div>
  );
};

export default Schemes;