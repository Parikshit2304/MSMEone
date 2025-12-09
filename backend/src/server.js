const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const registrationRoutes = require('./routes/registration');
const schemeRoutes = require('./routes/schemes');
const ubicRoutes = require('./routes/ubic');
const chatRoutes = require('./routes/chat');
const uploadRoutes = require('./routes/upload');
const adminRoutes = require('./routes/admin');
const zonesRoutes = require('./routes/zones');
const infrastructureRoutes = require('./routes/infrastructure');
const trainingRoutes = require('./routes/training');
const complianceRoutes = require('./routes/compliance');
const creditRoutes = require('./routes/credit');
const geminiChatRoutes = require('./routes/gemini-chat');



// Import scheduled jobs
require('./jobs/notifications');

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP'
});
app.use(limiter);

// Auth rate limiting (stricter)
const authLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // Limit each IP to 5 auth requests per hour
  skipSuccessfulRequests: true
});

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Static files
app.use('/uploads', express.static('uploads'));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/registration', registrationRoutes);
app.use('/api/schemes', schemeRoutes);
app.use('/api/ubic', ubicRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/upload', uploadRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/zones', zonesRoutes);
app.use('/api/infrastructure', infrastructureRoutes);
app.use('/api/training', trainingRoutes);
app.use('/api/compliance', complianceRoutes);
app.use('/api/credit', creditRoutes);
app.use('/api/gemini-chat', geminiChatRoutes);







// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    error: 'Something went wrong!',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`MSME Portal backend server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);

});

module.exports = app;