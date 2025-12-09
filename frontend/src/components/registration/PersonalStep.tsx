import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { AlertCircle, User } from 'lucide-react';

interface PersonalStepProps {
  form: UseFormReturn<any>;
}

const PersonalStep: React.FC<PersonalStepProps> = ({ form }) => {
  const { register, formState: { errors } } = form;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <User className="h-5 w-5 text-purple-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-purple-900 mb-2">
              Personal Details - Step 3
            </h3>
            <p className="text-sm text-purple-800">
              Provide your personal contact and demographic information.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mobile Number */}
        <div>
          <label htmlFor="mobileNumber" className="block text-sm font-medium text-gray-700 mb-2">
            Mobile Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            {...register('mobileNumber', {
              required: 'Mobile number is required',
              pattern: {
                value: /^[6-9]\d{9}$/,
                message: 'Enter valid 10-digit mobile number'
              }
            })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="9876543210"
          />
          {errors.mobileNumber && (
            <p className="text-red-600 text-sm mt-1">{errors.mobileNumber.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter valid email address'
              }
            })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            placeholder="your@email.com"
          />
          {errors.email && (
            <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>
      </div>

      {/* Social Category */}
      <div>
        <label htmlFor="socialCategory" className="block text-sm font-medium text-gray-700 mb-2">
          Social Category <span className="text-red-500">*</span>
        </label>
        <select
          {...register('socialCategory', {
            required: 'Please select social category'
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select social category</option>
          <option value="General">General</option>
          <option value="OBC">OBC</option>
          <option value="SC">SC</option>
          <option value="ST">ST</option>
        </select>
        {errors.socialCategory && (
          <p className="text-red-600 text-sm mt-1">{errors.socialCategory.message}</p>
        )}
      </div>

      {/* Gender */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Gender <span className="text-red-500">*</span>
        </label>
        <div className="space-y-2">
          {['Male', 'Female', 'Prefer not to say'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                value={option}
                {...register('gender', {
                  required: 'Please select gender'
                })}
                className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">{option}</span>
            </label>
          ))}
        </div>
        {errors.gender && (
          <p className="text-red-600 text-sm mt-1">{errors.gender.message}</p>
        )}
      </div>

      {/* Specially Abled */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Specially Abled <span className="text-red-500">*</span>
        </label>
        <div className="space-y-2">
          {['Yes', 'No'].map((option) => (
            <label key={option} className="flex items-center">
              <input
                type="radio"
                value={option}
                {...register('speciallyAbled', {
                  required: 'Please select an option'
                })}
                className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
              />
              <span className="ml-2 text-sm text-gray-700">{option}</span>
            </label>
          ))}
        </div>
        {errors.speciallyAbled && (
          <p className="text-red-600 text-sm mt-1">{errors.speciallyAbled.message}</p>
        )}
      </div>
    </div>
  );
};

export default PersonalStep;