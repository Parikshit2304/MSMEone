const crypto = require('crypto');
const bcrypt = require('bcryptjs');

const hashIdentifier = (identifier) => {
  return crypto
    .createHmac('sha256', process.env.ENCRYPTION_SECRET || 'default-secret')
    .update(identifier)
    .digest('hex');
};

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const sendOTP = async (contact, otp) => {
  // Mock implementation - in production, integrate with SMS/Email service
  console.log(`Sending OTP ${otp} to ${contact}`);
  
  // For development, always log the OTP
  if (process.env.NODE_ENV === 'development') {
    console.log(`🔐 OTP for ${contact}: ${otp}`);
  }
  
  return Promise.resolve(true);
};

module.exports = {
  hashIdentifier,
  generateOTP,
  sendOTP
};