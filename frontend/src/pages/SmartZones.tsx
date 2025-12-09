import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { MapPin, Building, Users, Calendar, Wrench, GraduationCap } from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';
import { useLanguage } from '../contexts/LanguageContext';
import LoadingSpinner from '../components/LoadingSpinner';
import GISMap from '../components/GISMap';

interface SmartZone {
  id: string;
  name: string;
  code: string;
  description: string;
  address: string;
  centerLat: number;
  centerLng: number;
  contactOfficer: string;
  contactPhone: string;
  contactEmail: string;
  _count: {
    msmeUsers: number;
    infraAssets: number;
    trainingSessions: number;
  };
}

const SmartZones: React.FC = () => {
  const { t } = useLanguage();
  const [selectedZone, setSelectedZone] = useState<SmartZone | null>(null);
  const [mapView, setMapView] = useState(true);

  const { data: zones, isLoading } = useQuery<SmartZone[]>({
    queryKey: ['zones'],
    queryFn: async () => {
      const response = await axios.get(`${API_BASE_URL}/zones`);
      return response.data;
    }
  });

  if (isLoading) {
    return <LoadingSpinner text="Loading Smart Zones..." />;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          {t('zone.title')}
        </h1>
        <p className="text-indigo-100 text-lg">
          Discover and access services in Delhi's Smart Industrial Zones
        </p>
      </div>

      {/* View Toggle */}
      <div className="flex space-x-2">
        <button
          onClick={() => setMapView(true)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            mapView
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          Map View
        </button>
        <button
          onClick={() => setMapView(false)}
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            !mapView
              ? 'bg-indigo-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          List View
        </button>
      </div>

      {mapView ? (
        /* GIS Map View */
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
              <GISMap 
                zones={zones || []} 
                selectedZone={selectedZone}
                onZoneSelect={setSelectedZone}
                  // zoneId can be used to force-center on a particular Delhi zone id like '7'

              />
            </div>
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Zone Information</h3>
            {selectedZone ? (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  {selectedZone.name}
                </h4>
                <p className="text-gray-600 mb-4">{selectedZone.description}</p>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-700">{selectedZone.address}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span className="text-sm text-gray-700">
                      {selectedZone._count.msmeUsers} MSMEs
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Wrench className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-700">
                      {selectedZone._count.infraAssets} Infrastructure Assets
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <GraduationCap className="h-4 w-4 text-purple-500" />
                    <span className="text-sm text-gray-700">
                      {selectedZone._count.trainingSessions} Training Programs
                    </span>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-200">
                  <h5 className="font-medium text-gray-900 mb-2">Zone Officer</h5>
                  <p className="text-sm text-gray-700">{selectedZone.contactOfficer}</p>
                  <p className="text-sm text-blue-600">{selectedZone.contactPhone}</p>
                  <p className="text-sm text-blue-600">{selectedZone.contactEmail}</p>
                </div>

                <div className="mt-6 space-y-2">
                  <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors">
                    View Zone Services
                  </button>
                  <button className="w-full bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors">
                    Contact Zone Officer
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl p-8 text-center">
                <MapPin className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">
                  Click on a zone marker to view details
                </p>
              </div>
            )}
          </div>
        </div>
      ) : (
        /* List View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {zones?.map((zone) => (
            <div
              key={zone.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => setSelectedZone(zone)}
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {zone.name}
                  </h3>
                  <span className="inline-block px-2 py-1 bg-indigo-100 text-indigo-800 text-xs font-medium rounded">
                    {zone.code}
                  </span>
                </div>
                <Building className="h-6 w-6 text-indigo-600" />
              </div>

              <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                {zone.description}
              </p>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">MSMEs</span>
                  <span className="font-medium text-gray-900">{zone._count.msmeUsers}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Infrastructure</span>
                  <span className="font-medium text-gray-900">{zone._count.infraAssets}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Training Programs</span>
                  <span className="font-medium text-gray-900">{zone._count.trainingSessions}</span>
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="flex-1 bg-indigo-600 text-white py-2 px-3 rounded-lg text-sm hover:bg-indigo-700 transition-colors">
                  View Services
                </button>
                <button className="flex-1 bg-gray-100 text-gray-700 py-2 px-3 rounded-lg text-sm hover:bg-gray-200 transition-colors">
                  Contact
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Zone Services Overview */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">
          Available Zone Services
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Wrench className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">Infrastructure Booking</h3>
            <p className="text-sm text-gray-600">
              Book shared machinery, labs, and warehouses
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <GraduationCap className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">Training Programs</h3>
            <p className="text-sm text-gray-600">
              Technical and business skill development
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Users className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">Community Network</h3>
            <p className="text-sm text-gray-600">
              Connect with other MSMEs in your zone
            </p>
          </div>

          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Calendar className="h-6 w-6 text-orange-600" />
            </div>
            <h3 className="font-medium text-gray-900 mb-2">Compliance Support</h3>
            <p className="text-sm text-gray-600">
              CA/CS consultation and deadline tracking
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartZones;