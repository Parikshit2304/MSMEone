const express = require('express');
const prisma = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const { evaluateSchemeEligibility } = require('../utils/schemes');

const router = express.Router();

// Get eligible schemes for user's business
router.get('/eligible', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { businessId } = req.query;

    // Get user's business profile
    let registration;
    if (businessId) {
      registration = await prisma.mSMERegistration.findFirst({
        where: { id: businessId, userId }
      });
    } else {
      registration = await prisma.mSMERegistration.findFirst({
        where: { userId, status: { in: ['submitted', 'approved'] } }
      });
    }

    if (!registration) {
      return res.status(404).json({ error: 'No business registration found' });
    }

    // Get all active schemes
    const schemes = await prisma.scheme.findMany({
      where: { isActive: true }
    });

    // Evaluate eligibility for each scheme
    const evaluatedSchemes = schemes.map(scheme => 
      evaluateSchemeEligibility(scheme, registration.formData, registration)
    );

    // Group by category
    const groupedSchemes = evaluatedSchemes.reduce((groups, scheme) => {
      const category = scheme.category;
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(scheme);
      return groups;
    }, {});

    // Sort each category by relevance and deadline
    Object.keys(groupedSchemes).forEach(category => {
      groupedSchemes[category].sort((a, b) => {
        // Eligible schemes first
        if (a.eligible !== b.eligible) {
          return b.eligible ? 1 : -1;
        }
        // Then by deadline (nearest first)
        if (a.importantDates?.applyBy && b.importantDates?.applyBy) {
          return new Date(a.importantDates.applyBy) - new Date(b.importantDates.applyBy);
        }
        return 0;
      });
    });

    res.json({
      businessProfile: {
        enterpriseName: registration.formData.enterpriseName,
        industryType: registration.formData.industryType,
        turnover: registration.formData.totalAnnualTurnover,
        state: registration.formData.state
      },
      schemesByCategory: groupedSchemes,
      totalEligible: evaluatedSchemes.filter(s => s.eligible).length,
      totalConditional: evaluatedSchemes.filter(s => s.conditionalEligibility).length
    });

  } catch (error) {
    console.error('Get eligible schemes error:', error);
    res.status(500).json({ error: 'Failed to get eligible schemes' });
  }
});

// Get all schemes (admin)
router.get('/all', authenticateToken, async (req, res) => {
  try {
    const schemes = await prisma.scheme.findMany({
      orderBy: [
        { level: 'asc' },
        { category: 'asc' },
        { name: 'asc' }
      ]
    });

    res.json(schemes);

  } catch (error) {
    console.error('Get all schemes error:', error);
    res.status(500).json({ error: 'Failed to get schemes' });
  }
});

module.exports = router;