import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { Building, AlertCircle } from 'lucide-react';

interface EnterpriseStepProps {
  form: UseFormReturn<any>;
}

const EnterpriseStep: React.FC<EnterpriseStepProps> = ({ form }) => {
  const { register, formState: { errors } } = form;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <Building className="h-5 w-5 text-orange-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-orange-900 mb-2">
              Enterprise Details - Step 4
            </h3>
            <p className="text-sm text-orange-800">
              Provide details about your enterprise and business address.
            </p>
          </div>
        </div>
      </div>

      {/* Enterprise Name */}
      <div>
        <label htmlFor="enterpriseName" className="block text-sm font-medium text-gray-700 mb-2">
          Enterprise Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('enterpriseName', {
            required: 'Enterprise name is required'
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter enterprise name"
        />
        {errors.enterpriseName && (
          <p className="text-red-600 text-sm mt-1">{errors.enterpriseName.message}</p>
        )}
      </div>

      {/* Plant/Unit Name */}
      <div>
        <label htmlFor="plantUnitName" className="block text-sm font-medium text-gray-700 mb-2">
          Plant/Unit Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          {...register('plantUnitName', {
            required: 'Plant/Unit name is required'
          })}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter plant or unit name"
        />
        {errors.plantUnitName && (
          <p className="text-red-600 text-sm mt-1">{errors.plantUnitName.message}</p>
        )}
      </div>

      {/* Address Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Address of Enterprise
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Flat/Door/Block No */}
          <div>
            <label htmlFor="flatDoorBlockNo" className="block text-sm font-medium text-gray-700 mb-2">
              Flat/Door/Block No. <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register('flatDoorBlockNo', {
                required: 'Flat/Door/Block number is required'
              })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter flat/door/block number"
            />
            {errors.flatDoorBlockNo && (
              <p className="text-red-600 text-sm mt-1">{errors.flatDoorBlockNo.message}</p>
            )}
          </div>

          {/* Premise/Building Name */}
          <div>
            <label htmlFor="premiseBuildingName" className="block text-sm font-medium text-gray-700 mb-2">
              Premise/Building Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register('premiseBuildingName', {
                required: 'Premise/Building name is required'
              })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter premise or building name"
            />
            {errors.premiseBuildingName && (
              <p className="text-red-600 text-sm mt-1">{errors.premiseBuildingName.message}</p>
            )}
          </div>

          {/* Village/Town */}
          <div>
            <label htmlFor="villageTown" className="block text-sm font-medium text-gray-700 mb-2">
              Village/Town
            </label>
            <input
              type="text"
              {...register('villageTown')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter village or town"
            />
          </div>

          {/* Road/Street/Lane */}
          <div>
            <label htmlFor="roadStreetLane" className="block text-sm font-medium text-gray-700 mb-2">
              Road/Street/Lane
            </label>
            <input
              type="text"
              {...register('roadStreetLane')}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter road/street/lane"
            />
          </div>

          {/* City */}
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
              City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register('city', {
                required: 'City is required'
              })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter city"
            />
            {errors.city && (
              <p className="text-red-600 text-sm mt-1">{errors.city.message}</p>
            )}
          </div>

          {/* PIN Code */}
          <div>
            <label htmlFor="pin" className="block text-sm font-medium text-gray-700 mb-2">
              PIN Code <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register('pin', {
                required: 'PIN code is required',
                pattern: {
                  value: /^\d{6}$/,
                  message: 'PIN code must be 6 digits'
                }
              })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="110001"
              maxLength={6}
            />
            {errors.pin && (
              <p className="text-red-600 text-sm mt-1">{errors.pin.message}</p>
            )}
          </div>

          {/* State */}
          <div>
            <label htmlFor="state" className="block text-sm font-medium text-gray-700 mb-2">
              State <span className="text-red-500">*</span>
            </label>
            <select
              {...register('state', {
                required: 'State is required'
              })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select state</option>
              <option value="Delhi">Delhi</option>
              <option value="Haryana">Haryana</option>
              <option value="Punjab">Punjab</option>
              <option value="Uttar Pradesh">Uttar Pradesh</option>
              {/* Add more states as needed */}
            </select>
            {errors.state && (
              <p className="text-red-600 text-sm mt-1">{errors.state.message}</p>
            )}
          </div>

          {/* District */}
          <div>
            <label htmlFor="district" className="block text-sm font-medium text-gray-700 mb-2">
              District <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register('district', {
                required: 'District is required'
              })}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              placeholder="Enter district"
            />
            {errors.district && (
              <p className="text-red-600 text-sm mt-1">{errors.district.message}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnterpriseStep;