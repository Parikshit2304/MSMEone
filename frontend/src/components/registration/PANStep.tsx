import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { AlertCircle, CreditCard } from 'lucide-react';

interface PANStepProps {
  form: UseFormReturn<any>;
}

const organisationTypes = [
  'Proprietary',
  'Hindu Undivided Family',
  'Partnership',
  'Co-operative',
  'Pvt. Ltd. Company',
  'Public Ltd. Company',
  'Self Help Group',
  'Limited Liability Partnership',
  'Society',
  'Trust',
  'Others'
];

const PANStep: React.FC<PANStepProps> = ({ form }) => {
  const { register, formState: { errors } } = form;

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <CreditCard className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-green-900 mb-2">
              PAN Verification - Step 2
            </h3>
            <p className="text-sm text-green-800">
              PAN verification is mandatory after Aadhaar verification. Please ensure all details match with your PAN card.
            </p>
          </div>
        </div>
      </div>

      {/* PAN Number */}
      <div>
        <label htmlFor="panNumber" className="block text-sm font-medium text-gray-700 mb-2">
          PAN Number <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('panNumber', {
            required: 'PAN number is required',
            pattern: {
              value: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
              message: 'Invalid PAN format. Format: ABCDE1234F'
            }
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 uppercase"
          placeholder="ABCDE1234F"
          maxLength={10}
          style={{ textTransform: 'uppercase' }}
        />
        {errors.panNumber && (
          <p className="text-red-600 text-sm mt-1 flex items-center space-x-1">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.panNumber.message}</span>
          </p>
        )}
      </div>

      {/* Type of Organisation */}
      <div>
        <label htmlFor="typeOfOrganisation" className="block text-sm font-medium text-gray-700 mb-2">
          Type of Organisation <span className="text-red-500">*</span>
        </label>
        <select
          {...register('typeOfOrganisation', {
            required: 'Please select organisation type'
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select organisation type</option>
          {organisationTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.typeOfOrganisation && (
          <p className="text-red-600 text-sm mt-1 flex items-center space-x-1">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.typeOfOrganisation.message}</span>
          </p>
        )}
      </div>

      {/* Date of Birth / Date of Incorporation */}
      <div>
        <label htmlFor="dobOrIncorpDate" className="block text-sm font-medium text-gray-700 mb-2">
          Date of Birth / Date of Incorporation (as per PAN) <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          {...register('dobOrIncorpDate', {
            required: 'Date is required'
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
        {errors.dobOrIncorpDate && (
          <p className="text-red-600 text-sm mt-1 flex items-center space-x-1">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.dobOrIncorpDate.message}</span>
          </p>
        )}
      </div>

      {/* Information Note */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-blue-900 mb-1">
              PAN Verification Guidelines
            </h4>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• PAN number must be valid and active</li>
              <li>• Organisation type should match with PAN card</li>
              <li>• Date should match exactly with PAN records</li>
              <li>• PAN verification is mandatory before proceeding further</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PANStep;