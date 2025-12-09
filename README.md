# One Nation, One Portal - MSME Delhi

A comprehensive MSME registration portal for Delhi with integrated government schemes, chatbot assistance, and digital identity card generation.

## 🚀 Features

### Core Functionality
- **Multi-step MSME Registration**: Aadhaar → PAN enforced workflow with conditional license sections
- **Dynamic License Registration**: FSSAI, DPCC, Factory, GST, Fire NOC, Drug License based on business criteria
- **Government Scheme Recommendations**: Intelligent eligibility analysis for Central & Delhi schemes
- **Voice & Text Chatbot**: Open-source STT/TTS with retrieval-based responses
- **UBIC Card Generator**: Digital business identity cards with QR verification
- **Document Management**: Secure upload and organization of business documents

### Authentication & Security
- **Multi-modal Login**: UDYAM ID / Aadhaar / PAN with OTP verification
- **Data Protection**: Encrypted PII storage and hashed identifiers
- **Rate Limiting**: Protection against abuse and spam
- **Row Level Security**: Database-level access control

### User Experience
- **Multilingual Support**: English & Hindi throughout the application
- **Responsive Design**: Mobile-first approach with accessibility compliance
- **Real-time Dashboard**: Compliance tracking and analytics
- **Progressive Web App**: Offline capabilities and native app experience

## 🛠 Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **React Hook Form** with Yup validation
- **TanStack Query** for data fetching
- **React Router** for navigation
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **Prisma ORM** with PostgreSQL
- **JWT Authentication** with bcrypt
- **Multer** for file uploads
- **Node Cron** for scheduled jobs
- **Lunr.js** for search indexing

### Additional Services
- **Web Speech API** for STT/TTS
- **QR Code Generation** for UBIC verification
- **Email Notifications** for compliance reminders
- **PDF/PNG Generation** for document exports

## 📋 Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+
- Modern web browser with JavaScript enabled

## 🚀 Quick Start

### 1. Clone and Install
```bash
git clone <repository-url>
cd msme-portal-delhi
npm run setup
```

### 2. Database Setup
```bash
# Copy environment file
cp backend/.env.example backend/.env

# Edit backend/.env with your database credentials
# DATABASE_URL="postgresql://username:password@localhost:5432/msme_portal"

# Run migrations and seed data
npm run setup:db
```

### 3. Start Development Servers
```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run dev:frontend  # http://localhost:5173
npm run dev:backend   # http://localhost:3001
```

## 📁 Project Structure

```
msme-portal-delhi/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/          # Page components
│   │   ├── contexts/       # React contexts (Auth, Language)
│   │   ├── config/         # Configuration files
│   │   └── utils/          # Utility functions
│   └── package.json
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── routes/         # API route handlers
│   │   ├── middleware/     # Express middleware
│   │   ├── utils/          # Business logic utilities
│   │   ├── jobs/           # Scheduled job definitions
│   │   └── scripts/        # Database seed scripts
│   ├── prisma/             # Database schema and migrations
│   └── package.json
└── README.md
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
DATABASE_URL="postgresql://username:password@localhost:5432/msme_portal"
JWT_SECRET="your-super-secret-jwt-key-here"
ENCRYPTION_SECRET="your-encryption-secret-key-32-chars"
UBIC_SIGNING_SECRET="your-ubic-signing-secret-key"
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-email-password"
PORT=3001
NODE_ENV=development
```

#### Frontend (.env)
```env
VITE_API_BASE_URL=http://localhost:3001/api
```

## 📊 Database Schema

The application uses PostgreSQL with Prisma ORM. Key entities include:

- **Users**: Authentication and profile management
- **MSMERegistrations**: Multi-step form data storage
- **Schemes**: Government scheme definitions with eligibility rules
- **UBIC**: Digital identity card records
- **Documents**: File upload management
- **ChatSessions**: Chatbot conversation history

## 🤖 Chatbot Implementation

The chatbot uses a retrieval-based approach without external LLMs:

- **Intent Detection**: Regex and keyword-based pattern matching
- **Search Engine**: Lunr.js for FAQ and document retrieval
- **STT/TTS**: Web Speech API with fallback options
- **Multilingual**: Supports English and Hindi responses
- **Business Integration**: Direct API calls for scheme eligibility and status checks

