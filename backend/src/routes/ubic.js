const express = require('express');
const QRCode = require('qrcode');
const crypto = require('crypto');
const prisma = require('../config/database');
const { authenticateToken } = require('../middleware/auth');
const { generateUBICCard, createUBICNumber, signUBIC } = require('../utils/ubic');

const router = express.Router();

// Generate UBIC card
router.post('/generate', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;

    // Get user's approved registration
    const registration = await prisma.mSMERegistration.findFirst({
      where: { userId, status: 'approved' }
    });

    if (!registration) {
      return res.status(400).json({ 
        error: 'Approved MSME registration required to generate UBIC card' 
      });
    }

    // Check if UBIC already exists
    let ubic = await prisma.uBIC.findFirst({
      where: { userId, isActive: true }
    });

    if (ubic) {
      return res.json({
        message: 'UBIC card already exists',
        ubicNumber: ubic.ubicNumber,
        pdfUrl: `/api/ubic/download/${ubic.id}/pdf`,
        pngUrl: `/api/ubic/download/${ubic.id}/png`,
        qrData: JSON.parse(ubic.cardData).qrCode
      });
    }

    // Generate new UBIC
    const ubicNumber = createUBICNumber();
    const qrHash = signUBIC(ubicNumber, userId);
    const qrData = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/ubic/verify/${ubicNumber}?sig=${qrHash}`;

    // Generate QR code
    const qrCodeDataUrl = await QRCode.toDataURL(qrData);

    // Prepare card data
    const cardData = {
      ubicNumber,
      entrepreneurName: registration.formData.entrepreneurName,
      businessName: registration.formData.enterpriseName,
      businessType: registration.formData.businessType,
      udyamRegNo: registration.udyamRegNo,
      gstin: registration.gstin,
      fssaiNo: registration.fssaiNo,
      dpccNo: registration.dpccNo,
      address: `${registration.formData.flatDoorBlockNo}, ${registration.formData.premiseBuildingName}, ${registration.formData.city}, ${registration.formData.state} - ${registration.formData.pin}`,
      contactPhone: registration.formData.mobileNumber,
      contactEmail: registration.formData.email,
      qrCode: qrCodeDataUrl,
      issuedDate: new Date().toLocaleDateString('en-IN')
    };

    // Generate PDF and PNG
    const { pdfPath, pngPath } = await generateUBICCard(cardData);

    // Save to database
    ubic = await prisma.uBIC.create({
      data: {
        userId,
        ubicNumber,
        qrHash,
        cardData: JSON.stringify(cardData),
        pdfPath,
        pngPath,
        isActive: true
      }
    });

    res.status(201).json({
      message: 'UBIC card generated successfully',
      ubicNumber,
      pdfUrl: `/api/ubic/download/${ubic.id}/pdf`,
      pngUrl: `/api/ubic/download/${ubic.id}/png`,
      qrData
    });

  } catch (error) {
    console.error('Generate UBIC error:', error);
    res.status(500).json({ error: 'Failed to generate UBIC card' });
  }
});

// Verify UBIC
router.get('/verify/:ubicNumber', async (req, res) => {
  try {
    const { ubicNumber } = req.params;
    const { sig } = req.query;

    // Find UBIC
    const ubic = await prisma.uBIC.findUnique({
      where: { ubicNumber },
      include: {
        user: {
          include: {
            msmeRegistrations: {
              where: { status: 'approved' },
              take: 1
            }
          }
        }
      }
    });

    if (!ubic || !ubic.isActive) {
      return res.status(404).json({ error: 'UBIC not found or inactive' });
    }

    // Verify signature
    const expectedSig = signUBIC(ubicNumber, ubic.userId);
    const isValidSignature = sig === expectedSig;

    const cardData = JSON.parse(ubic.cardData);
    const registration = ubic.user.msmeRegistrations[0];

    res.json({
      valid: isValidSignature,
      ubicNumber,
      businessInfo: {
        entrepreneurName: cardData.entrepreneurName,
        businessName: cardData.businessName,
        businessType: cardData.businessType,
        udyamRegNo: cardData.udyamRegNo,
        registrationStatus: registration?.status || 'unknown',
        issuedDate: cardData.issuedDate
      },
      licenseNumbers: {
        gstin: cardData.gstin,
        fssaiNo: cardData.fssaiNo,
        dpccNo: cardData.dpccNo
      },
      verifiedAt: new Date().toISOString()
    });

  } catch (error) {
    console.error('Verify UBIC error:', error);
    res.status(500).json({ error: 'Failed to verify UBIC' });
  }
});

// Download UBIC card
router.get('/download/:id/:format', authenticateToken, async (req, res) => {
  try {
    const { id, format } = req.params;
    const userId = req.user.id;

    const ubic = await prisma.uBIC.findFirst({
      where: { id, userId, isActive: true }
    });

    if (!ubic) {
      return res.status(404).json({ error: 'UBIC card not found' });
    }

    const filePath = format === 'pdf' ? ubic.pdfPath : ubic.pngPath;
    const mimeType = format === 'pdf' ? 'application/pdf' : 'image/png';
    const fileName = `UBIC-${ubic.ubicNumber}.${format}`;

    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${fileName}"`);
    res.sendFile(filePath, { root: '.' });

  } catch (error) {
    console.error('Download UBIC error:', error);
    res.status(500).json({ error: 'Failed to download UBIC card' });
  }
});

module.exports = router;