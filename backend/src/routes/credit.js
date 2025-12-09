const express = require('express');
const prisma = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all credit offers
router.get('/offers', async (req, res) => {
  try {
    const { lenderType, minAmount, maxAmount } = req.query;

    const whereClause = { isActive: true };
    
    if (lenderType) {
      whereClause.lenderType = lenderType;
    }
    
    if (minAmount) {
      whereClause.minAmount = { gte: parseFloat(minAmount) };
    }
    
    if (maxAmount) {
      whereClause.maxAmount = { lte: parseFloat(maxAmount) };
    }

    const offers = await prisma.creditOffer.findMany({
      where: whereClause,
      orderBy: [
        { lenderType: 'asc' },
        { interestRate: 'asc' }
      ]
    });

    // Group by lender type
    const groupedOffers = offers.reduce((groups, offer) => {
      const type = offer.lenderType;
      if (!groups[type]) {
        groups[type] = [];
      }
      groups[type].push(offer);
      return groups;
    }, {});

    res.json({
      offers,
      groupedOffers,
      summary: {
        total: offers.length,
        byType: Object.keys(groupedOffers).map(type => ({
          type,
          count: groupedOffers[type].length
        }))
      }
    });

  } catch (error) {
    console.error('Get credit offers error:', error);
    res.status(500).json({ error: 'Failed to get credit offers' });
  }
});

// Get credit offer details
router.get('/offers/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const offer = await prisma.creditOffer.findUnique({
      where: { id },
      include: {
        _count: {
          select: { applications: true }
        }
      }
    });

    if (!offer) {
      return res.status(404).json({ error: 'Credit offer not found' });
    }

    res.json(offer);
  } catch (error) {
    console.error('Get credit offer error:', error);
    res.status(500).json({ error: 'Failed to get credit offer' });
  }
});

// Apply for loan
router.post('/apply', authenticateToken, async (req, res) => {
  try {
    const {
      offerId,
      amount,
      purpose,
      applicationData
    } = req.body;
    const userId = req.user.id;

    // Validate offer exists
    const offer = await prisma.creditOffer.findUnique({
      where: { id: offerId }
    });

    if (!offer) {
      return res.status(404).json({ error: 'Credit offer not found' });
    }

    // Validate amount range
    if (amount < offer.minAmount || amount > offer.maxAmount) {
      return res.status(400).json({ 
        error: `Loan amount must be between ₹${offer.minAmount} and ₹${offer.maxAmount}` 
      });
    }

    // Check if user already has pending application for this offer
    const existingApplication = await prisma.loanApplication.findFirst({
      where: {
        userId,
        offerId,
        status: { in: ['draft', 'submitted', 'under_review'] }
      }
    });

    if (existingApplication) {
      return res.status(400).json({ 
        error: 'You already have a pending application for this loan offer' 
      });
    }

    // Create loan application
    const application = await prisma.loanApplication.create({
      data: {
        userId,
        offerId,
        amount,
        purpose,
        applicationData,
        status: 'submitted'
      },
      include: {
        offer: {
          select: { lenderName: true, productName: true, interestRate: true }
        }
      }
    });

    res.status(201).json({
      message: 'Loan application submitted successfully',
      application
    });

  } catch (error) {
    console.error('Apply for loan error:', error);
    res.status(500).json({ error: 'Failed to apply for loan' });
  }
});

// Get user's loan applications
router.get('/applications/my', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { status } = req.query;

    const whereClause = { userId };
    if (status) {
      whereClause.status = status;
    }

    const applications = await prisma.loanApplication.findMany({
      where: whereClause,
      include: {
        offer: {
          select: { 
            lenderName: true, 
            productName: true, 
            lenderType: true,
            interestRate: true 
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(applications);
  } catch (error) {
    console.error('Get user applications error:', error);
    res.status(500).json({ error: 'Failed to get applications' });
  }
});

// Get loan application details
router.get('/applications/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const application = await prisma.loanApplication.findFirst({
      where: { id, userId },
      include: {
        offer: true
      }
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    res.json(application);
  } catch (error) {
    console.error('Get application error:', error);
    res.status(500).json({ error: 'Failed to get application' });
  }
});

// Update loan application
router.patch('/applications/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { applicationData, status } = req.body;
    const userId = req.user.id;

    const application = await prisma.loanApplication.findFirst({
      where: { id, userId }
    });

    if (!application) {
      return res.status(404).json({ error: 'Application not found' });
    }

    if (application.status !== 'draft' && status !== application.status) {
      return res.status(400).json({ 
        error: 'Cannot modify submitted application' 
      });
    }

    const updatedApplication = await prisma.loanApplication.update({
      where: { id },
      data: {
        applicationData: applicationData || application.applicationData,
        status: status || application.status,
        updatedAt: new Date()
      },
      include: {
        offer: {
          select: { lenderName: true, productName: true }
        }
      }
    });

    res.json({
      message: 'Application updated successfully',
      application: updatedApplication
    });

  } catch (error) {
    console.error('Update application error:', error);
    res.status(500).json({ error: 'Failed to update application' });
  }
});

// Get credit marketplace dashboard
router.get('/dashboard', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    // Get user's application summary
    const applicationSummary = await prisma.loanApplication.groupBy({
      by: ['status'],
      where: { userId },
      _count: true,
      _sum: { amount: true }
    });

    // Get recent applications
    const recentApplications = await prisma.loanApplication.findMany({
      where: { userId },
      include: {
        offer: {
          select: { lenderName: true, productName: true, lenderType: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 5
    });

    // Get recommended offers based on user profile
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        msmeRegistrations: {
          where: { status: 'approved' },
          take: 1
        }
      }
    });

    let recommendedOffers = [];
    if (user?.msmeRegistrations?.[0]) {
      const registration = user.msmeRegistrations[0];
      const turnover = registration.formData.totalAnnualTurnover || 0;
      
      recommendedOffers = await prisma.creditOffer.findMany({
        where: {
          isActive: true,
          minAmount: { lte: turnover * 0.1 }, // 10% of turnover
          maxAmount: { gte: turnover * 0.05 }  // 5% of turnover
        },
        orderBy: { interestRate: 'asc' },
        take: 3
      });
    }

    res.json({
      applicationSummary,
      recentApplications,
      recommendedOffers,
      stats: {
        totalApplications: applicationSummary.reduce((sum, item) => sum + item._count, 0),
        totalAmountApplied: applicationSummary.reduce((sum, item) => sum + (item._sum.amount || 0), 0),
        approvedApplications: applicationSummary.find(item => item.status === 'approved')?._count || 0
      }
    });

  } catch (error) {
    console.error('Get credit dashboard error:', error);
    res.status(500).json({ error: 'Failed to get credit dashboard' });
  }
});

module.exports = router;