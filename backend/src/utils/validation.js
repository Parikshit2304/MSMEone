const validateMSMEForm = (formData) => {
  const errors = [];
  const required = [
    'aadhaarNumber',
    'entrepreneurName', 
    'panNumber',
    'typeOfOrganisation',
    'dobOrIncorpDate',
    'mobileNumber',
    'email',
    'socialCategory',
    'gender',
    'speciallyAbled',
    'enterpriseName',
    'plantUnitName',
    'flatDoorBlockNo',
    'premiseBuildingName',
    'city',
    'pin',
    'state',
    'district',
    'accountNumber',
    'bankName',
    'industryType',
    'businessType',
    'totalAnnualTurnover',
    'annualGoodsTurnover',
    'annualServicesTurnover',
    'plantAreaSqm',
    'publicAccessPremises'
  ];

  // Check required fields
  required.forEach(field => {
    if (!formData[field]) {
      errors.push(`${field} is required`);
    }
  });

  // Validate formats
  if (formData.aadhaarNumber && !/^\d{12}$/.test(formData.aadhaarNumber)) {
    errors.push('Invalid Aadhaar number format');
  }

  if (formData.panNumber && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(formData.panNumber)) {
    errors.push('Invalid PAN number format');
  }

  if (formData.pin && !/^\d{6}$/.test(formData.pin)) {
    errors.push('Invalid PIN code format');
  }

  if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.push('Invalid email format');
  }

  // Validate conditional license sections
  if (shouldShowLicenseSection('FSSAI', formData)) {
    const fssaiFields = ['natureOfBusinessCategory', 'typeOfFoodProductsHandled'];
    fssaiFields.forEach(field => {
      if (!formData[field]) {
        errors.push(`${field} is required for FSSAI registration`);
      }
    });
  }

  if (shouldShowLicenseSection('GST', formData)) {
    const gstFields = ['authSignFullName', 'authSignDesignation'];
    gstFields.forEach(field => {
      if (!formData[field]) {
        errors.push(`${field} is required for GST registration`);
      }
    });
  }

  if (shouldShowLicenseSection('DPCC', formData)) {
    const dpccFields = ['waterConsumptionKLD', 'wastewaterGenerationKLD'];
    dpccFields.forEach(field => {
      if (formData[field] === undefined || formData[field] === null) {
        errors.push(`${field} is required for DPCC registration`);
      }
    });
  }

  if (shouldShowLicenseSection('Factory', formData)) {
    const factoryFields = ['installedHorsepower', 'numberOfWorkers'];
    factoryFields.forEach(field => {
      if (!formData[field]) {
        errors.push(`${field} is required for Factory License`);
      }
    });
  }

  if (shouldShowLicenseSection('FireNOC', formData)) {
    const fireFields = ['typeOfOccupancy', 'numberOfFloors'];
    fireFields.forEach(field => {
      if (!formData[field]) {
        errors.push(`${field} is required for Fire NOC`);
      }
    });
  }

  if (shouldShowLicenseSection('Drug', formData)) {
    const drugFields = ['drugLicenceType', 'pharmacistNameAndRegNo'];
    drugFields.forEach(field => {
      if (!formData[field]) {
        errors.push(`${field} is required for Drug License`);
      }
    });
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

const shouldShowLicenseSection = (licenseType, formData) => {
  switch (licenseType) {
    case 'FSSAI':
      return Array.isArray(formData.industryType) 
        ? formData.industryType.includes('Food Products')
        : formData.industryType === 'Food Products';
    
    case 'DPCC':
      return Array.isArray(formData.industryType)
        ? formData.industryType.includes('Manufacturing')
        : formData.industryType === 'Manufacturing';
    
    case 'Factory':
      return formData.plantAreaSqm > 250;
    
    case 'GST':
      return (formData.annualGoodsTurnover > 2000000) || (formData.annualServicesTurnover > 1000000);
    
    case 'FireNOC':
      return formData.publicAccessPremises === 'Yes';
    
    case 'Drug':
      const drugIndustries = ['Pharmaceuticals', 'Medical Devices', 'Cosmetics'];
      return Array.isArray(formData.industryType)
        ? formData.industryType.some(industry => drugIndustries.includes(industry))
        : drugIndustries.includes(formData.industryType);
    
    default:
      return false;
  }
};

module.exports = {
  validateMSMEForm,
  shouldShowLicenseSection
};