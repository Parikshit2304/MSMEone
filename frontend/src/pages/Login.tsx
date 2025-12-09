import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import toast from 'react-hot-toast';
import { Building, Shield, Users, FileText } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { API_BASE_URL } from '../config/api';

interface LoginFormData {
  type: 'aadhaar' | 'pan' | 'udyam';
  identifier: string;
  contact: {
    phone?: string;
    email?: string;
  };
}

interface OTPFormData {
  otp: string;
}

const loginSchema = yup.object({
  type: yup.string().oneOf(['aadhaar', 'pan', 'udyam']).required(),
  identifier: yup.string().required('Identifier is required'),
  contact: yup.object({
    phone: yup.string().when('$requirePhone', {
      is: true,
      then: (schema) => schema.matches(/^[6-9]\d{9}$/, 'Invalid phone number').required()
    }),
    email: yup.string().when('$requireEmail', {
      is: true,
      then: (schema) => schema.email('Invalid email').required()
    })
  })
});

const otpSchema = yup.object({
  otp: yup.string().matches(/^\d{6}$/, 'OTP must be 6 digits').required()
});

const Login: React.FC = () => {
  const { login } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const [step, setStep] = useState<'login' | 'otp'>('login');
  const [loginData, setLoginData] = useState<LoginFormData | null>(null);
  const [loading, setLoading] = useState(false);

  const loginForm = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
    defaultValues: {
      type: 'aadhaar',
      identifier: '',
      contact: {}
    }
  });

  const otpForm = useForm<OTPFormData>({
    resolver: yupResolver(otpSchema)
  });

  const handleLogin = async (data: LoginFormData) => {
    setLoading(true);
    try {
      await axios.post(`${API_BASE_URL}/auth/login`, data);
      setLoginData(data);
      setStep('otp');
      toast.success('OTP sent successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleOTPVerification = async (data: OTPFormData) => {
    if (!loginData) return;

    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/auth/verify-otp`, {
        type: loginData.type,
        identifier: loginData.identifier,
        otp: data.otp
      });

      login(response.data.token, response.data.user);
      toast.success('Login successful!');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  const getIdentifierValidation = (type: string) => {
    switch (type) {
      case 'aadhaar':
        return { pattern: /^\d{12}$/, message: 'Aadhaar must be 12 digits' };
      case 'pan':
        return { pattern: /^[A-Z]{5}[0-9]{4}[A-Z]$/, message: 'Invalid PAN format' };
      case 'udyam':
        return { pattern: /^UDYAM-[A-Z]{2}-\d{2}-\d{7}$/, message: 'Invalid UDYAM format' };
      default:
        return { pattern: /.+/, message: 'Required' };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Language Toggle */}
      <div className="absolute top-4 right-4">
        <div className="flex bg-white rounded-lg shadow-sm border">
          <button
            onClick={() => setLanguage('en')}
            className={`px-4 py-2 rounded-l-lg text-sm font-medium transition-colors ${
              language === 'en' 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            EN
          </button>
          <button
            onClick={() => setLanguage('hi')}
            className={`px-4 py-2 rounded-r-lg text-sm font-medium transition-colors ${
              language === 'hi' 
                ? 'bg-blue-600 text-white' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            हिं
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-4xl">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            
            {/* Left Side - Branding */}
            <div className="text-center md:text-left">
              <div className="mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-600 to-orange-500 rounded-xl mb-4">
                  <Building className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  One Nation, One Portal
                </h1>
                <p className="text-lg text-gray-600 mb-6">
                  MSME Registration Portal for Delhi
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 gap-4 mb-8">
                <div className="flex items-center space-x-3">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700">Secure Aadhaar & PAN Verification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700">Digital License Registration</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Users className="h-5 w-5 text-blue-600" />
                  <span className="text-gray-700">Government Scheme Recommendations</span>
                </div>
              </div>
            </div>

            {/* Right Side - Login Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                {t('auth.login')}
              </h2>

              {step === 'login' ? (
                <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-6">
                  {/* Login Type Selection */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('auth.loginType')}
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['aadhaar', 'pan', 'udyam', 'gstin'] as const).map((type) => (
                        <label key={type} className="relative">
                          <input
                            type="radio"
                            value={type}
                            {...loginForm.register('type')}
                            className="sr-only"
                          />
                          <div className={`
                            p-3 text-center border rounded-lg cursor-pointer transition-all
                            ${loginForm.watch('type') === type 
                              ? 'border-blue-500 bg-blue-50 text-blue-700' 
                              : 'border-gray-200 hover:border-gray-300'
                            }
                          `}>
                            <span className="font-medium text-sm">
                              {t(`auth.${type}`)}
                            </span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Identifier Input */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('auth.identifier')}
                    </label>
                    <input
                      type="text"
                      {...loginForm.register('identifier', {
                        validate: (value) => {
                          const validation = getIdentifierValidation(loginForm.watch('type'));
                          return validation.pattern.test(value) || validation.message;
                        }
                      })}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder={
                        loginForm.watch('type') === 'aadhaar' ? '1234 5678 9012' :
                        loginForm.watch('type') === 'pan' ? 'ABCDE1234F' :
                        loginForm.watch('type') === 'udyam' ? 'UDYAM-DL-00-1234567' :
                        '07ABCDE1234F1Z5'
                      }
                    />
                    {loginForm.formState.errors.identifier && (
                      <p className="text-red-600 text-sm mt-1">
                        {loginForm.formState.errors.identifier.message}
                      </p>
                    )}
                  </div>

                  {/* Contact Information */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        {...loginForm.register('contact.phone')}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="9876543210"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        {...loginForm.register('contact.email')}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? t('common.loading') : t('auth.sendOtp')}
                  </button>
                </form>
              ) : (
                <form onSubmit={otpForm.handleSubmit(handleOTPVerification)} className="space-y-6">
                  <div className="text-center text-gray-600 mb-6">
                    OTP sent to {loginData?.contact?.phone || loginData?.contact?.email}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {t('auth.otp')}
                    </label>
                    <input
                      type="text"
                      {...otpForm.register('otp')}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-center text-lg tracking-widest"
                      placeholder="123456"
                      maxLength={6}
                    />
                    {otpForm.formState.errors.otp && (
                      <p className="text-red-600 text-sm mt-1">
                        {otpForm.formState.errors.otp.message}
                      </p>
                    )}
                  </div>

                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setStep('login')}
                      className="flex-1 bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 px-4 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50"
                    >
                      {loading ? t('common.loading') : t('auth.verifyOtp')}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;