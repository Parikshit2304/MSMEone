const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data
  await prisma.fAQ.deleteMany();
  await prisma.scheme.deleteMany();
  
  // Seed FAQ data
  console.log('📝 Seeding FAQ data...');
  await prisma.fAQ.createMany({
    data: [
      {
        question: 'How do I register for MSME?',
        answer: 'MSME registration can be completed in 7 steps through our portal. Start with Aadhaar verification, then PAN, followed by personal, enterprise, bank, and business details.',
        category: 'registration',
        language: 'en',
        keywords: ['register', 'msme', 'udyam', 'steps', 'process']
      },
      {
        question: 'What documents are required for FSSAI registration?',
        answer: 'For FSSAI registration, you need: Application form, identity proof, address proof, NOC from municipality, water analysis report, and layout plan of premises.',
        category: 'documents',
        language: 'en',
        keywords: ['fssai', 'documents', 'required', 'food', 'license']
      },
      {
        question: 'How can I check my application status?',
        answer: 'Login to your dashboard to view real-time status updates of all your applications and registrations. You will also receive email notifications for status changes.',
        category: 'status',
        language: 'en',
        keywords: ['status', 'check', 'track', 'application', 'progress']
      }
    ]
  });

  // Seed scheme data
  console.log('💡 Seeding government schemes...');
  
  // Delhi State Schemes
  await prisma.scheme.createMany({
    data: [
      {
        name: 'Delhi MSME Capital Subsidy Scheme',
        level: 'Delhi',
        agency: 'Department of Industries, Delhi',
        category: 'Finance',
        benefits: 'Capital subsidy up to 25% of plant & machinery cost, maximum ₹50 lakhs',
        applyLink: 'https://delhi.gov.in/schemes/capital-subsidy',
        eligibility: {
          logic: 'AND',
          conditions: [
            { field: 'state', operator: 'equals', value: 'Delhi' },
            { field: 'industryType', operator: 'includes', value: 'Manufacturing' },
            { field: 'totalAnnualTurnover', operator: '<=', value: 50000000 }
          ]
        },
        notes: 'For new manufacturing units and expansion projects'
      },
      {
        name: 'Delhi Interest Subsidy Scheme',
        level: 'Delhi',
        agency: 'Department of Industries, Delhi', 
        category: 'Finance',
        benefits: 'Interest subsidy @ 5% per annum for 5 years, maximum ₹10 lakhs per annum',
        applyLink: 'https://delhi.gov.in/schemes/interest-subsidy',
        eligibility: {
          logic: 'AND',
          conditions: [
            { field: 'state', operator: 'equals', value: 'Delhi' },
            { field: 'hasGSTIN', operator: 'equals', value: true },
            { field: 'totalAnnualTurnover', operator: '<=', value: 25000000 }
          ]
        },
        notes: 'For working capital and term loans'
      },
      {
        name: 'Delhi MSME Marketing Assistance Scheme',
        level: 'Delhi',
        agency: 'Department of Industries, Delhi',
        category: 'Marketing',
        benefits: 'Reimbursement of 75% exhibition expenses up to ₹2 lakhs per year',
        applyLink: 'https://delhi.gov.in/schemes/marketing-assistance',
        eligibility: {
          logic: 'AND',
          conditions: [
            { field: 'state', operator: 'equals', value: 'Delhi' },
            { field: 'registrationStatus', operator: 'equals', value: 'approved' }
          ]
        },
        notes: 'For participation in trade fairs and exhibitions'
      }
    ]
  });

  // Central Government Schemes  
  await prisma.scheme.createMany({
    data: [
      {
        name: 'Prime Ministers Employment Generation Programme (PMEGP)',
        level: 'Central',
        agency: 'Ministry of MSME',
        category: 'Finance',
        benefits: 'Margin money subsidy: 35% (General), 25% (OBC), 50% (SC/ST/Women/Minorities)',
        applyLink: 'https://www.kviconline.gov.in/pmegpeportal/',
        eligibility: {
          logic: 'AND',
          conditions: [
            { field: 'totalAnnualTurnover', operator: '<=', value: 10000000 },
            { field: 'registrationStatus', operator: 'equals', value: 'approved' }
          ]
        },
        notes: 'For new enterprises in manufacturing and service sectors'
      },
      {
        name: 'Credit Guarantee Fund Trust for Micro and Small Enterprises (CGTMSE)',
        level: 'Central', 
        agency: 'Ministry of MSME',
        category: 'Finance',
        benefits: 'Collateral-free credit up to ₹2 crores with guarantee coverage',
        applyLink: 'https://www.cgtmse.in/',
        eligibility: {
          logic: 'AND',
          conditions: [
            { field: 'totalAnnualTurnover', operator: '<=', value: 50000000 },
            { field: 'hasGSTIN', operator: 'equals', value: true }
          ]
        },
        notes: 'Credit guarantee scheme for MSMEs'
      },
      {
        name: 'Technology Upgradation Fund Scheme (TUFS)', 
        level: 'Central',
        agency: 'Ministry of Textiles',
        category: 'Technology',
        benefits: 'Capital investment subsidy and interest reimbursement for technology upgradation',
        applyLink: 'https://texmin.nic.in/schemes/technology-upgradation-fund-scheme-tufs',
        eligibility: {
          logic: 'AND',
          conditions: [
            { field: 'industryType', operator: 'includes', value: 'Textiles' },
            { field: 'totalAnnualTurnover', operator: '<=', value: 100000000 }
          ]
        },
        notes: 'For textile and apparel manufacturing units'
      },
      {
        name: 'Skill Development Programme for MSMEs',
        level: 'Central',
        agency: 'Ministry of MSME', 
        category: 'Skill',
        benefits: 'Free skill development training with certification and placement assistance',
        applyLink: 'https://msme.gov.in/skill-development',
        eligibility: {
          logic: 'OR',
          conditions: [
            { field: 'registrationStatus', operator: 'equals', value: 'approved' },
            { field: 'registrationStatus', operator: 'equals', value: 'submitted' }
          ]
        },
        notes: 'Training programs for entrepreneurs and workers'
      },
      {
        name: 'ZED (Zero Defect Zero Effect) Certification Scheme',
        level: 'Central',
        agency: 'Ministry of MSME',
        category: 'Green',
        benefits: 'Financial assistance for ZED certification and consultancy support',
        applyLink: 'https://zed.msme.gov.in/',
        eligibility: {
          logic: 'AND',
          conditions: [
            { field: 'industryType', operator: 'includes', value: 'Manufacturing' },
            { field: 'registrationStatus', operator: 'equals', value: 'approved' }
          ]
        },
        notes: 'Promotes sustainable manufacturing practices'
      }
    ]
  });

  console.log('✅ Database seeded successfully!');
  console.log('📊 Created:');
  console.log('   - 3 FAQ entries');
  console.log('   - 8 Government schemes (3 Delhi + 5 Central)');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });