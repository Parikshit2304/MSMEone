const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function seedEnhancedData() {
  console.log('🚀 Seeding enhanced MSME portal data...');

  try {
    // Clear existing data
    await prisma.complianceLog.deleteMany();
    await prisma.infraAsset.deleteMany();
    await prisma.trainingSession.deleteMany();
    await prisma.creditOffer.deleteMany();
    await prisma.smartZone.deleteMany();

    // Create Smart Zones
    // const okhlaZone = await prisma.smartZone.create({
    //   data: {
    //     name: 'Okhla Industrial Area',
    //     code: 'OKH',
    //     description: 'Premier industrial zone in South Delhi with modern infrastructure and excellent connectivity',
    //     address: 'Okhla Industrial Area, Phase I & II, New Delhi - 110020',
    //     pinCodes: ['110020', '110025'],
    //     gisCoordinates: {
    //       type: 'Polygon',
    //       coordinates: [[[77.2750, 28.5355], [77.2850, 28.5355], [77.2850, 28.5255], [77.2750, 28.5255], [77.2750, 28.5355]]]
    //     },
    //     centerLat: 28.5305,
    //     centerLng: 77.2800,
    //     facilities: {
    //       powerSupply: '24x7',
    //       waterSupply: 'Adequate',
    //       sewerage: 'Connected',
    //       roadAccess: 'Excellent',
    //       publicTransport: 'Metro connectivity'
    //     },
    //     contactOfficer: 'Rajesh Kumar',
    //     contactPhone: '011-26810234',
    //     contactEmail: 'okhla.zone@delhi.gov.in'
    //   }
    // });

    // const bawanaZone = await prisma.smartZone.create({
    //   data: {
    //     name: 'Bawana Industrial Area',
    //     code: 'BAW',
    //     description: 'Large industrial zone in North West Delhi with focus on manufacturing and logistics',
    //     address: 'Bawana Industrial Area, Delhi - 110039',
    //     pinCodes: ['110039', '110040'],
    //     gisCoordinates: {
    //       type: 'Polygon',
    //       coordinates: [[[77.0450, 28.7855], [77.0650, 28.7855], [77.0650, 28.7655], [77.0450, 28.7655], [77.0450, 28.7855]]]
    //     },
    //     centerLat: 28.7755,
    //     centerLng: 77.0550,
    //     facilities: {
    //       powerSupply: '24x7',
    //       waterSupply: 'Adequate',
    //       sewerage: 'Under development',
    //       roadAccess: 'Good',
    //       publicTransport: 'Bus connectivity'
    //     },
    //     contactOfficer: 'Priya Sharma',
    //     contactPhone: '011-27890123',
    //     contactEmail: 'bawana.zone@delhi.gov.in'
    //   }
    // });

    // const narelaZone = await prisma.smartZone.create({
    //   data: {
    //     name: 'Narela Industrial Area',
    //     code: 'NAR',
    //     description: 'Emerging industrial zone with modern facilities and green infrastructure',
    //     address: 'Narela Industrial Area, Delhi - 110040',
    //     pinCodes: ['110040', '110041'],
    //     gisCoordinates: {
    //       type: 'Polygon',
    //       coordinates: [[[77.0850, 28.8255], [77.1050, 28.8255], [77.1050, 28.8055], [77.0850, 28.8055], [77.0850, 28.8255]]]
    //     },
    //     centerLat: 28.8155,
    //     centerLng: 77.0950,
    //     facilities: {
    //       powerSupply: '24x7',
    //       waterSupply: 'Excellent',
    //       sewerage: 'Modern STP',
    //       roadAccess: 'Excellent',
    //       publicTransport: 'Metro planned'
    //     },
    //     contactOfficer: 'Amit Singh',
    //     contactPhone: '011-27123456',
    //     contactEmail: 'narela.zone@delhi.gov.in'
    //   }
    // });

    // console.log('✅ Created 3 Smart Industrial Zones');

    // Create Infrastructure Assets
    await prisma.infraAsset.createMany({
      data: [
        // Okhla Zone Assets
        {
          name: 'CNC Machining Center',
          type: 'machine',
          description: '5-axis CNC machine for precision manufacturing',
          capacity: '24 hours/day',
          hourlyRate: 500,
          dailyRate: 10000,
          monthlyRate: 250000,
          availability: { schedule: 'mon-sat', hours: '9-18' },
          specifications: {
            model: 'DMG MORI NHX 4000',
            accuracy: '±0.005mm',
            workpiece: '400x400x330mm'
          },
          images: ['https://images.pexels.com/photos/162553/keys-workshop-mechanic-tools-162553.jpeg'],
          zoneId: okhlaZone.id
        },
        {
          name: 'Materials Testing Laboratory',
          type: 'lab',
          description: 'Comprehensive materials testing and quality certification lab',
          capacity: '50 tests/day',
          hourlyRate: 200,
          dailyRate: 1500,
          monthlyRate: 35000,
          availability: { schedule: 'mon-fri', hours: '9-17' },
          specifications: {
            tests: ['Tensile', 'Hardness', 'Chemical Analysis'],
            certifications: ['NABL', 'ISO 17025']
          },
          images: ['https://images.pexels.com/photos/2280549/pexels-photo-2280549.jpeg'],
          zoneId: okhlaZone.id
        },
        // Bawana Zone Assets
        {
          name: 'Warehouse Storage Facility',
          type: 'warehouse',
          description: 'Climate-controlled warehouse with modern inventory management',
          capacity: '10000 sq ft',
          dailyRate: 50,
          monthlyRate: 1200,
          availability: { schedule: 'mon-sun', hours: '24x7' },
          specifications: {
            temperature: '15-25°C',
            humidity: '45-65%',
            security: '24x7 CCTV'
          },
          images: ['https://images.pexels.com/photos/4481259/pexels-photo-4481259.jpeg'],
          zoneId: bawanaZone.id
        },
        {
          name: 'Logistics Hub',
          type: 'logistics',
          description: 'Multi-modal logistics facility with truck parking and loading bays',
          capacity: '100 trucks/day',
          hourlyRate: 100,
          dailyRate: 2000,
          availability: { schedule: 'mon-sun', hours: '24x7' },
          specifications: {
            bays: '20 loading bays',
            parking: '200 truck capacity',
            weighbridge: 'Available'
          },
          images: ['https://images.pexels.com/photos/1427107/pexels-photo-1427107.jpeg'],
          zoneId: bawanaZone.id
        }
      ]
    });

    console.log('✅ Created infrastructure assets');

    // Create Training Sessions
    await prisma.trainingSession.createMany({
      data: [
        {
          title: 'Digital Marketing for MSMEs',
          description: 'Learn digital marketing strategies to grow your business online',
          type: 'digital',
          mode: 'hybrid',
          startDate: new Date('2025-02-15T10:00:00Z'),
          endDate: new Date('2025-02-15T16:00:00Z'),
          venue: 'Okhla Zone Training Center',
          maxParticipants: 30,
          fee: 0,
          instructor: 'Dr. Neha Gupta',
          materials: {
            slides: 'digital-marketing-slides.pdf',
            resources: ['google-ads-guide.pdf', 'social-media-toolkit.zip']
          },
          zoneId: okhlaZone.id
        },
        {
          title: 'Export Documentation Workshop',
          description: 'Complete guide to export documentation and procedures',
          type: 'export',
          mode: 'physical',
          startDate: new Date('2025-02-20T09:00:00Z'),
          endDate: new Date('2025-02-20T17:00:00Z'),
          venue: 'Bawana Zone Conference Hall',
          maxParticipants: 25,
          fee: 500,
          instructor: 'CA Vikram Mehta',
          materials: {
            handbook: 'export-documentation-handbook.pdf'
          },
          zoneId: bawanaZone.id
        },
        {
          title: 'GST Compliance and Return Filing',
          description: 'Master GST compliance requirements and return filing procedures',
          type: 'compliance',
          mode: 'online',
          startDate: new Date('2025-02-25T14:00:00Z'),
          endDate: new Date('2025-02-25T17:00:00Z'),
          venue: 'Online Webinar',
          maxParticipants: 100,
          fee: 0,
          instructor: 'CA Sunita Agarwal',
          materials: {
            presentation: 'gst-compliance-guide.pdf',
            software: 'gst-return-filing-tool.zip'
          },
          zoneId: narelaZone.id
        }
      ]
    });

    console.log('✅ Created training sessions');

    // Create Credit Offers
    await prisma.creditOffer.createMany({
      data: [
        {
          lenderName: 'State Bank of India',
          lenderType: 'bank',
          productName: 'SBI SME Loan',
          minAmount: 100000,
          maxAmount: 10000000,
          interestRate: 9.5,
          processingFee: 5000,
          tenure: '12-84 months',
          collateral: 'required',
          eligibility: {
            minTurnover: 1000000,
            minCreditScore: 650,
            businessAge: 2
          },
          documents: ['Financial statements', 'ITR', 'Bank statements', 'Collateral documents'],
          features: ['Quick processing', 'Flexible repayment', 'Competitive rates'],
          applicationUrl: 'https://sbi.co.in/sme-loans'
        },
        {
          lenderName: 'HDFC Bank',
          lenderType: 'bank',
          productName: 'Business Loan',
          minAmount: 200000,
          maxAmount: 15000000,
          interestRate: 10.25,
          processingFee: 7500,
          tenure: '12-96 months',
          collateral: 'required',
          eligibility: {
            minTurnover: 1500000,
            minCreditScore: 700,
            businessAge: 3
          },
          documents: ['Audited financials', 'ITR', 'Bank statements', 'Property documents'],
          features: ['Digital processing', 'Doorstep service', 'Flexible EMI'],
          applicationUrl: 'https://hdfcbank.com/business-loans'
        },
        {
          lenderName: 'LendingKart',
          lenderType: 'fintech',
          productName: 'Business Loan',
          minAmount: 50000,
          maxAmount: 2000000,
          interestRate: 12.0,
          processingFee: 2500,
          tenure: '6-36 months',
          collateral: 'not_required',
          eligibility: {
            minTurnover: 500000,
            minCreditScore: 600,
            businessAge: 1
          },
          documents: ['Bank statements', 'GST returns', 'ITR'],
          features: ['No collateral', 'Quick approval', 'Digital process'],
          applicationUrl: 'https://lendingkart.com'
        },
        {
          lenderName: 'Indifi',
          lenderType: 'fintech',
          productName: 'Revenue Based Financing',
          minAmount: 100000,
          maxAmount: 5000000,
          interestRate: 15.0,
          processingFee: 3000,
          tenure: '6-24 months',
          collateral: 'not_required',
          eligibility: {
            minTurnover: 800000,
            minCreditScore: 650,
            businessAge: 2
          },
          documents: ['Bank statements', 'GST returns', 'Revenue proof'],
          features: ['Revenue-based repayment', 'No fixed EMI', 'Growth-friendly'],
          applicationUrl: 'https://indifi.com'
        },
        {
          lenderName: 'MUDRA Scheme',
          lenderType: 'government',
          productName: 'Pradhan Mantri MUDRA Yojana',
          minAmount: 10000,
          maxAmount: 1000000,
          interestRate: 8.5,
          processingFee: 0,
          tenure: '12-60 months',
          collateral: 'not_required',
          eligibility: {
            businessType: 'micro',
            sector: 'non-farm'
          },
          documents: ['Aadhaar', 'PAN', 'Business plan', 'Bank statements'],
          features: ['Government subsidy', 'No processing fee', 'Easy approval'],
          applicationUrl: 'https://mudra.org.in'
        },
        {
          lenderName: 'CGTMSE',
          lenderType: 'government',
          productName: 'Credit Guarantee Scheme',
          minAmount: 500000,
          maxAmount: 20000000,
          interestRate: 9.0,
          processingFee

: 0,
          tenure: '12-84 months',
          collateral: 'not_required',
          eligibility: {
            businessType: 'micro_small',
            sector: 'manufacturing_services'
          },
          documents: ['Project report', 'Financial statements', 'MSME certificate'],
          features: ['80% guarantee coverage', 'No collateral up to ₹2 crore', 'Bank partnership'],
          applicationUrl: 'https://cgtmse.in'
        }
      ]
    });

    console.log('✅ Created 6 credit offers');

    // Create sample compliance items for demonstration
    const sampleUser = await prisma.user.findFirst();
    if (sampleUser) {
      await prisma.complianceLog.createMany({
        data: [
          {
            userId: sampleUser.id,
            type: 'gst_return',
            title: 'GST Return Filing - GSTR-3B',
            description: 'Monthly GST return filing for January 2025',
            dueDate: new Date('2025-02-20T23:59:59Z'),
            priority: 'high',
            documents: ['sales_register', 'purchase_register', 'gst_payments']
          },
          {
            userId: sampleUser.id,
            type: 'fssai_renewal',
            title: 'FSSAI License Renewal',
            description: 'Annual FSSAI license renewal due',
            dueDate: new Date('2025-06-15T23:59:59Z'),
            priority: 'medium',
            documents: ['fssai_certificate', 'water_test_report', 'premises_photos']
          },
          {
            userId: sampleUser.id,
            type: 'dpcc_renewal',
            title: 'DPCC Consent Renewal',
            description: 'Annual DPCC consent to operate renewal',
            dueDate: new Date('2025-03-30T23:59:59Z'),
            priority: 'high',
            documents: ['pollution_monitoring_report', 'waste_disposal_certificates']
          }
        ]
      });

      console.log('✅ Created sample compliance items');
    }

    console.log('🎉 Enhanced data seeding completed successfully!');

  } catch (error) {
    console.error('❌ Enhanced seeding failed:', error);
    throw error;
  }
}

seedEnhancedData()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });