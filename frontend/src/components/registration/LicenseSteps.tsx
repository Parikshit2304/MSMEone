import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { FileText, AlertCircle, CheckCircle } from 'lucide-react';

interface LicenseStepsProps {
  form: UseFormReturn<any>;
  formData: any;
}

const LicenseSteps: React.FC<LicenseStepsProps> = ({ form, formData }) => {
  const { register, formState: { errors } } = form;

  // Determine which license sections to show
  const shouldShowFSSAI = formData.industryType === 'Food Products';
  const shouldShowDPCC = formData.industryType === 'Manufacturing';
  const shouldShowFactory = formData.plantAreaSqm > 250;
  const shouldShowGST = (formData.annualGoodsTurnover > 2000000) || (formData.annualServicesTurnover > 1000000);
  const shouldShowFireNOC = formData.publicAccessPremises === 'Yes';
  const shouldShowDrug = ['Pharmaceuticals', 'Medical Devices', 'Cosmetics'].includes(formData.industryType);

  const activeLicenses = [
    { name: 'FSSAI', show: shouldShowFSSAI },
    { name: 'DPCC', show: shouldShowDPCC },
    { name: 'Factory', show: shouldShowFactory },
    { name: 'GST', show: shouldShowGST },
    { name: 'FireNOC', show: shouldShowFireNOC },
    { name: 'Drug', show: shouldShowDrug }
  ].filter(license => license.show);

  if (activeLicenses.length === 0) {
    return (
      <div className="text-center py-8">
        <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No Additional Licenses Required
        </h3>
        <p className="text-gray-600">
          Based on your business details, no additional license registrations are needed. You can proceed to submit your MSME registration.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <FileText className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-sm font-medium text-green-900 mb-2">
              License Registration - Step 7
            </h3>
            <p className="text-sm text-green-800">
              Complete the required license registrations based on your business type and operations.
            </p>
          </div>
        </div>
      </div>

      {/* FSSAI Registration */}
      {shouldShowFSSAI && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <FileText className="h-5 w-5 text-orange-600" />
            <span>FSSAI Registration - Food Products Industry</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nature of Business Category <span className="text-red-500">*</span>
              </label>
              <select
                {...register('natureOfBusinessCategory', { required: shouldShowFSSAI })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select category</option>
                <option value="Manufacturer">Manufacturer</option>
                <option value="Processor">Processor</option>
                <option value="Retailer">Retailer</option>
                <option value="Distributor">Distributor</option>
                <option value="Importer">Importer</option>
                <option value="Exporter">Exporter</option>
                <option value="Storage">Storage</option>
                <option value="Catering">Catering</option>
                <option value="Online Food Business">Online Food Business</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type of Food Products Handled <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                {...register('typeOfFoodProductsHandled', { required: shouldShowFSSAI })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Packaged Foods, Beverages"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Production Capacity
              </label>
              <input
                type="text"
                {...register('productionCapacity')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., 1000 kg/day"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Source of Water
              </label>
              <select
                {...register('sourceOfWater')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select source</option>
                <option value="Municipal">Municipal</option>
                <option value="Borewell">Borewell</option>
                <option value="Packaged Water">Packaged Water</option>
                <option value="Others">Others</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* DPCC Registration */}
      {shouldShowDPCC && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <FileText className="h-5 w-5 text-green-600" />
            <span>DPCC Registration - Manufacturing Industries</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Water Consumption (KLD) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                {...register('waterConsumptionKLD', { required: shouldShowDPCC })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="10"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Wastewater Generation (KLD) <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                {...register('wastewaterGenerationKLD', { required: shouldShowDPCC })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="8"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Air Emissions
              </label>
              <div className="space-y-2">
                {['Yes', 'No'].map((option) => (
                  <label key={option} className="flex items-center">
                    <input
                      type="radio"
                      value={option}
                      {...register('airEmissions')}
                      className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Solid Waste (Kg/Day)
              </label>
              <input
                type="number"
                {...register('solidWasteKgPerDay')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="50"
              />
            </div>
          </div>
        </div>
      )}

      {/* GST Registration */}
      {shouldShowGST && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <FileText className="h-5 w-5 text-blue-600" />
            <span>GST Registration - Turnover Threshold Exceeded</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                GSTIN (if already registered)
              </label>
              <input
                type="text"
                {...register('gstin')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="07ABCDE1234F1Z5"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nature of Supply
              </label>
              <select
                {...register('natureOfSupply')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select nature</option>
                <option value="Intra-State">Intra-State</option>
                <option value="Inter-State">Inter-State</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Authorized Signatory Full Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                {...register('authSignFullName', { required: shouldShowGST })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Designation <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                {...register('authSignDesignation', { required: shouldShowGST })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Proprietor, Director"
              />
            </div>
          </div>
        </div>
      )}

      {/* Factory License */}
      {shouldShowFactory && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <FileText className="h-5 w-5 text-purple-600" />
            <span>Factory License - Plant Area Greater than 250 sq.m</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Installed Horsepower <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                {...register('installedHorsepower', { required: shouldShowFactory })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="25"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Workers <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                {...register('numberOfWorkers', { required: shouldShowFactory })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="15"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Safety Officer Name
              </label>
              <input
                type="text"
                {...register('safetyOfficerName')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter safety officer name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Structural Stability Certificate No.
              </label>
              <input
                type="text"
                {...register('structuralStabilityCertNo')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Enter certificate number"
              />
            </div>
          </div>
        </div>
      )}

      {/* Fire NOC */}
      {shouldShowFireNOC && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <FileText className="h-5 w-5 text-red-600" />
            <span>Fire NOC Registration - Public Access Premises</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type of Occupancy <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                {...register('typeOfOccupancy', { required: shouldShowFireNOC })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Commercial, Industrial"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Number of Floors <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                {...register('numberOfFloors', { required: shouldShowFireNOC })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fire Fighting Equipment Installed
              </label>
              <input
                type="text"
                {...register('fireFightingEquipmentInstalled')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="e.g., Fire Extinguishers, Sprinkler System"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Last Fire Safety Drill Date
              </label>
              <input
                type="date"
                {...register('lastFireSafetyDrillDate')}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* Drug License */}
      {shouldShowDrug && (
        <div className="bg-white border border-gray-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center space-x-2">
            <FileText className="h-5 w-5 text-pink-600" />
            <span>Drug License Registration - Pharma/Medical/Cosmetics</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Drug License Type <span className="text-red-500">*</span>
              </label>
              <select
                {...register('drugLicenceType', { required: shouldShowDrug })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="">Select type</option>
                <option value="Retail">Retail</option>
                <option value="Wholesale">Wholesale</option>
                <option value="Manufacturing">Manufacturing</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pharmacist Name and Registration No. <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                {...register('pharmacistNameAndRegNo', { required: shouldShowDrug })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="Name - Registration No."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Cold Storage Available
              </label>
              <div className="space-y-2">
                {['Yes', 'No'].map((option) => (
                  <label key={option} className="flex items-center">
                    <input
                      type="radio"
                      value={option}
                      {...register('coldStorageAvailable')}
                      className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="ml-2 text-sm text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Summary */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">
          License Registration Summary
        </h4>
        <p className="text-sm text-gray-600 mb-3">
          The following licenses will be processed based on your business details:
        </p>
        <div className="flex flex-wrap gap-2">
          {activeLicenses.map((license) => (
            <span
              key={license.name}
              className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full"
            >
              {license.name} Registration
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LicenseSteps;