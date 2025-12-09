const express = require('express');
const prisma = require('../config/database');
const { authenticateToken, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Get all registrations (admin only)
router.get('/registrations', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const whereClause = {};
    if (status) {
      whereClause.status = status;
    }

    const registrations = await prisma.mSMERegistration.findMany({
      where: whereClause,
      include: {
        user: {
          select: {
            id: true,
            contactPhone: true,
            contactEmail: true,
            loginType: true
          }
        }
      },
      orderBy: { submittedAt: 'desc' },
      skip: parseInt(skip),
      take: parseInt(limit)
    });

    const total = await prisma.mSMERegistration.count({ where: whereClause });

    res.json({
      registrations: registrations.map(reg => ({
        id: reg.id,
        enterpriseName: reg.formData.enterpriseName,
        entrepreneurName: reg.formData.entrepreneurName,
        status: reg.status,
        submittedAt: reg.submittedAt,
        approvedAt: reg.approvedAt,
        udyamRegNo: reg.udyamRegNo,
        user: reg.user
      })),
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get admin registrations error:', error);
    res.status(500).json({ error: 'Failed to get registrations' });
  }
});

// Approve/Reject registration
router.patch('/registration/:id/verify', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    const { action, remarks } = req.body; // action: 'approve' or 'reject'

    if (!['approve', 'reject'].includes(action)) {
      return res.status(400).json({ error: 'Invalid action' });
    }

    const registration = await prisma.mSMERegistration.findUnique({
      where: { id }
    });

    if (!registration) {
      return res.status(404).json({ error: 'Registration not found' });
    }

    const updateData = {
      status: action === 'approve' ? 'approved' : 'rejected',
      ...(action === 'approve' && { approvedAt: new Date() })
    };

    const updatedRegistration = await prisma.mSMERegistration.update({
      where: { id },
      data: updateData
    });

    res.json({
      message: `Registration ${action}d successfully`,
      registration: {
        id: updatedRegistration.id,
        status: updatedRegistration.status,
        approvedAt: updatedRegistration.approvedAt
      }
    });

  } catch (error) {
    console.error('Verify registration error:', error);
    res.status(500).json({ error: 'Failed to verify registration' });
  }
});

module.exports = router;