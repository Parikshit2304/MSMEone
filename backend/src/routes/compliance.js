const express = require('express');
const prisma = require('../config/database');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

/**
 * @route   GET /api/licenses
 * @desc    Get all compliance licenses
 * @access  Private
 */
router.get('/', authenticateToken, async (req, res) => {
  try {
    const licenses = await prisma.license.findMany({
      orderBy: { createdAt: 'desc' },
    });

    // Ensure response matches frontend expectations
    const formatted = licenses.map(l => ({
      id: l.id,
      title: l.title || 'Untitled License',
      description: l.description || '',
      status: l.status || 'Pending', // default status
      category: l.category || 'Mandatory', // default category
      details: l.details ? (typeof l.details === 'string' ? JSON.parse(l.details) : l.details) : {},
    }));

    res.json(formatted);
  } catch (error) {
    console.error('Error fetching licenses:', error);
    res.status(500).json({ message: 'Failed to fetch licenses' });
  }
});

/**
 * @route   POST /api/licenses
 * @desc    Add a new license
 * @access  Private
 */
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { title, description, status, category, details } = req.body;

    const newLicense = await prisma.license.create({
      data: {
        title,
        description,
        status: status || 'Pending',
        category: category || 'Mandatory',
        details: typeof details === 'object' ? JSON.stringify(details) : details,
      },
    });

    res.status(201).json({
      id: newLicense.id,
      title: newLicense.title,
      description: newLicense.description,
      status: newLicense.status,
      category: newLicense.category,
      details: newLicense.details ? JSON.parse(newLicense.details) : {},
    });
  } catch (error) {
    console.error('Error creating license:', error);
    res.status(500).json({ message: 'Failed to create license' });
  }
});

module.exports = router;
