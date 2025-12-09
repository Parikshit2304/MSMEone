import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { CreditCard, Download, QrCode, CheckCircle, AlertCircle, Eye } from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { API_BASE_URL } from '../config/api';
import LoadingSpinner from '../components/LoadingSpinner';

interface UBICData {
  ubicNumber: string;
  pdfUrl: string;
  pngUrl: string;
  qrData: string;
}

const UBICGenerator: React.FC = () => {
  const [previewMode, setPreviewMode] = useState<'card' | 'qr'>('card');
  const queryClient = useQueryClient();

  // Check if user has existing UBIC
  const { data: existingUBIC, isLoading: checkingUBIC } = useQuery({
    queryKey: ['ubic', 'existing'],
    queryFn: async () => {
      try {
        const response = await axios.post(`${API_BASE_URL}/ubic/generate`);
        return response.data;
      } catch (error: any) {
        if (error.response?.status === 400) {
          throw new Error(error.response.data.error);
        }
        throw error;
      }
    },
    retry: false
  });

  // Generate UBIC mutation
  const generateUBIC = useMutation({
    mutationFn: async () => {
      const response = await axios.post(`${API_BASE_URL}/ubic/generate`);
      return response.data;
    },
    onSuccess: (data) => {
      toast.success('UBIC card generated successfully!');
      queryClient.setQueryData(['ubic', 'existing'], data);
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.error || 'Failed to generate UBIC card');
    }
  });

  const handleDownload = async (format: 'pdf' | 'png') => {
    if (!existingUBIC) return;

    try {
      const response = await axios.get(existingUBIC[`${format}Url`], {
        responseType: 'blob'
      });
      
      const blob = new Blob([response.data]);
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `UBIC-${existingUBIC.ubicNumber}.${format}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast.success(`UBIC card downloaded as ${format.toUpperCase()}`);
    } catch (error) {
      toast.error(`Failed to download ${format.toUpperCase()}`);
    }
  };

  if (checkingUBIC) {
    return <LoadingSpinner text="Checking UBIC status..." />;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          UBIC Card Generator
        </h1>
        <p className="text-purple-100 text-lg">
          Generate your Unified Business Identity Card for digital verification
        </p>
      </div>

      {existingUBIC ? (
        /* Existing UBIC Display */
        <div className="space-y-6">
          {/* UBIC Info Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    UBIC Card Generated
                  </h2>
                  <p className="text-gray-600">
                    Your digital business identity card is ready
                  </p>
                </div>
              </div>
              
              <div className="text-right">
                <p className="text-sm text-gray-600">UBIC Number</p>
                <p className="text-lg font-mono font-semibold text-blue-600">
                  {existingUBIC.ubicNumber}
                </p>
              </div>
            </div>

            {/* Preview Toggle */}
            <div className="flex space-x-2 mb-6">
              <button
                onClick={() => setPreviewMode('card')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  previewMode === 'card'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <CreditCard className="h-4 w-4 inline mr-2" />
                Card Preview
              </button>
              <button
                onClick={() => setPreviewMode('qr')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  previewMode === 'qr'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <QrCode className="h-4 w-4 inline mr-2" />
                QR Code
              </button>
            </div>

            {/* Preview Content */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              {previewMode === 'card' ? (
                <div className="text-center">
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl p-6 text-white max-w-md mx-auto">
                    <div className="text-center mb-4">
                      <h3 className="text-lg font-bold">UNIFIED BUSINESS IDENTITY CARD</h3>
                      <p className="text-sm text-blue-100">Government of Delhi | One Nation, One Portal</p>
                    </div>
                    
                    <div className="bg-white/10 rounded-lg p-3 mb-4">
                      <p className="text-xs text-blue-200">UBIC Number</p>
                      <p className="font-mono font-semibold">{existingUBIC.ubicNumber}</p>
                    </div>
                    
                    <div className="text-left space-y-2 text-sm">
                      <div>
                        <p className="text-blue-200 text-xs">Business Name</p>
                        <p className="font-medium">Sample Enterprise Name</p>
                      </div>
                      <div>
                        <p className="text-blue-200 text-xs">Entrepreneur</p>
                        <p className="font-medium">Sample Entrepreneur Name</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                    This is a preview. Download the full card for complete details.
                  </p>
                </div>
              ) : (
                <div className="text-center">
                  <div className="bg-white p-4 rounded-lg inline-block">
                    <img 
                      src={existingUBIC.qrData} 
                      alt="UBIC QR Code" 
                      className="w-48 h-48 mx-auto"
                    />
                  </div>
                  <p className="text-sm text-gray-600 mt-4">
                    Scan this QR code to verify the UBIC card authenticity
                  </p>
                </div>
              )}
            </div>

            {/* Download Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleDownload('pdf')}
                className="flex-1 flex items-center justify-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
              >
                <Download className="h-5 w-5" />
                <span>Download PDF</span>
              </button>
              
              <button
                onClick={() => handleDownload('png')}
                className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Download className="h-5 w-5" />
                <span>Download PNG</span>
              </button>
              
              <button
                onClick={() => window.open(`/ubic/verify/${existingUBIC.ubicNumber}`, '_blank')}
                className="flex-1 flex items-center justify-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Eye className="h-5 w-5" />
                <span>Verify Online</span>
              </button>
            </div>
          </div>

          {/* Usage Instructions */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-4">
              How to Use Your UBIC Card
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-blue-900 mb-2">Digital Verification</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Share QR code for instant verification</li>
                  <li>• Use UBIC number for online applications</li>
                  <li>• Present digital card for business meetings</li>
                </ul>
              </div>
              <div>
                <h4 className="font-medium text-blue-900 mb-2">Physical Usage</h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Print PDF version for physical documents</li>
                  <li>• Include in business proposals</li>
                  <li>• Display at business premises</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Generate UBIC Section */
        <div className="space-y-6">
          {/* Requirements Check */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              UBIC Card Requirements
            </h2>
            
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-gray-700">Valid MSME Registration</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-gray-700">Approved Registration Status</span>
              </div>
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-gray-700">Complete Business Profile</span>
              </div>
            </div>
          </div>

          {/* Generate Button */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard className="h-8 w-8 text-purple-600" />
            </div>
            
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Generate Your UBIC Card
            </h3>
            <p className="text-gray-600 mb-6">
              Create your digital business identity card with QR verification
            </p>
            
            <button
              onClick={() => generateUBIC.mutate()}
              disabled={generateUBIC.isPending}
              className="bg-purple-600 text-white px-8 py-3 rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {generateUBIC.isPending ? 'Generating...' : 'Generate UBIC Card'}
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <QrCode className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">QR Verification</h3>
              <p className="text-sm text-gray-600">
                Instant verification through secure QR code scanning
              </p>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Download className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Multiple Formats</h3>
              <p className="text-sm text-gray-600">
                Download in PDF and PNG formats for different uses
              </p>
            </div>
            
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <CheckCircle className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Official Recognition</h3>
              <p className="text-sm text-gray-600">
                Government-issued digital identity for your business
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UBICGenerator;