## 🎯 MSME Registration Flow

1. **Aadhaar Verification** (mandatory first step)
2. **PAN Verification** (mandatory second step)
3. **Personal Details** (contact and demographic info)
4. **Enterprise Details** (business name and address)
5. **Bank Details** (account information for benefits)
6. **Business Details** (industry type and turnover)
7. **Conditional Licenses** (auto-shown based on business criteria):
   - FSSAI: Food Products industry
   - DPCC: Manufacturing industry
   - Factory: Plant area > 250 sq.m
   - GST: Turnover > ₹20L goods / ₹10L services
   - Fire NOC: Public access premises
   - Drug License: Pharma/Medical/Cosmetics

## 🏛 Government Scheme Integration

The scheme recommender evaluates eligibility using:

- **Business Profile Matching**: Industry type, location, turnover
- **License Requirements**: Checks for required registrations
- **Conditional Eligibility**: Identifies missing requirements
- **Real-time Updates**: Dynamic scheme availability

Sample schemes included:
- Delhi MSME Capital Subsidy Scheme
- Prime Minister's Employment Generation Programme (PMEGP)
- Credit Guarantee Fund Trust for MSMEs (CGTMSE)
- Technology Upgradation Fund Scheme (TUFS)

## 🔐 Security Features

- **Data Encryption**: PII fields encrypted at rest
- **Identifier Hashing**: Aadhaar/PAN numbers hashed before storage
- **Rate Limiting**: API endpoint protection
- **Input Validation**: Comprehensive form and API validation
- **CORS Protection**: Configured for production deployment
- **JWT Security**: Secure token-based authentication

## 📱 UBIC Card System

The Unified Business Identity Card provides:

- **Unique Identification**: Format: UBIC-DEL-YYYYMMDD-XXXXXX
- **QR Verification**: Cryptographically signed QR codes
- **Multiple Formats**: PDF and PNG downloads
- **Online Verification**: Public verification endpoint
- **Digital Signatures**: HMAC-based authenticity verification

## 📧 Notification System

Automated compliance reminders:

- **Weekly Schedule**: Every Monday 9:00 AM IST
- **License Expiry Alerts**: 6 months advance notice
- **Renewal Reminders**: 30 and 90-day notifications
- **Email Integration**: SMTP-based delivery system

## 🧪 Testing

```bash
# Run backend tests
cd backend && npm test

# Run frontend tests
cd frontend && npm test

# Run integration tests
npm run test:integration
```

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Setup
1. Set up PostgreSQL database
2. Configure environment variables
3. Run database migrations
4. Set up email service (SMTP)
5. Configure domain and SSL certificates

### Deployment Options
- **Traditional Hosting**: PM2 + Nginx
- **Container Deployment**: Docker + Docker Compose
- **Cloud Platforms**: AWS, Google Cloud, Azure
- **Serverless**: Vercel (frontend) + Railway (backend)

## 📚 API Documentation

The backend provides RESTful APIs with the following endpoints:

### Authentication
- `POST /api/auth/login` - Send OTP for login
- `POST /api/auth/verify-otp` - Verify OTP and get JWT

### Registration
- `POST /api/registration/msme` - Submit complete registration
- `PATCH /api/registration/save` - Save partial progress
- `GET /api/registration/:id/status` - Get registration status

### Schemes
- `GET /api/schemes/eligible` - Get eligible schemes for user
- `GET /api/schemes/all` - Get all schemes (admin)

### UBIC
- `POST /api/ubic/generate` - Generate UBIC card
- `GET /api/ubic/verify/:number` - Verify UBIC authenticity

### Chat
- `POST /api/chat/query` - Process chatbot query
- `GET /api/chat/history/:sessionId` - Get chat history

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- **Email**: support@msme.delhi.gov.in
- **Phone**: 1800-XXX-XXXX (Toll Free)
- **Documentation**: [Wiki](link-to-wiki)
- **Issues**: [GitHub Issues](link-to-issues)

## 🙏 Acknowledgments

- Government of Delhi for policy guidance
- Ministry of MSME for scheme information
- Open source community for tools and libraries
- Beta testers and early adopters for feedback

---

**Built with ❤️ for Indian MSMEs**