const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const prisma = require('../config/database');
const { hashIdentifier, generateOTP, sendOTP } = require('../utils/auth');

const router = express.Router();

// Login endpoint - send OTP
router.post('/login', [
  body('type').isIn(['aadhaar', 'pan', 'udyam']),
  body('identifier').notEmpty(),
  body('contact.phone').optional().isMobilePhone('en-IN'),
  body('contact.email').optional().isEmail()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { type, identifier, contact } = req.body;
    
    // Validate identifier format
    const validators = {
      aadhaar: /^\d{12}$/,
      pan: /^[A-Z]{5}[0-9]{4}[A-Z]$/,
      udyam: /^UDYAM-[A-Z]{2}-\d{2}-\d{7}$/,
      gstin: /^\d{2}[A-Z]{5}\d{4}[A-Z]{1}[A-Z\d]{1}[Z]{1}[A-Z\d]{1}$/
    };

    if (!validators[type].test(identifier)) {
      return res.status(400).json({ error: 'Invalid identifier format' });
    }

    const identifierHash = hashIdentifier(identifier);
    const otp = generateOTP();
    const hashedOtp = await bcrypt.hash(otp, 10);
    
    // Find or create user
    let user = await prisma.user.findUnique({
      where: { identifierHash }
    });

    // For existing UDYAM/GSTIN users, try to fetch profile from external APIs
    let externalProfile = null;
    if (!user && (type === 'udyam' || type === 'gstin')) {
      try {
        externalProfile = await fetchExternalProfile(type, identifier);
      } catch (error) {
        console.log('External profile fetch failed:', error.message);
      }
    }
    if (!user) {
      user = await prisma.user.create({
        data: {
          identifierHash,
          loginType: type,
          contactPhone: contact?.phone,
          contactEmail: contact?.email,
          ...(externalProfile && {
            businessName: externalProfile.businessName,
            address: externalProfile.address,
            pinCode: externalProfile.pinCode,
            udyamId: type === 'udyam' ? identifier : null,
            gstin: type === 'gstin' ? identifier : null,
            profileComplete: true
          })
        }
      });
    }

    // Store OTP
    await prisma.oTP.create({
      data: {
        identifier: identifierHash,
        hashedOtp,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000), // 10 minutes
        userId: user.id
      }
    });

    // Send OTP (mock implementation)
    await sendOTP(contact?.phone || contact?.email, otp);

    res.status(202).json({ 
      message: 'OTP sent successfully',
      userId: user.id
    });

  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Login failed' });
  }
});

// Verify OTP endpoint
router.post('/verify-otp', [
  body('type').isIn(['aadhaar', 'pan', 'udyam']),
  body('identifier').notEmpty(),
  body('otp').isLength({ min: 6, max: 6 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { type, identifier, otp } = req.body;
    const identifierHash = hashIdentifier(identifier);

    // Find valid OTP
    const otpRecord = await prisma.oTP.findFirst({
      where: {
        identifier: identifierHash,
        used: false,
        expiresAt: { gt: new Date() }
      },
      include: { user: true },
      orderBy: { createdAt: 'desc' }
    });

    if (!otpRecord) {
      return res.status(400).json({ error: 'Invalid or expired OTP' });
    }

    // Check attempt limit
    if (otpRecord.attempts >= 3) {
      return res.status(429).json({ error: 'Too many failed attempts' });
    }

    // Verify OTP
    const isValidOtp = await bcrypt.compare(otp, otpRecord.hashedOtp);
    
    if (!isValidOtp) {
      await prisma.oTP.update({
        where: { id: otpRecord.id },
        data: { attempts: otpRecord.attempts + 1 }
      });
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    // Mark OTP as used
    await prisma.oTP.update({
      where: { id: otpRecord.id },
      data: { used: true }
    });

    // Generate JWT
    const token = jwt.sign(
      { 
        userId: otpRecord.user.id,
        loginType: type,
        identifierHash: identifierHash,
        roles: ['user'] 
      },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ 
      token,
      user: {
        id: otpRecord.user.id,
        loginType: otpRecord.user.loginType,
        contactPhone: otpRecord.user.contactPhone,
        contactEmail: otpRecord.user.contactEmail,
        isVerified: otpRecord.user.isVerified
      }
    });

  } catch (error) {
    console.error('OTP verification error:', error);
    res.status(500).json({ error: 'OTP verification failed' });
  }
});

// Mock external API integration
const fetchExternalProfile = async (type, identifier) => {
  // Mock implementation - in production, integrate with actual APIs
  if (type === 'udyam') {
    // Mock UDYAM API call
    return {
      businessName: 'Sample Enterprise Pvt Ltd',
      address: 'Sample Address, Delhi',
      pinCode: '110020',
      registrationDate: '2023-01-15'
    };
  } else if (type === 'gstin') {
    // Mock GST API call
    return {
      businessName: 'Sample Trading Company',
      address: 'Sample Business Address, Delhi',
      pinCode: '110025',
      registrationDate: '2022-06-10'
    };
  }
  return null;
};

module.exports = router;