const express = require('express');
const prisma = require('../config/database');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Get all smart zones
router.get('/', async (req, res) => {
  try {
    const zones = await prisma.smartZone.findMany({
      where: { isActive: true },
      include: {
        _count: {
          select: {
            msmeUsers: true,
            infraAssets: true,
            trainingSessions: true
          }
        }
      }
    });

    res.json(zones);
  } catch (error) {
    console.error('Get zones error:', error);
    res.status(500).json({ error: 'Failed to get zones' });
  }
});

// Get zone by ID with detailed info
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const zone = await prisma.smartZone.findUnique({
      where: { id },
      include: {
        infraAssets: {
          where: { isActive: true }
        },
        trainingSessions: {
          where: { 
            isActive: true,
            startDate: { gte: new Date() }
          },
          orderBy: { startDate: 'asc' }
        },
        _count: {
          select: {
            msmeUsers: true
          }
        }
      }
    });

    if (!zone) {
      return res.status(404).json({ error: 'Zone not found' });
    }

    res.json(zone);
  } catch (error) {
    console.error('Get zone error:', error);
    res.status(500).json({ error: 'Failed to get zone' });
  }
});

// Assign user to zone based on PIN code
router.post('/assign', authenticateToken, async (req, res) => {
  try {
    const { pinCode, coordinates } = req.body;
    const userId = req.user.id;

    // Find zone by PIN code
    let zone = await prisma.smartZone.findFirst({
      where: {
        pinCodes: {
          has: pinCode
        }
      }
    });

    // If no zone found by PIN, try to find by coordinates
    if (!zone && coordinates) {
      // Simple distance calculation - in production, use proper GIS queries
      const zones = await prisma.smartZone.findMany();
      let minDistance = Infinity;
      let nearestZone = null;

      zones.forEach(z => {
        const distance = Math.sqrt(
          Math.pow(z.centerLat - coordinates.lat, 2) + 
          Math.pow(z.centerLng - coordinates.lng, 2)
        );
        if (distance < minDistance) {
          minDistance = distance;
          nearestZone = z;
        }
      });

      zone = nearestZone;
    }

    if (!zone) {
      return res.status(404).json({ error: 'No zone found for this location' });
    }

    // Update user with zone assignment
    await prisma.user.update({
      where: { id: userId },
      data: {
        assignedZoneId: zone.id,
        pinCode,
        geoCoordinates: coordinates
      }
    });

    res.json({
      message: 'Zone assigned successfully',
      zone: {
        id: zone.id,
        name: zone.name,
        code: zone.code
      }
    });

  } catch (error) {
    console.error('Zone assignment error:', error);
    res.status(500).json({ error: 'Failed to assign zone' });
  }
});

// Get zone dashboard data (for zone officers)
router.get('/:id/dashboard', authenticateToken, requireRole(['zone_officer', 'state_officer']), async (req, res) => {
  try {
    const { id } = req.params;

    // Get zone statistics
    const zoneStats = await prisma.smartZone.findUnique({
      where: { id },
      include: {
        _count: {
          select: {
            msmeUsers: true,
            infraAssets: true,
            trainingSessions: true,
            communityPosts: true
          }
        }
      }
    });

    // Get compliance statistics
    const complianceStats = await prisma.complianceLog.groupBy({
      by: ['status'],
      where: {
        user: {
          assignedZoneId: id
        }
      },
      _count: true
    });

    // Get recent activities
    const recentBookings = await prisma.infraBooking.findMany({
      where: {
        asset: {
          zoneId: id
        }
      },
      include: {
        user: {
          select: { businessName: true, contactPhone: true }
        },
        asset: {
          select: { name: true, type: true }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: 10
    });

    // Get training enrollment stats
    const trainingStats = await prisma.trainingEnrollment.groupBy({
      by: ['status'],
      where: {
        session: {
          zoneId: id
        }
      },
      _count: true
    });

    res.json({
      zone: zoneStats,
      compliance: complianceStats,
      recentBookings,
      training: trainingStats
    });

  } catch (error) {
    console.error('Zone dashboard error:', error);
    res.status(500).json({ error: 'Failed to get zone dashboard' });
  }
});

module.exports = router;