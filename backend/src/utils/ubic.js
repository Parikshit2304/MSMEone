const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

const createUBICNumber = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const random = Math.random().toString(36).substr(2, 6).toUpperCase();
  
  return `UBIC-DEL-${year}${month}${day}-${random}`;
};

const signUBIC = (ubicNumber, userId) => {
  const secret = process.env.UBIC_SIGNING_SECRET || 'ubic-default-secret';
  return crypto
    .createHmac('sha256', secret)
    .update(ubicNumber + userId)
    .digest('hex');
};

const generateUBICCard = async (cardData) => {
  // Create directory if it doesn't exist
  const outputDir = path.join('uploads', 'ubic-cards');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const cardId = cardData.ubicNumber;
  
  // Generate HTML template for the UBIC card
  const htmlTemplate = generateCardHTML(cardData);
  
  // For now, save as HTML files (in production, convert to PDF/PNG)
  const htmlPath = path.join(outputDir, `${cardId}.html`);
  const pdfPath = path.join(outputDir, `${cardId}.pdf`);
  const pngPath = path.join(outputDir, `${cardId}.png`);
  
  // Save HTML template
  fs.writeFileSync(htmlPath, htmlTemplate);
  
  // Mock PDF/PNG generation - in production, use puppeteer or similar
  // For demo purposes, just copy the HTML content
  fs.writeFileSync(pdfPath, htmlTemplate);
  fs.writeFileSync(pngPath, htmlTemplate);
  
  return {
    pdfPath: path.resolve(pdfPath),
    pngPath: path.resolve(pngPath)
  };
};

const generateCardHTML = (cardData) => {
  return `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>UBIC Card - ${cardData.ubicNumber}</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            margin: 0;
            padding: 20px;
            background-color: #f5f5f5;
        }
        .card {
            width: 800px;
            height: 500px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 20px;
            padding: 30px;
            box-shadow: 0 20px 40px rgba(0,0,0,0.1);
            color: white;
            position: relative;
            overflow: hidden;
        }
        .card::before {
            content: '';
            position: absolute;
            top: -50%;
            right: -50%;
            width: 200%;
            height: 200%;
            background: rgba(255,255,255,0.1);
            transform: rotate(30deg);
            z-index: 0;
        }
        .content {
            position: relative;
            z-index: 1;
        }
        .header {
            text-align: center;
            margin-bottom: 30px;
        }
        .header h1 {
            margin: 0;
            font-size: 28px;
            font-weight: bold;
        }
        .header p {
            margin: 5px 0 0 0;
            font-size: 14px;
            opacity: 0.9;
        }
        .main-content {
            display: flex;
            justify-content: space-between;
        }
        .left-section {
            flex: 1;
            padding-right: 30px;
        }
        .right-section {
            text-align: center;
        }
        .field {
            margin-bottom: 15px;
        }
        .field-label {
            font-size: 12px;
            opacity: 0.8;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        .field-value {
            font-size: 16px;
            font-weight: bold;
            margin-top: 2px;
        }
        .ubic-number {
            background: rgba(255,255,255,0.2);
            padding: 10px 15px;
            border-radius: 8px;
            text-align: center;
            margin-bottom: 20px;
        }
        .qr-code {
            width: 120px;
            height: 120px;
            background: white;
            border-radius: 10px;
            padding: 10px;
            margin-bottom: 15px;
        }
        .licenses {
            margin-top: 20px;
        }
        .license-item {
            font-size: 12px;
            margin: 5px 0;
            opacity: 0.9;
        }
    </style>
</head>
<body>
    <div class="card">
        <div class="content">
            <div class="header">
                <h1>UNIFIED BUSINESS IDENTITY CARD</h1>
                <p>Government of Delhi | One Nation, One Portal</p>
            </div>
            
            <div class="ubic-number">
                <div class="field-label">UBIC Number</div>
                <div class="field-value" style="font-size: 18px;">${cardData.ubicNumber}</div>
            </div>
            
            <div class="main-content">
                <div class="left-section">
                    <div class="field">
                        <div class="field-label">Entrepreneur Name</div>
                        <div class="field-value">${cardData.entrepreneurName}</div>
                    </div>
                    
                    <div class="field">
                        <div class="field-label">Business Name</div>
                        <div class="field-value">${cardData.businessName}</div>
                    </div>
                    
                    <div class="field">
                        <div class="field-label">Business Type</div>
                        <div class="field-value">${cardData.businessType}</div>
                    </div>
                    
                    <div class="field">
                        <div class="field-label">Contact</div>
                        <div class="field-value">${cardData.contactPhone}</div>
                        <div class="field-value" style="font-size: 14px;">${cardData.contactEmail}</div>
                    </div>
                    
                    <div class="licenses">
                        <div class="field-label">License Numbers</div>
                        ${cardData.udyamRegNo ? `<div class="license-item">UDYAM: ${cardData.udyamRegNo}</div>` : ''}
                        ${cardData.gstin ? `<div class="license-item">GSTIN: ${cardData.gstin}</div>` : ''}
                        ${cardData.fssaiNo ? `<div class="license-item">FSSAI: ${cardData.fssaiNo}</div>` : ''}
                        ${cardData.dpccNo ? `<div class="license-item">DPCC: ${cardData.dpccNo}</div>` : ''}
                    </div>
                </div>
                
                <div class="right-section">
                    <img src="${cardData.qrCode}" alt="QR Code" class="qr-code">
                    <div class="field-label">Scan to Verify</div>
                    <div style="margin-top: 20px;">
                        <div class="field-label">Issued Date</div>
                        <div class="field-value" style="font-size: 14px;">${cardData.issuedDate}</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>
  `;
};

module.exports = {
  createUBICNumber,
  signUBIC,
  generateUBICCard
};