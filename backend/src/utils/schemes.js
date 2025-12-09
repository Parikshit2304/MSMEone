const evaluateSchemeEligibility = (scheme, businessProfile, registration) => {
  try {
    const eligibility = scheme.eligibility;
    const isEligible = evaluateConditions(eligibility, businessProfile, registration);
    
    // Check for conditional eligibility
    let conditionalEligibility = null;
    if (!isEligible) {
      const missingRequirements = checkMissingRequirements(eligibility, businessProfile, registration);
      if (missingRequirements.length > 0) {
        conditionalEligibility = { missing: missingRequirements };
      }
    }

    return {
      schemeName: scheme.name,
      level: scheme.level,
      implementingAgency: scheme.agency,
      category: scheme.category,
      benefitsOffered: scheme.benefits,
      whyEligible: isEligible ? generateEligibilityReason(eligibility, businessProfile) : null,
      howToApply: [
        "Step 1: Login to the portal and navigate to Schemes section",
        "Step 2: Click 'Apply Now' for the selected scheme",
        "Step 3: Fill the application form with required details",
        "Step 4: Upload necessary documents",
        "Step 5: Submit application and track status"
      ],
      applicationLink: scheme.applyLink,
      importantDates: {
        applyBy: scheme.deadline
      },
      eligible: isEligible,
      conditionalEligibility
    };
  } catch (error) {
    console.error('Error evaluating scheme eligibility:', error);
    return {
      schemeName: scheme.name,
      level: scheme.level,
      category: scheme.category,
      eligible: false,
      error: 'Failed to evaluate eligibility'
    };
  }
};

const evaluateConditions = (eligibility, businessProfile, registration) => {
  if (!eligibility || !eligibility.conditions) {
    return true; // No conditions means eligible
  }

  const { logic = 'AND', conditions } = eligibility;
  
  const results = conditions.map(condition => {
    return evaluateSingleCondition(condition, businessProfile, registration);
  });

  return logic === 'OR' 
    ? results.some(result => result)
    : results.every(result => result);
};

const evaluateSingleCondition = (condition, businessProfile, registration) => {
  const { field, operator, value } = condition;
  const fieldValue = getFieldValue(field, businessProfile, registration);

  switch (operator) {
    case 'equals':
      return fieldValue === value;
    case 'not_equals':
      return fieldValue !== value;
    case 'includes':
      return Array.isArray(fieldValue) 
        ? fieldValue.includes(value)
        : fieldValue && fieldValue.toString().toLowerCase().includes(value.toLowerCase());
    case 'not_includes':
      return Array.isArray(fieldValue)
        ? !fieldValue.includes(value)
        : !fieldValue || !fieldValue.toString().toLowerCase().includes(value.toLowerCase());
    case '<=':
      return parseFloat(fieldValue) <= parseFloat(value);
    case '>=':
      return parseFloat(fieldValue) >= parseFloat(value);
    case '<':
      return parseFloat(fieldValue) < parseFloat(value);
    case '>':
      return parseFloat(fieldValue) > parseFloat(value);
    default:
      return false;
  }
};

const getFieldValue = (field, businessProfile, registration) => {
  // First check business profile (form data)
  if (businessProfile[field] !== undefined) {
    return businessProfile[field];
  }
  
  // Then check registration data
  if (registration[field] !== undefined) {
    return registration[field];
  }

  // Handle special cases
  switch (field) {
    case 'hasGSTIN':
      return !!registration.gstin;
    case 'hasFSSAI':
      return !!registration.fssaiNo;
    case 'hasDPCC':
      return !!registration.dpccNo;
    case 'hasFactory':
      return !!registration.factoryRegNo;
    case 'hasFireNOC':
      return !!registration.fireNocNo;
    case 'hasDrugLicense':
      return !!registration.drugLicNo;
    case 'registrationStatus':
      return registration.status;
    default:
      return null;
  }
};

const checkMissingRequirements = (eligibility, businessProfile, registration) => {
  const missing = [];
  
  if (!eligibility || !eligibility.conditions) {
    return missing;
  }

  eligibility.conditions.forEach(condition => {
    const { field, operator, value } = condition;
    
    // Check if failure is due to missing license/registration
    if (field === 'hasGSTIN' && !registration.gstin) {
      missing.push('GSTIN');
    } else if (field === 'hasFSSAI' && !registration.fssaiNo) {
      missing.push('FSSAI License');
    } else if (field === 'hasDPCC' && !registration.dpccNo) {
      missing.push('DPCC Consent');
    } else if (field === 'hasFactory' && !registration.factoryRegNo) {
      missing.push('Factory License');
    } else if (field === 'hasFireNOC' && !registration.fireNocNo) {
      missing.push('Fire NOC');
    } else if (field === 'hasDrugLicense' && !registration.drugLicNo) {
      missing.push('Drug License');
    } else if (field === 'registrationStatus' && registration.status !== 'approved') {
      missing.push('Approved MSME Registration');
    }
  });

  return [...new Set(missing)]; // Remove duplicates
};

const generateEligibilityReason = (eligibility, businessProfile) => {
  const reasons = [];
  
  if (businessProfile.industryType) {
    reasons.push(`Industry: ${Array.isArray(businessProfile.industryType) ? businessProfile.industryType.join(', ') : businessProfile.industryType}`);
  }
  
  if (businessProfile.state) {
    reasons.push(`Location: ${businessProfile.state}`);
  }
  
  if (businessProfile.totalAnnualTurnover) {
    reasons.push(`Annual Turnover: ₹${businessProfile.totalAnnualTurnover.toLocaleString()}`);
  }

  return reasons.join('; ');
};

module.exports = {
  evaluateSchemeEligibility
};