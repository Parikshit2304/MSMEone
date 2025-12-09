import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { Shield, AlertCircle } from 'lucide-react';

interface AadhaarStepProps {
  form: UseFormReturn<any>;
}

const AadhaarStep: React.FC<AadhaarStepProps> = ({ form }) => {
  const { register, watch, formState: { errors } } = form;

  return (
    <div className="space-y-6">
      {/* Privacy Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Shield className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-blue-900 mb-2">
              Privacy & Security Notice
            </h3>
            <p className="text-sm text-blue-800">
              Your Aadhaar number will be encrypted and stored securely. We comply with all data protection regulations and will never share your personal information without your consent.
            </p>
          </div>
        </div>
      </div>

      {/* Consent Checkbox */}
      <div className="flex items-start space-x-3">
        <input
          type="checkbox"
          {...register('aadhaarConsent', { required: 'Consent is required to proceed' })}
          className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
        <label className="text-sm text-gray-700">
          I hereby give my consent for using my Aadhaar number for MSME registration and verification purposes as per the Aadhaar Act, 2016.
        </label>
      </div>
      {errors.aadhaarConsent && (
        <p className="text-red-600 text-sm flex items-center space-x-1">
          <AlertCircle className="h-4 w-4" />
          <span>{errors.aadhaarConsent.message}</span>
        </p>
      )}

      {/* Aadhaar Number Input */}
      <div>
        <label htmlFor="aadhaarNumber" className="block text-sm font-medium text-gray-700 mb-2">
          Aadhaar Number <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('aadhaarNumber', {
            required: 'Aadhaar number is required',
            pattern: {
              value: /^\d{12}$/,
              message: 'Aadhaar number must be exactly 12 digits'
            }
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="1234 5678 9012"
          maxLength={12}
        />
        {errors.aadhaarNumber && (
          <p className="text-red-600 text-sm mt-1 flex items-center space-x-1">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.aadhaarNumber.message}</span>
          </p>
        )}
      </div>

      {/* Entrepreneur Name */}
      <div>
        <label htmlFor="entrepreneurName" className="block text-sm font-medium text-gray-700 mb-2">
          Name of Entrepreneur (as per Aadhaar) <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('entrepreneurName', {
            required: 'Entrepreneur name is required',
            minLength: {
              value: 2,
              message: 'Name must be at least 2 characters'
            }
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter full name as per Aadhaar"
        />
        {errors.entrepreneurName && (
          <p className="text-red-600 text-sm mt-1 flex items-center space-x-1">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.entrepreneurName.message}</span>
          </p>
        )}
      </div>

      {/* Information Note */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-yellow-900 mb-1">
              Important Information
            </h4>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• Aadhaar verification is mandatory as per government regulations</li>
              <li>• Ensure the name matches exactly with your Aadhaar card</li>
              <li>• This step cannot be skipped or completed later</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AadhaarStep;