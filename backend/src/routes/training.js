const express = require('express');
const prisma = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get training sessions by zone
router.get('/zone/:zoneId', async (req, res) => {
  try {
    const { zoneId } = req.params;
    const { type, upcoming } = req.query;

    const whereClause = {
      zoneId,
      isActive: true
    };

    if (type) {
      whereClause.type = type;
    }

    if (upcoming === 'true') {
      whereClause.startDate = { gte: new Date() };
    }

    const sessions = await prisma.trainingSession.findMany({
      where: whereClause,
      include: {
        zone: {
          select: { name: true, code: true }
        },
        _count: {
          select: { enrollments: true }
        }
      },
      orderBy: { startDate: 'asc' }
    });

    res.json(sessions);
  } catch (error) {
    console.error('Get training sessions error:', error);
    res.status(500).json({ error: 'Failed to get training sessions' });
  }
});

// Get training session details
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const session = await prisma.trainingSession.findUnique({
      where: { id },
      include: {
        zone: true,
        enrollments: {
          include: {
            user: {
              select: { businessName: true, contactPhone: true, contactEmail: true }
            }
          }
        }
      }
    });

    if (!session) {
      return res.status(404).json({ error: 'Training session not found' });
    }

    res.json(session);
  } catch (error) {
    console.error('Get training session error:', error);
    res.status(500).json({ error: 'Failed to get training session' });
  }
});

// Enroll in training session
router.post('/:id/enroll', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    // Check if session exists and has capacity
    const session = await prisma.trainingSession.findUnique({
      where: { id },
      include: {
        _count: {
          select: { enrollments: true }
        }
      }
    });

    if (!session) {
      return res.status(404).json({ error: 'Training session not found' });
    }

    if (session._count.enrollments >= session.maxParticipants) {
      return res.status(400).json({ error: 'Training session is full' });
    }

    if (new Date(session.startDate) <= new Date()) {
      return res.status(400).json({ error: 'Cannot enroll in past sessions' });
    }

    // Check if already enrolled
    const existingEnrollment = await prisma.trainingEnrollment.findUnique({
      where: {
        userId_sessionId: {
          userId,
          sessionId: id
        }
      }
    });

    if (existingEnrollment) {
      return res.status(400).json({ error: 'Already enrolled in this session' });
    }

    // Create enrollment
    const enrollment = await prisma.trainingEnrollment.create({
      data: {
        userId,
        sessionId: id,
        status: 'enrolled'
      },
      include: {
        session: {
          select: { title: true, startDate: true, venue: true }
        }
      }
    });

    // Update session enrollment count
    await prisma.trainingSession.update({
      where: { id },
      data: {
        currentEnrolled: { increment: 1 }
      }
    });

    res.status(201).json({
      message: 'Enrolled successfully',
      enrollment
    });

  } catch (error) {
    console.error('Training enrollment error:', error);
    res.status(500).json({ error: 'Failed to enroll in training' });
  }
});

// Get user's training enrollments
router.get('/enrollments/my', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const { status } = req.query;

    const whereClause = { userId };
    if (status) {
      whereClause.status = status;
    }

    const enrollments = await prisma.trainingEnrollment.findMany({
      where: whereClause,
      include: {
        session: {
          include: {
            zone: {
              select: { name: true, code: true }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' }
    });

    res.json(enrollments);
  } catch (error) {
    console.error('Get user enrollments error:', error);
    res.status(500).json({ error: 'Failed to get enrollments' });
  }
});

// Submit training feedback
router.post('/enrollments/:id/feedback', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { feedback, rating } = req.body;
    const userId = req.user.id;

    const enrollment = await prisma.trainingEnrollment.findFirst({
      where: { id, userId }
    });

    if (!enrollment) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }

    const updatedEnrollment = await prisma.trainingEnrollment.update({
      where: { id },
      data: {
        feedback,
        rating,
        status: 'completed'
      }
    });

    res.json({
      message: 'Feedback submitted successfully',
      enrollment: updatedEnrollment
    });

  } catch (error) {
    console.error('Submit feedback error:', error);
    res.status(500).json({ error: 'Failed to submit feedback' });
  }
});

// Mark attendance (for instructors/zone officers)
router.post('/enrollments/:id/attendance', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;
    const { attended } = req.body;

    const enrollment = await prisma.trainingEnrollment.update({
      where: { id },
      data: {
        attendanceMarked: true,
        status: attended ? 'attended' : 'enrolled'
      },
      include: {
        user: {
          select: { businessName: true }
        },
        session: {
          select: { title: true }
        }
      }
    });

    res.json({
      message: 'Attendance marked successfully',
      enrollment
    });

  } catch (error) {
    console.error('Mark attendance error:', error);
    res.status(500).json({ error: 'Failed to mark attendance' });
  }
});

module.exports = router;