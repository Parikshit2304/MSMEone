const express = require('express');
const { body, validationResult } = require('express-validator');
const prisma = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const { validateMSMEForm, shouldShowLicenseSection } = require('../utils/validation');

const router = express.Router();

// Save partial registration
router.patch('/save', authenticateToken, async (req, res) => {
  try {
    const { formData } = req.body;
    const userId = req.user.id;

    // Find existing draft or create new
    let registration = await prisma.mSMERegistration.findFirst({
      where: { userId, status: 'draft' }
    });

    if (registration) {
      registration = await prisma.mSMERegistration.update({
        where: { id: registration.id },
        data: { formData }
      });
    } else {
      registration = await prisma.mSMERegistration.create({
        data: {
          userId,
          formData,
          status: 'draft'
        }
      });
    }

    res.json({ 
      message: 'Progress saved successfully',
      registrationId: registration.id 
    });

  } catch (error) {
    console.error('Save registration error:', error);
    res.status(500).json({ error: 'Failed to save registration' });
  }
});

// Submit complete registration
router.post('/msme', authenticateToken, async (req, res) => {
  try {
    const { formData } = req.body;
    const userId = req.user.id;

    // Validate complete form
    const validation = validateMSMEForm(formData);
    if (!validation.isValid) {
      return res.status(400).json({ 
        error: 'Form validation failed',
        details: validation.errors 
      });
    }

    // Check if user already has a submitted/approved registration
    const existing = await prisma.mSMERegistration.findFirst({
      where: { 
        userId, 
        status: { in: ['submitted', 'approved'] }
      }
    });

    if (existing) {
      return res.status(400).json({ 
        error: 'Registration already exists for this user' 
      });
    }

    // Create or update registration
    let registration = await prisma.mSMERegistration.findFirst({
      where: { userId, status: 'draft' }
    });

    const registrationData = {
      userId,
      formData,
      status: 'submitted',
      submittedAt: new Date(),
      // Generate mock registration numbers
      udyamRegNo: `UDYAM-DL-${Date.now()}-${Math.random().toString(36).substr(2, 6).toUpperCase()}`
    };

    // Generate conditional license numbers based on eligibility
    if (shouldShowLicenseSection('FSSAI', formData)) {
      registrationData.fssaiNo = `FSSAI-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    }
    if (shouldShowLicenseSection('GST', formData)) {
      registrationData.gstin = `07${formData.panNumber}1Z5`;
    }
    if (shouldShowLicenseSection('DPCC', formData)) {
      registrationData.dpccNo = `DPCC-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    }
    if (shouldShowLicenseSection('Factory', formData)) {
      registrationData.factoryRegNo = `FACT-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    }
    if (shouldShowLicenseSection('FireNOC', formData)) {
      registrationData.fireNocNo = `NOC-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    }
    if (shouldShowLicenseSection('Drug', formData)) {
      registrationData.drugLicNo = `DL-${Date.now()}-${Math.random().toString(36).substr(2, 4).toUpperCase()}`;
    }

    if (registration) {
      registration = await prisma.mSMERegistration.update({
        where: { id: registration.id },
        data: registrationData
      });
    } else {
      registration = await prisma.mSMERegistration.create({
        data: registrationData
      });
    }

    res.status(201).json({
      message: 'Registration submitted successfully',
      registrationId: registration.id,
      udyamRegNo: registration.udyamRegNo,
      licenseNumbers: {
        gstin: registration.gstin,
        fssaiNo: registration.fssaiNo,
        dpccNo: registration.dpccNo,
        factoryRegNo: registration.factoryRegNo,
        fireNocNo: registration.fireNocNo,
        drugLicNo: registration.drugLicNo
      }
    });

  } catch (error) {
    console.error('Submit registration error:', error);
    res.status(500).json({ error: 'Failed to submit registration' });
  }
});

// Get registration status
router.get('/:id/status', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const registration = await prisma.mSMERegistration.findFirst({
      where: { id, userId }
    });

    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }

    res.json({
      id: registration.id,
      status: registration.status,
      submittedAt: registration.submittedAt,
      approvedAt: registration.approvedAt,
      udyamRegNo: registration.udyamRegNo,
      licenseNumbers: {
        gstin: registration.gstin,
        fssaiNo: registration.fssaiNo,
        dpccNo: registration.dpccNo,
        factoryRegNo: registration.factoryRegNo,
        fireNocNo: registration.fireNocNo,
        drugLicNo: registration.drugLicNo
      }
    });

  } catch (error) {
    console.error('Get registration status error:', error);
    res.status(500).json({ error: 'Failed to get registration status' });
  }
});

// Get registration details
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const registration = await prisma.mSMERegistration.findFirst({
      where: { id, userId }
    });

    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }

    res.json(registration);

  } catch (error) {
    console.error('Get registration error:', error);
    res.status(500).json({ error: 'Failed to get registration' });
  }
});

// Get user's current draft
router.get('/draft/current', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    const registration = await prisma.mSMERegistration.findFirst({
      where: { userId, status: 'draft' }
    });

    res.json(registration || null);

  } catch (error) {
    console.error('Get draft error:', error);
    res.status(500).json({ error: 'Failed to get draft' });
  }
});

module.exports = router;