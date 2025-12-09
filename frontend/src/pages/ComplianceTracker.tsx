import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

import { 
  Search, 
  RefreshCw, 
  Plus, 
  CheckCircle2, 
  AlertTriangle, 
  Eye, 
  Download,
  Grid,
  List,
  Clock,
  XCircle
} from 'lucide-react';
import { API_BASE_URL } from '../config/api';

// --- TYPE DEFINITIONS (matching License schema) ---
type LicenseStatus = 'Active' | 'Pending' | 'Expiring' | 'Expired';

interface License {
  id: string;
  title: string;
  description: string;
  status: LicenseStatus;
  category: 'Mandatory' | 'Industry Specific';
  details: { [key: string]: string | number }; // Flexible details from JSON
}



// --- HELPER FUNCTIONS & COMPONENTS ---
const getStatusConfig = (status: LicenseStatus) => {
  switch (status) {
    case 'Active':
      return { tag: 'bg-green-100 text-green-800', icon: CheckCircle2, iconColor: 'text-green-500' };
    case 'Expiring':
      return { tag: 'bg-orange-100 text-orange-800', icon: AlertTriangle, iconColor: 'text-orange-500' };
    case 'Pending':
       return { tag: 'bg-yellow-100 text-yellow-800', icon: Clock, iconColor: 'text-yellow-500' };
    case 'Expired':
      return { tag: 'bg-red-100 text-red-800', icon: XCircle, iconColor: 'text-red-500' };
    default:
      return { tag: 'bg-gray-100 text-gray-800', icon: AlertTriangle, iconColor: 'text-gray-500' };
  }
};

const LoadingSpinner: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[...Array(3)].map((_, i) => (
      <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-6"></div>
        <div className="space-y-3">
          <div className="h-4 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-200 rounded"></div>
          <div className="h-4 bg-gray-200 rounded"></div>
        </div>
      </div>
    ))}
  </div>
);

const ErrorDisplay: React.FC<{ message: string }> = ({ message }) => (
  <div className="text-center py-16 bg-white rounded-lg border border-red-200">
    <XCircle className="mx-auto h-12 w-12 text-red-400" />
    <h3 className="mt-2 text-lg font-medium text-red-900">Failed to load licenses</h3>
    <p className="mt-1 text-sm text-red-600">{message}</p>
  </div>
);

