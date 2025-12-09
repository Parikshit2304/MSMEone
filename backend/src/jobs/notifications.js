const cron = require('node-cron');
const prisma = require('../config/database');

// Weekly notification job - Every Monday at 9:00 AM IST
cron.schedule('0 9 * * 1', async () => {
  console.log('Running weekly license expiry notification job...');
  
  try {
    // Get registrations with licenses expiring in 6 months
    const sixMonthsFromNow = new Date();
    sixMonthsFromNow.setMonth(sixMonthsFromNow.getMonth() + 6);
    
    // This is a mock implementation
    // In a real system, you would have proper license expiry tracking
    const upcomingExpiries = await prisma.mSMERegistration.findMany({
      where: {
        status: 'approved'
      },
      include: {
        user: true
      }
    });
    
    // Send notifications (mock)
    upcomingExpiries.forEach(registration => {
      console.log(`📧 Sending expiry notification to ${registration.user.contactEmail || registration.user.contactPhone}`);
      console.log(`   Enterprise: ${registration.formData.enterpriseName}`);
      console.log(`   UDYAM: ${registration.udyamRegNo}`);
      
      // In production, send actual email/SMS notifications
      sendExpiryNotification(registration);
    });
    
    console.log(`Processed ${upcomingExpiries.length} expiry notifications`);
    
  } catch (error) {
    console.error('Error in notification job:', error);
  }
}, {
  timezone: 'Asia/Kolkata'
});

const sendExpiryNotification = async (registration) => {
  // Mock email sending - integrate with actual email service
  const emailContent = `
    Dear ${registration.formData.entrepreneurName},
    
    This is a reminder that some of your business licenses are due for renewal soon:
    
    Enterprise: ${registration.formData.enterpriseName}
    UDYAM Registration: ${registration.udyamRegNo}
    
    Please log in to your dashboard to check renewal requirements and deadlines.
    
    Portal Link: ${process.env.FRONTEND_URL || 'http://localhost:5173'}
    
    Regards,
    One Nation One Portal Team
  `;
  
  console.log('📧 Email content prepared for:', registration.user.contactEmail);
  // In production: await emailService.send(...)
};

console.log('📅 Weekly notification job scheduled for every Monday at 9:00 AM IST');