import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { CreditCard, AlertCircle } from 'lucide-react';

interface BankStepProps {
  form: UseFormReturn<any>;
}

const BankStep: React.FC<BankStepProps> = ({ form }) => {
  const { register, formState: { errors } } = form;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <CreditCard className="h-5 w-5 text-indigo-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-indigo-900 mb-2">
              Bank Details - Step 5
            </h3>
            <p className="text-sm text-indigo-800">
              Provide your business bank account details for scheme benefits and transactions.
            </p>
          </div>
        </div>
      </div>

      {/* Account Number */}
      <div>
        <label htmlFor="accountNumber" className="block text-sm font-medium text-gray-700 mb-2">
          Bank Account Number <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('accountNumber', {
            required: 'Account number is required',
            minLength: {
              value: 9,
              message: 'Account number must be at least 9 digits'
            },
            maxLength: {
              value: 18,
              message: 'Account number cannot exceed 18 digits'
            }
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter bank account number"
        />
        {errors.accountNumber && (
          <p className="text-red-600 text-sm mt-1 flex items-center space-x-1">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.accountNumber.message}</span>
          </p>
        )}
      </div>

      {/* IFSC Code */}
      <div>
        <label htmlFor="ifscCode" className="block text-sm font-medium text-gray-700 mb-2">
          IFSC Code
        </label>
        <input
          type="text"
          {...register('ifscCode', {
            pattern: {
              value: /^[A-Z]{4}0[A-Z0-9]{6}$/,
              message: 'Invalid IFSC code format (e.g., ABCD0123456)'
            }
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 uppercase"
          placeholder="ABCD0123456"
          maxLength={11}
          style={{ textTransform: 'uppercase' }}
        />
        {errors.ifscCode && (
          <p className="text-red-600 text-sm mt-1 flex items-center space-x-1">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.ifscCode.message}</span>
          </p>
        )}
      </div>

      {/* Bank Name */}
      <div>
        <label htmlFor="bankName" className="block text-sm font-medium text-gray-700 mb-2">
          Bank Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('bankName', {
            required: 'Bank name is required'
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter bank name"
        />
        {errors.bankName && (
          <p className="text-red-600 text-sm mt-1 flex items-center space-x-1">
            <AlertCircle className="h-4 w-4" />
            <span>{errors.bankName.message}</span>
          </p>
        )}
      </div>

      {/* Information Note */}
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <AlertCircle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-yellow-900 mb-1">
              Bank Account Guidelines
            </h4>
            <ul className="text-sm text-yellow-800 space-y-1">
              <li>• Use business bank account (not personal account)</li>
              <li>• Account should be active and in good standing</li>
              <li>• IFSC code helps in faster transaction processing</li>
              <li>• Account will be used for scheme benefits and subsidies</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BankStep;