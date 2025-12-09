import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { ChevronLeft, ChevronRight, CheckCircle, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import axios from 'axios';
import { API_BASE_URL } from '../config/api';
import { useLanguage } from '../contexts/LanguageContext';

// Step Components
import AadhaarStep from '../components/registration/AadhaarStep';
import PANStep from '../components/registration/PANStep';
import PersonalStep from '../components/registration/PersonalStep';
import EnterpriseStep from '../components/registration/EnterpriseStep';
import BankStep from '../components/registration/BankStep';
import BusinessStep from '../components/registration/BusinessStep';
import LicenseSteps from '../components/registration/LicenseSteps';

interface RegistrationFormData {
  // Aadhaar Step
  aadhaarNumber: string;
  entrepreneurName: string;
  
  // PAN Step  
  panNumber: string;
  typeOfOrganisation: string;
  dobOrIncorpDate: string;
  
  // Personal Step
  mobileNumber: string;
  email: string;
  socialCategory: string;
  gender: string;
  speciallyAbled: string;
  
  // Enterprise Step
  enterpriseName: string;
  plantUnitName: string;
  flatDoorBlockNo: string;
  premiseBuildingName: string;
  villageTown: string;
  roadStreetLane: string;
  city: string;
  pin: string;
  state: string;
  district: string;
  
  // Bank Step
  accountNumber: string;
  ifscCode: string;
  bankName: string;
  
  // Business Step
  industryType: string | string[];
  businessType: string;
  totalAnnualTurnover: number;
  annualGoodsTurnover: number;
  annualServicesTurnover: number;
  plantAreaSqm: number;
  publicAccessPremises: string;
  
  // License Steps (conditional)
  [key: string]: any;
}

const steps = [
  { id: 1, name: 'Aadhaar Verification', required: true },
  { id: 2, name: 'PAN Verification', required: true },
  { id: 3, name: 'Personal Details', required: true },
  { id: 4, name: 'Enterprise Details', required: true },
  { id: 5, name: 'Bank Details', required: true },
  { id: 6, name: 'Business Details', required: true },
  { id: 7, name: 'License Registration', required: false },
];

const Registration: React.FC = () => {
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [formData, setFormData] = useState<Partial<RegistrationFormData>>({});
  const [loading, setLoading] = useState(false);
  const [isDraft, setIsDraft] = useState(false);

  const form = useForm<RegistrationFormData>({
    mode: 'onChange',
    defaultValues: formData
  });

  // Load existing draft on mount
  useEffect(() => {
    loadDraft();
  }, []);

  const loadDraft = async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/registration/draft/current`);
      if (response.data) {
        const draftData = response.data.formData;
        setFormData(draftData);
        form.reset(draftData);
        setIsDraft(true);
        toast.success('Loaded saved progress');
      }
    } catch (error) {
      // No draft found, start fresh
    }
  };

  const saveProgress = async (data: Partial<RegistrationFormData>) => {
    try {
      await axios.patch(`${API_BASE_URL}/registration/save`, {
        formData: data
      });
      toast.success('Progress saved');
    } catch (error) {
      toast.error('Failed to save progress');
    }
  };

  const validateStep = async (stepNumber: number): Promise<boolean> => {
    const currentData = form.getValues();
    
    switch (stepNumber) {
      case 1: // Aadhaar
        return !!(currentData.aadhaarNumber && currentData.entrepreneurName);
      case 2: // PAN
        return !!(currentData.panNumber && currentData.typeOfOrganisation && currentData.dobOrIncorpDate);
      case 3: // Personal
        return !!(currentData.mobileNumber && currentData.email && currentData.socialCategory && currentData.gender && currentData.speciallyAbled);
      case 4: // Enterprise
        return !!(currentData.enterpriseName && currentData.city && currentData.pin && currentData.state);
      case 5: // Bank
        return !!(currentData.accountNumber && currentData.bankName);
      case 6: // Business
        return !!(currentData.industryType && currentData.businessType && 
                 currentData.totalAnnualTurnover !== undefined && 
                 currentData.plantAreaSqm !== undefined && 
                 currentData.publicAccessPremises);
      default:
        return true;
    }
  };

  const handleNext = async () => {
    const currentData = form.getValues();
    const isStepValid = await validateStep(currentStep);
    
    if (!isStepValid) {
      toast.error('Please complete all required fields');
      return;
    }

    // Save progress
    const updatedFormData = { ...formData, ...currentData };
    setFormData(updatedFormData);
    await saveProgress(updatedFormData);

    // Mark step as completed
    if (!completedSteps.includes(currentStep)) {
      setCompletedSteps([...completedSteps, currentStep]);
    }

    // Move to next step
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepNumber: number) => {
    // Can only go to completed steps or the next step
    if (completedSteps.includes(stepNumber) || stepNumber === currentStep || stepNumber === currentStep + 1) {
      setCurrentStep(stepNumber);
    }
  };

  const handleSubmit = async () => {
    const currentData = form.getValues();
    const finalData = { ...formData, ...currentData };
    
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/registration/msme`, {
        formData: finalData
      });
      
      toast.success('Registration submitted successfully!');
      console.log('Registration response:', response.data);
      
      // Redirect to dashboard or success page
      window.location.href = '/dashboard';
      
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to submit registration');
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    const currentData = form.getValues();
    
    switch (currentStep) {
      case 1:
        return <AadhaarStep form={form} />;
      case 2:
        return <PANStep form={form} />;
      case 3:
        return <PersonalStep form={form} />;
      case 4:
        return <EnterpriseStep form={form} />;
      case 5:
        return <BankStep form={form} />;
      case 6:
        return <BusinessStep form={form} />;
      case 7:
        return <LicenseSteps form={form} formData={currentData} />;
      default:
        return null;
    }
  };

  const getStepStatus = (stepNumber: number) => {
    if (completedSteps.includes(stepNumber)) {
      return 'completed';
    } else if (stepNumber === currentStep) {
      return 'current';
    } else if (stepNumber < currentStep) {
      return 'available';
    } else {
      return 'upcoming';
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {t('reg.title')}
        </h1>
        <p className="text-gray-600">
          Complete all steps to register your MSME and access government schemes
        </p>
        {isDraft && (
          <div className="mt-2 flex items-center space-x-2 text-blue-600">
            <AlertCircle className="h-4 w-4" />
            <span className="text-sm">Continuing from saved progress</span>
          </div>
        )}
      </div>

      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <button
                onClick={() => handleStepClick(step.id)}
                disabled={getStepStatus(step.id) === 'upcoming'}
                className={`
                  flex items-center justify-center w-10 h-10 rounded-full text-sm font-medium transition-colors
                  ${getStepStatus(step.id) === 'completed' 
                    ? 'bg-green-600 text-white' 
                    : getStepStatus(step.id) === 'current' 
                    ? 'bg-blue-600 text-white' 
                    : getStepStatus(step.id) === 'available'
                    ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }
                `}
              >
                {getStepStatus(step.id) === 'completed' ? (
                  <CheckCircle className="h-5 w-5" />
                ) : (
                  step.id
                )}
              </button>
              
              {index < steps.length - 1 && (
                <div className={`
                  w-12 h-1 mx-2 rounded
                  ${completedSteps.includes(step.id) ? 'bg-green-600' : 'bg-gray-200'}
                `} />
              )}
            </div>
          ))}
        </div>
        
        <div className="mt-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Step {currentStep}: {steps[currentStep - 1]?.name}
          </h2>
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
        {renderStepContent()}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={handlePrevious}
          disabled={currentStep === 1}
          className="flex items-center space-x-2 px-6 py-3 text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="h-5 w-5" />
          <span>{t('common.previous')}</span>
        </button>

        <div className="text-sm text-gray-500">
          Step {currentStep} of {steps.length}
        </div>

        {currentStep < steps.length ? (
          <button
            type="button"
            onClick={handleNext}
            className="flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors"
          >
            <span>{t('common.next')}</span>
            <ChevronRight className="h-5 w-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={loading}
            className="flex items-center space-x-2 px-8 py-3 bg-green-600 text-white hover:bg-green-700 rounded-lg transition-colors disabled:opacity-50"
          >
            <span>{loading ? 'Submitting...' : t('common.submit')}</span>
            <CheckCircle className="h-5 w-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default Registration;