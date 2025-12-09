const express = require('express');
const prisma = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get current user profile
router.get('/me', authenticateToken, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      include: {
        msmeRegistrations: {
          orderBy: { createdAt: 'desc' }
        },
        ubicCards: {
          where: { isActive: true },
          orderBy: { createdAt: 'desc' }
        }
      }
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Don't send sensitive data
    const { identifierHash, ...safeUser } = user;

    res.json(safeUser);

  } catch (error) {
    console.error('Get user profile error:', error);
    res.status(500).json({ error: 'Failed to get user profile' });
  }
});

// Update user profile
router.patch('/me', authenticateToken, async (req, res) => {
  try {
    const { contactPhone, contactEmail } = req.body;
    const userId = req.user.id;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(contactPhone && { contactPhone }),
        ...(contactEmail && { contactEmail })
      }
    });

    const { identifierHash, ...safeUser } = updatedUser;
    res.json(safeUser);

  } catch (error) {
    console.error('Update user profile error:', error);
    res.status(500).json({ error: 'Failed to update user profile' });
  }
});

// Get user dashboard data
router.get('/dashboard', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    // Get registration statistics
    const registrations = await prisma.mSMERegistration.findMany({
      where: { userId }
    });

    const totalRegistrations = registrations.length;
    const completedRegistrations = registrations.filter(r => r.status === 'approved').length;
    const pendingRegistrations = registrations.filter(r => r.status === 'submitted').length;

    // Get active licenses (mock data for now)
    const activeLicenses = [];
    const approvedReg = registrations.find(r => r.status === 'approved');
    
    if (approvedReg) {
      if (approvedReg.gstin) activeLicenses.push({ type: 'GST', number: approvedReg.gstin });
      if (approvedReg.fssaiNo) activeLicenses.push({ type: 'FSSAI', number: approvedReg.fssaiNo });
      if (approvedReg.dpccNo) activeLicenses.push({ type: 'DPCC', number: approvedReg.dpccNo });
      if (approvedReg.factoryRegNo) activeLicenses.push({ type: 'Factory', number: approvedReg.factoryRegNo });
      if (approvedReg.fireNocNo) activeLicenses.push({ type: 'Fire NOC', number: approvedReg.fireNocNo });
      if (approvedReg.drugLicNo) activeLicenses.push({ type: 'Drug License', number: approvedReg.drugLicNo });
    }

    // Calculate compliance score
    const complianceScore = totalRegistrations > 0 ? Math.round((completedRegistrations / totalRegistrations) * 100) : 0;

    // Get UBIC cards
    const ubicCards = await prisma.uBIC.findMany({
      where: { userId, isActive: true }
    });

    res.json({
      metrics: {
        totalRegistrations,
        activeLicenses: activeLicenses.length,
        pendingApprovals: pendingRegistrations,
        complianceScore
      },
      registrations: registrations.map(reg => ({
        id: reg.id,
        status: reg.status,
        submittedAt: reg.submittedAt,
        approvedAt: reg.approvedAt,
        udyamRegNo: reg.udyamRegNo,
        enterpriseName: reg.formData.enterpriseName
      })),
      licenses: activeLicenses,
      ubicCards: ubicCards.length,
      upcomingDeadlines: [], // Mock - would come from license expiry tracking
      notifications: [
        {
          id: 1,
          type: 'info',
          message: 'Welcome to One Nation, One Portal!',
          date: new Date().toISOString()
        }
      ]
    });

  } catch (error) {
    console.error('Get dashboard data error:', error);
    res.status(500).json({ error: 'Failed to get dashboard data' });
  }
});

module.exports = router;