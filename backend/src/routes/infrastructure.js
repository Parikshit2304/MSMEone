const express = require('express');
const prisma = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get infrastructure assets by zone
router.get('/zone/:zoneId', async (req, res) => {
  try {
    const { zoneId } = req.params;
    const { type } = req.query;

    const whereClause = {
      zoneId,
      isActive: true
    };

    if (type) {
      whereClause.type = type;
    }

    const assets = await prisma.infraAsset.findMany({
      where: whereClause,
      include: {
        zone: {
          select: { name: true, code: true }
        },
        _count: {
          select: { bookings: true }
        }
      },
      orderBy: { name: 'asc' }
    });

    res.json(assets);
  } catch (error) {
    console.error('Get infrastructure error:', error);
    res.status(500).json({ error: 'Failed to get infrastructure' });
  }
});

// Get asset details with availability
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const asset = await prisma.infraAsset.findUnique({
      where: { id },
      include: {
        zone: true,
        bookings: {
          where: {
            status: { in: ['confirmed', 'pending'] },
            endDate: { gte: new Date() }
          },
          orderBy: { startDate: 'asc' }
        }
      }
    });

    if (!asset) {
      return res.status(404).json({ error: 'Asset not found' });
    }

    res.json(asset);
  } catch (error) {
    console.error('Get asset error:', error);
    res.status(500).json({ error: 'Failed to get asset' });
  }
});

// Book infrastructure
router.post('/:id/book', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { startDate, endDate, duration, purpose } = req.body;
    const userId = req.user.id;

    // Get asset details
    const asset = await prisma.infraAsset.findUnique({
      where: { id }
    });

    if (!asset) {
      return res.status(404).json({ error: 'Asset not found' });
    }

    // Check for conflicts
    const conflictingBookings = await prisma.infraBooking.findMany({
      where: {
        assetId: id,
        status: { in: ['confirmed', 'pending'] },
        OR: [
          {
            startDate: { lte: new Date(endDate) },
            endDate: { gte: new Date(startDate) }
          }
        ]
      }
    });

    if (conflictingBookings.length > 0) {
      return res.status(400).json({ error: 'Asset not available for selected time slot' });
    }

    // Calculate cost
    const start = new Date(startDate);
    const end = new Date(endDate);
    let totalCost = 0;

    if (duration === 'hourly') {
      const hours = Math.ceil((end - start) / (1000 * 60 * 60));
      totalCost = hours * (asset.hourlyRate || 0);
    } else if (duration === 'daily') {
      const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
      totalCost = days * (asset.dailyRate || 0);
    } else if (duration === 'monthly') {
      const months = Math.ceil((end - start) / (1000 * 60 * 60 * 24 * 30));
      totalCost = months * (asset.monthlyRate || 0);
    }

    // Create booking
    const booking = await prisma.infraBooking.create({
      data: {
        userId,
        assetId: id,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        duration,
        purpose,
        totalCost,
        status: 'pending'
      },
      include: {
        asset: {
          select: { name: true, type: true }
        }
      }
    });

    res.status(201).json({
      message: 'Booking request submitted successfully',
      booking
    });

  } catch (error) {
    console.error('Book infrastructure error:', error);
    res.status(500).json({ error: 'Failed to book infrastructure' });
  }
});

// Get user's bookings
router.get('/bookings/my', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { status } = req.query;

    const whereClause = { userId };
    if (status) {
      whereClause.status = status;
    }

    const bookings = await prisma.infraBooking.findMany({
      where: whereClause,
      include: {
        asset: {
          select: { name: true, type: true },
          include: {
            zone: {
              select: { name: true, code: true }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(bookings);
  } catch (error) {
    console.error('Get user bookings error:', error);
    res.status(500).json({ error: 'Failed to get bookings' });
  }
});

// Update booking status (for zone officers)
router.patch('/bookings/:id/status', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const booking = await prisma.infraBooking.update({
      where: { id },
      data: {
        status,
        notes,
        updatedAt: new Date()
      },
      include: {
        user: {
          select: { businessName: true, contactEmail: true, contactPhone: true }
        },
        asset: {
          select: { name: true, type: true }
        }
      }
    });

    // TODO: Send notification to user about status change

    res.json({
      message: 'Booking status updated successfully',
      booking
    });

  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ error: 'Failed to update booking status' });
  }
});

module.exports = router;