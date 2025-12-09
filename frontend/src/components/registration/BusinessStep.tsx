import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { Briefcase, AlertCircle } from 'lucide-react';

interface BusinessStepProps {
  form: UseFormReturn<any>;
}

const industryTypes = [
  'Food Products',
  'Pharmaceuticals',
  'Manufacturing',
  'Services',
  'Retail',
  'E-commerce',
  'Textiles',
  'Medical Devices',
  'Cosmetics',
  'IT Services',
  'Consulting',
  'Trading'
];

const BusinessStep: React.FC<BusinessStepProps> = ({ form }) => {
  const { register, watch, formState: { errors } } = form;
  
  const plantArea = watch('plantAreaSqm');
  const industryType = watch('industryType');
  const goodsTurnover = watch('annualGoodsTurnover');
  const servicesTurnover = watch('annualServicesTurnover');
  const publicAccess = watch('publicAccessPremises');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Briefcase className="h-5 w-5 text-teal-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-teal-900 mb-2">
              Business Details - Step 6
            </h3>
            <p className="text-sm text-teal-800">
              Provide detailed information about your business operations and turnover.
            </p>
          </div>
        </div>
      </div>

      {/* Industry Type */}
      <div>
        <label htmlFor="industryType" className="block text-sm font-medium text-gray-700 mb-2">
          Industry Type <span className="text-red-500">*</span>
        </label>
        <select
          {...register('industryType', {
            required: 'Industry type is required'
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select industry type</option>
          {industryTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        {errors.industryType && (
          <p className="text-red-600 text-sm mt-1">{errors.industryType.message}</p>
        )}
      </div>

      {/* Business Type */}
      <div>
        <label htmlFor="businessType" className="block text-sm font-medium text-gray-700 mb-2">
          Business Type <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('businessType', {
            required: 'Business type is required'
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="e.g., Food Processing, Software Development"
        />
        {errors.businessType && (
          <p className="text-red-600 text-sm mt-1">{errors.businessType.message}</p>
        )}
      </div>

      {/* Turnover Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Annual Turnover (in INR)
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Total Annual Turnover */}
          <div>
            <label htmlFor="totalAnnualTurnover" className="block text-sm font-medium text-gray-700 mb-2">
              Total Annual Turnover <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              {...register('totalAnnualTurnover', {
                required: 'Total turnover is required',
                min: {
                  value: 0,
                  message: 'Turnover must be positive'
                }
              })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="5000000"
            />
            {errors.totalAnnualTurnover && (
              <p className="text-red-600 text-sm mt-1">{errors.totalAnnualTurnover.message}</p>
            )}
          </div>

          {/* Annual Goods Turnover */}
          <div>
            <label htmlFor="annualGoodsTurnover" className="block text-sm font-medium text-gray-700 mb-2">
              Annual Goods Turnover <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              {...register('annualGoodsTurnover', {
                required: 'Goods turnover is required',
                min: {
                  value: 0,
                  message: 'Turnover must be positive'
                }
              })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="3000000"
            />
            {errors.annualGoodsTurnover && (
              <p className="text-red-600 text-sm mt-1">{errors.annualGoodsTurnover.message}</p>
            )}
          </div>

          {/* Annual Services Turnover */}
          <div>
            <label htmlFor="annualServicesTurnover" className="block text-sm font-medium text-gray-700 mb-2">
              Annual Services Turnover <span className="text-red-500">*</span>
            </label>
            <input
              type="number"
              {...register('annualServicesTurnover', {
                required: 'Services turnover is required',
                min: {
                  value: 0,
                  message: 'Turnover must be positive'
                }
              })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="2000000"
            />
            {errors.annualServicesTurnover && (
              <p className="text-red-600 text-sm mt-1">{errors.annualServicesTurnover.message}</p>
            )}
          </div>
        </div>
      </div>

      {/* Plant Area */}
      <div>
        <label htmlFor="plantAreaSqm" className="block text-sm font-medium text-gray-700 mb-2">
          Plant Area (in Square Meters) <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          {...register('plantAreaSqm', {
            required: 'Plant area is required',
            min: {
              value: 1,
              message: 'Plant area must be at least 1 sq.m'
            }
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="500"
        />
        {errors.plantAreaSqm && (
          <p className="text-red-600 text-sm mt-1">{errors.plantAreaSqm.message}</p>
        )}
      </div>

      {/* Public Access Premises */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Public Access Premises <span className="text-red-500">*</span>
        </label>
        <div className="space-y-2">
          {['Yes', 'No'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                value={option}
                {...register('publicAccessPremises', {
                  required: 'Please select an option'
                })}
                className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">{option}</span>
            </label>
          ))}
        </div>
        {errors.publicAccessPremises && (
          <p className="text-red-600 text-sm mt-1">{errors.publicAccessPremises.message}</p>
        )}
      </div>

      {/* Conditional License Preview */}
      {(plantArea > 250 || industryType === 'Food Products' || industryType === 'Manufacturing' || 
        (goodsTurnover > 2000000) || (servicesTurnover > 1000000) || publicAccess === 'Yes' ||
        ['Pharmaceuticals', 'Medical Devices', 'Cosmetics'].includes(industryType)) && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-medium text-blue-900 mb-2">
                Additional License Registrations Required
              </h4>
              <p className="text-sm text-blue-800 mb-3">
                Based on your business details, the following license sections will appear in the next step:
              </p>
              <ul className="text-sm text-blue-800 space-y-1">
                {industryType === 'Food Products' && <li>• FSSAI Registration (Food business)</li>}
                {industryType === 'Manufacturing' && <li>• DPCC Registration (Manufacturing industry)</li>}
                {plantArea > 250 && <li>• Factory License (Plant area Greater than 250 sq.m)</li>}
                {(goodsTurnover > 2000000 || servicesTurnover > 1000000) && <li>• GST Registration (Turnover threshold exceeded)</li>}
                {publicAccess === 'Yes' && <li>• Fire NOC (Public access premises)</li>}
                {['Pharmaceuticals', 'Medical Devices', 'Cosmetics'].includes(industryType) && <li>• Drug License (Pharmaceutical/Medical/Cosmetics)</li>}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BusinessStep;