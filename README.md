# EduVidya Pro

Enterprise Multilingual Online Tutoring Platform for India

## 🎯 Overview

EduVidya Pro is an enterprise-grade, multilingual online tutoring platform purpose-built for the Indian education market. It combines live 1:1 and group tutoring, AI-powered doubt resolution (VidyaBot), gamified learning, and comprehensive analytics — fully localized for 12 Indian languages.

## ✨ Key Features

- **Live Video Sessions**: HD 1:1 and group tutoring with interactive whiteboard
- **VidyaBot AI Tutor**: 24/7 Socratic AI in Marathi/Hindi with board-aligned context
- **Content Library**: 10,000+ video lessons, 100,000+ questions, JEE/NEET/MPSC prep
- **Gamification**: XP, badges, streaks, leaderboards, quiz tournaments
- **Parent Dashboard**: WhatsApp reports, session replay, spending control
- **B2B School Integration**: White-label platform for schools and coaching institutes
- **India-First Payments**: UPI, PhonePe, Paytm, EMI via Razorpay

## 🏗️ Architecture

```
eduvidya-pro/
├── apps/
│   ├── web/          # Next.js 14 web application
│   └── mobile/       # React Native Expo mobile app
├── services/
│   ├── auth/         # Authentication microservice
│   ├── sessions/     # Live session management
│   ├── payments/     # Payment processing
│   ├── ai/           # VidyaBot AI tutor
│   └── notifications/# WhatsApp/SMS/Email
├── packages/
│   ├── db/           # Prisma schema
│   ├── types/        # Shared TypeScript types
│   └── ui/           # Shared component library
├── infra/            # Docker, Kubernetes configs
└── docker-compose.yml
```

## 🛠️ Tech Stack

| Category | Technology |
|----------|------------|
| Web | Next.js 14, TypeScript, Tailwind CSS |
| Mobile | React Native (Expo) |
| Backend | Node.js + Express, Python (AI) |
| Database | PostgreSQL, MongoDB, Redis |
| AI | Claude API, LangChain, Whisper |
| Video | Agora.io, WebRTC |
| Payments | Razorpay, PayU |
| Infrastructure | AWS (Mumbai), Kubernetes |

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- Docker & Docker Compose
- npm or yarn

### 1. Clone & Install

```bash
git clone https://github.com/eduvidya/eduvidya-pro.git
cd eduvidya-pro
npm install
```

### 2. Setup Environment

```bash
cp .env.example .env.local
# Edit .env.local with your API keys
```

### 3. Start Infrastructure

```bash
docker-compose up -d
```

### 4. Start Development

```bash
# All apps in development mode
npm run dev

# Or individual apps
npm run dev:web
npm run dev:mobile

# Start microservices
npm run dev:services
```

### 5. Access Applications

- Web App: http://localhost:3000
- API: http://localhost:4000
- Services: http://localhost:4001-4005

## 📦 Available Scripts

```json
{
  "dev": "Run all apps in development",
  "dev:web": "Next.js web app",
  "dev:mobile": "React Native mobile app",
  "dev:services": "All microservices",
  "build": "Build all apps",
  "build:web": "Build Next.js app",
  "build:mobile": "Build React Native app",
  "lint": "Run ESLint",
  "lint:fix": "Fix ESLint errors",
  "format": "Format code with Prettier",
  "test": "Run tests",
  "test:watch": "Run tests in watch mode",
  "test:coverage": "Run tests with coverage",
  "db:migrate": "Run Prisma migrations",
  "db:generate": "Generate Prisma client",
  "db:seed": "Seed database",
  "docker:up": "Start Docker services",
  "docker:down": "Stop Docker services"
}
```

## 🔑 Environment Variables

See `.env.example` for all required variables:

```bash
# Database
DATABASE_URL="postgresql://..."
MONGODB_URI="mongodb://..."
REDIS_URL="redis://..."

# Authentication
JWT_SECRET="your-jwt-secret"
JWT_REFRESH_SECRET="your-refresh-secret"
TWILIO_ACCOUNT_SID="..."
TWILIO_AUTH_TOKEN="..."

# Payments
RAZORPAY_KEY_ID="..."
RAZORPAY_KEY_SECRET="..."

# Video
AGORA_APP_ID="..."
AGORA_APP_CERTIFICATE="..."

# AI
ANTHROPIC_API_KEY="..."

# Email & SMS
SENDGRID_API_KEY="..."
WHATSAPP_API_TOKEN="..."

# AWS
AWS_ACCESS_KEY="..."
AWS_SECRET_KEY="..."
AWS_BUCKET="..."
AWS_REGION="ap-south-1"
```

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# E2E tests
npm run test:e2e
```

## 📱 Supported Platforms

### Languages
- Phase 1: Marathi, Hindi, English (Full support)
- Phase 2: Tamil, Telugu, Kannada
- Phase 3: Gujarati, Bengali, Punjabi
- Phase 4: Malayalam, Odia, Assamese

### Curriculum
- Maharashtra SSC/HSC
- CBSE, ICSE
- JEE Main/Advanced, NEET
- MPSC, UPSC, SSC

## 👥 User Roles

| Role | Access Level |
|------|-------------|
| Student | Learning, sessions, AI tutor |
| Tutor | Sessions, content, earnings |
| Parent | Monitor child, payments |
| School | Manage students, analytics |
| Admin | Full platform access |

## 💰 Pricing

### Student Plans
- **Free**: ₹0 (5 AI doubts/day)
- **Basic**: ₹99/mo
- **Standard**: ₹299/mo
- **Premium**: ₹599/mo (2 live sessions)
- **Competitive**: ₹899/mo (Unlimited)

### Tutor Commission
- **15%** platform fee (vs Preply's 33%)

## 📊 Key Metrics

| Metric | Month 3 | Month 6 | Month 12 |
|--------|---------|---------|----------|
| MAU | 500 | 5,000 | 50,000 |
| Tutors | 100 | 500 | 3,000 |
| Sessions/Month | 300 | 5,000 | 75,000 |
| MRR | ₹50K | ₹5L | ₹50L |

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'feat: add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

Proprietary - EduVidya Pro. All rights reserved.

## 📞 Support

- Email: support@eduvidyapro.com
- Documentation: https://docs.eduvidyapro.com
- Issues: https://github.com/eduvidya/eduvidya-pro/issues

---

Built with ❤️ for Indian students

*शिक्षण हे सर्वांसाठी — Education for All*