// --- CARD COMPONENT for License ---
const LicenseCard: React.FC<{ license: License }> = ({ license }) => {
  const statusConfig = getStatusConfig(license.status);
  const Icon = statusConfig.icon;



  return (
    <div className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col">
      {/* Card Header */}
      <div className="p-5 border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{license.title}</h3>
            <p className="text-sm text-gray-500 mt-1">{license.description}</p>
          </div>
          <Icon className={`h-6 w-6 flex-shrink-0 ${statusConfig.iconColor}`} />
        </div>
        <div className="flex items-center space-x-2 mt-4">
          <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${statusConfig.tag}`}>
            {license.status}
          </span>
          <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
            {license.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-grow">
        <dl className="space-y-3">
          {Object.entries(license.details).map(([key, value]) => (
            <div key={key} className="flex justify-between text-sm">
              <dt className="text-gray-500">{key}</dt>
              <dd className={`text-gray-800 font-medium text-right ${key === 'Renewal Due' || key === 'Valid Until' && license.status === 'Expiring' ? 'text-orange-600' : ''}`}>
                {String(value)}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Card Footer */}
      <div className="p-4 bg-gray-50 border-t border-gray-200 rounded-b-xl flex items-center justify-end space-x-3">
        <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 flex items-center space-x-2">
          <Eye className="h-4 w-4" />
          <span>View</span>
        </button>
        {license.status === 'Expiring' || license.status === 'Expired' ? (
          <button className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700">
            Renew
          </button>
        ) : (
          <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Download</span>
          </button>
        )}
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---
const ComplianceTracker: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<LicenseStatus | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState<'Grid' | 'List'>('Grid');
  
  const { data: licenses = [], isLoading, error } = useQuery<License[]>({
    queryKey: ['licenses'],
    queryFn: async () => {
      const response = await axios.get(`${API_BASE_URL}/compliance`);
      return response.data;
    }
  });

  const filters: (LicenseStatus | 'All')[] = ['All', 'Active', 'Pending', 'Expiring', 'Expired'];

  const licenseCounts = useMemo(() => {
    const counts = { All: licenses.length, Active: 0, Pending: 0, Expiring: 0, Expired: 0 };
    for (const license of licenses) {
      if (counts[license.status] !== undefined) {
        counts[license.status]++;
      }
    }
    return counts;
  }, [licenses]);

  const filteredLicenses = useMemo(() => {
    return licenses.filter(license => {
        if (activeFilter !== 'All' && license.status !== activeFilter) return false;
        const lowerSearchTerm = searchTerm.toLowerCase();
        if (lowerSearchTerm && 
            !license.title.toLowerCase().includes(lowerSearchTerm) &&
            !(license.details['License Number'] as string || '').toLowerCase().includes(lowerSearchTerm)
        ) {
          return false;
        }
        return true;
      });
  }, [licenses, activeFilter, searchTerm]);


  return (
    <div className="p-4 sm:p-6 md:p-8 bg-gray-50 min-h-screen font-sans">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Compliance Tracker</h1>
          <p className="text-gray-600 mt-1">Monitor all your licenses and regulatory requirements</p>
        </div>
        <div className="flex items-center space-x-3 w-full sm:w-auto">
          <button className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 flex items-center justify-center space-x-2">
            <RefreshCw className="h-4 w-4" />
            <span>Refresh Status</span>
          </button>
          <button className="flex-1 sm:flex-none px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 flex items-center justify-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Add Existing License</span>
          </button>
        </div>
      </div>
      
      {/* Filters */}
      <div className="mb-6">
          <div className="flex items-center space-x-2 overflow-x-auto pb-2">
              {filters.map(filter => (
                  <button
                      key={filter}
                      onClick={() => setActiveFilter(filter)}
                      className={`px-3 py-1.5 text-sm font-medium rounded-md flex-shrink-0 ${activeFilter === filter ? 'bg-white text-gray-900 shadow-sm border border-gray-300' : 'bg-transparent text-gray-600 hover:bg-gray-200'}`}
                  >
                      {filter === 'All' ? 'All Licenses' : filter}
                      <span className={`ml-2 px-2 py-0.5 rounded-full text-xs ${activeFilter === filter ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-700'}`}>
                          {licenseCounts[filter]}
                      </span>
                  </button>
              ))}
          </div>
      </div>

      {/* Search and View Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 bg-white p-3 rounded-lg border border-gray-200 gap-4">
        <div className="relative w-full sm:max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search licenses by name or number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="flex items-center space-x-4 w-full sm:w-auto">
          <select className="w-full sm:w-auto border border-gray-300 rounded-md py-2 px-3 focus:ring-blue-500 focus:border-blue-500">
            <option>All Categories</option>
            <option>Mandatory</option>
            <option>Industry Specific</option>
          </select>
          <div className="flex items-center bg-gray-100 p-1 rounded-md">
             <button onClick={() => setViewMode('Grid')} className={`p-2 rounded ${viewMode === 'Grid' ? 'bg-white shadow-sm' : ''}`}>
              <Grid className="h-5 w-5 text-gray-600"/>
            </button>
             <button onClick={() => setViewMode('List')} className={`p-2 rounded ${viewMode === 'List' ? 'bg-white shadow-sm' : ''}`}>
              <List className="h-5 w-5 text-gray-600"/>
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div>
        {isLoading ? (
          <LoadingSpinner />
        ) : error ? (
          <ErrorDisplay message={error instanceof Error ? error.message : 'An unknown error occurred'} />
        ) : (
          <>
            {viewMode === 'Grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredLicenses.map(license => (
                  <LicenseCard key={license.id} license={license} />
                ))}
              </div>
            ) : (
              <div className="text-center p-8 bg-white rounded-lg border border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-700">List View Coming Soon!</h3>
              </div>
            )}
            
            {filteredLicenses.length === 0 && !isLoading && (
              <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
                <Search className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-lg font-medium text-gray-900">No Licenses Found</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm ? `Your search for "${searchTerm}" did not match any licenses.` : `There are no licenses in the "${activeFilter}" category.`}
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ComplianceTracker;
