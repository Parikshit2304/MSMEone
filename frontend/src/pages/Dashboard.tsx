import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Building, 
  FileText, 
  Clock, 
  TrendingUp, 
  AlertCircle,
  CheckCircle2,
  Users,
  Award
} from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';
import { useLanguage } from '../contexts/LanguageContext';
import MetricCard from '../components/MetricCard';
import LoadingSpinner from '../components/LoadingSpinner';

interface DashboardData {
  metrics: {
    totalRegistrations: number;
    activeLicenses: number;
    pendingApprovals: number;
    complianceScore: number;
  };
  registrations: Array<{
    id: string;
    status: string;
    submittedAt: string;
    approvedAt?: string;
    udyamRegNo?: string;
    enterpriseName: string;
  }>;
  licenses: Array<{
    type: string;
    number: string;
  }>;
  ubicCards: number;
  upcomingDeadlines: Array<any>;
  notifications: Array<{
    id: number;
    type: string;
    message: string;
    date: string;
  }>;
}

const Dashboard: React.FC = () => {
  const { t } = useLanguage();

  const { data: dashboardData, isLoading, error } = useQuery<DashboardData>({
    queryKey: ['dashboard'],
    queryFn: async () => {
      const response = await axios.get(`${API_BASE_URL}/user/dashboard`);
      return response.data;
    }
  });

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            Failed to load dashboard
          </h3>
          <p className="text-gray-600">
            Please try refreshing the page
          </p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'submitted':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'draft':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      case 'rejected':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'approved':
        return <CheckCircle2 className="h-4 w-4" />;
      case 'submitted':
        return <Clock className="h-4 w-4" />;
      case 'draft':
        return <FileText className="h-4 w-4" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          {t('dash.welcome')}
        </h1>
        <p className="text-blue-100 text-lg">
          Your complete MSME management dashboard
        </p>
      </div>

      {/* Key Metrics */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          {t('dash.metrics')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title={t('dash.registrations')}
            value={dashboardData?.metrics.totalRegistrations.toString() || '0'}
            icon={<Building className="h-6 w-6" />}
            color="blue"
            trend={dashboardData?.metrics.totalRegistrations > 0 ? 'up' : undefined}
          />
          <MetricCard
            title={t('dash.licenses')}
            value={dashboardData?.metrics.activeLicenses.toString() || '0'}
            icon={<FileText className="h-6 w-6" />}
            color="green"
          />
          <MetricCard
            title={t('dash.pending')}
            value={dashboardData?.metrics.pendingApprovals.toString() || '0'}
            icon={<Clock className="h-6 w-6" />}
            color="yellow"
          />
          <MetricCard
            title={t('dash.compliance')}
            value={`${dashboardData?.metrics.complianceScore || 0}%`}
            icon={<TrendingUp className="h-6 w-6" />}
            color="purple"
            trend="up"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Registrations */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Recent Registrations
            </h3>
          </div>
          <div className="p-6">
            {dashboardData?.registrations && dashboardData.registrations.length > 0 ? (
              <div className="space-y-4">
                {dashboardData.registrations.map((registration) => (
                  <div
                    key={registration.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        {getStatusIcon(registration.status)}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">
                          {registration.enterpriseName}
                        </p>
                        <p className="text-sm text-gray-600">
                          {registration.udyamRegNo || 'Registration in progress'}
                        </p>
                      </div>
                    </div>
                    <span className={`
                      px-3 py-1 text-xs font-medium rounded-full border flex items-center space-x-1
                      ${getStatusColor(registration.status)}
                    `}>
                      <span className="capitalize">{registration.status}</span>
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Building className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-2">
                  No registrations yet
                </h4>
                <p className="text-gray-600 mb-4">
                  Start your MSME registration to access government schemes and benefits.
                </p>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Start Registration
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions & Notifications */}
        <div className="space-y-6">
          
          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Quick Actions
              </h3>
            </div>
            <div className="p-6 space-y-3">
              <button className="w-full flex items-center space-x-3 p-3 text-left bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors group">
                <FileText className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-blue-900 group-hover:text-blue-800">
                  New Registration
                </span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left bg-green-50 hover:bg-green-100 rounded-lg transition-colors group">
                <Award className="h-5 w-5 text-green-600" />
                <span className="font-medium text-green-900 group-hover:text-green-800">
                  View Schemes
                </span>
              </button>
              <button className="w-full flex items-center space-x-3 p-3 text-left bg-purple-50 hover:bg-purple-100 rounded-lg transition-colors group">
                <Users className="h-5 w-5 text-purple-600" />
                <span className="font-medium text-purple-900 group-hover:text-purple-800">
                  Generate UBIC
                </span>
              </button>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">
                Notifications
              </h3>
            </div>
            <div className="p-6">
              {dashboardData?.notifications && dashboardData.notifications.length > 0 ? (
                <div className="space-y-3">
                  {dashboardData.notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className="flex items-start space-x-3 p-3 bg-blue-50 rounded-lg"
                    >
                      <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm text-blue-900">
                          {notification.message}
                        </p>
                        <p className="text-xs text-blue-600 mt-1">
                          {new Date(notification.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <AlertCircle className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-600 text-sm">
                    No new notifications
                  </p>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Active Licenses */}
      {dashboardData?.licenses && dashboardData.licenses.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Active Licenses
            </h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {dashboardData.licenses.map((license, index) => (
                <div
                  key={index}
                  className="p-4 bg-green-50 rounded-lg border border-green-200"
                >
                  <div className="flex items-center space-x-3">
                    <CheckCircle2 className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="font-medium text-green-900">
                        {license.type}
                      </p>
                      <p className="text-sm text-green-700">
                        {license.number}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Dashboard;