# ============================================================================
# EduVidya Pro - AI Context File for Claude
# Version: 1.0
# Purpose: Provide comprehensive project context to Claude AI
# ============================================================================

# EduVidya Pro - Enterprise Multilingual Online Tutoring Platform

## Project Overview

EduVidya Pro is an enterprise-grade, multilingual online tutoring platform purpose-built for the Indian education market. It combines the best features from the world's top 10 tutoring platforms (Khan Academy, Preply, Coursera, Varsity Tutors, Chegg, Wyzant, Tutor.com, Brighterly, Superprof, and Wiingy) while addressing critical gaps for Indian learners.

### Vision
"To democratize quality education in India by connecting every learner — from rural Maharashtra to metropolitan cities — with expert tutors, AI-powered learning tools, and curriculum-aligned content in their own language, at a price every family can afford."

### Mission
Build a world-class tutoring platform that combines live 1:1 and group tutoring, AI-powered doubt resolution, gamified learning, and comprehensive analytics — fully localized for 12 Indian languages — serving students, tutors, parents, schools, and coaching institutes on a single unified platform.

## Tech Stack

### Frontend
- **Web**: Next.js 14 (App Router), TypeScript, Tailwind CSS
- **Mobile**: React Native (Expo)
- **UI Components**: shadcn/ui, Radix UI
- **State Management**: Zustand, TanStack Query
- **Forms**: React Hook Form, Zod
- **Charts**: Recharts

### Backend
- **Runtime**: Node.js + Express (microservices)
- **AI Services**: Python FastAPI
- **API Style**: REST + GraphQL
- **Real-time**: Socket.io, WebSocket

### Databases
- **Primary**: PostgreSQL 15 (via Prisma ORM)
- **Documents**: MongoDB 7
- **Cache**: Redis 7
- **Search**: Elasticsearch
- **Vectors**: Pinecone (AI embeddings)

### AI & ML
- **AI Tutor**: Claude API (Anthropic) - VidyaBot
- **Speech-to-Text**: OpenAI Whisper
- **RAG**: LangChain
- **Adaptive Learning**: TensorFlow
- **Translation**: DeepL API

### Video & Media
- **Live Sessions**: Agora.io SDK, WebRTC
- **Video Hosting**: Cloudflare Stream
- **Storage**: AWS S3 + CloudFront CDN

### Payments (India)
- **Primary Gateway**: Razorpay
- **Secondary Gateway**: PayU
- **Methods**: UPI, Cards, Net Banking, EMI, Wallets

### Communications
- **SMS**: Twilio
- **WhatsApp**: WhatsApp Business API
- **Email**: SendGrid
- **Push Notifications**: FCM, OneSignal

### Infrastructure
- **Cloud**: AWS ap-south-1 (Mumbai)
- **Container**: Docker, Kubernetes
- **CDN**: Cloudflare
- **CI/CD**: GitHub Actions, ArgoCD
- **Monitoring**: Datadog, Sentry, CloudWatch
- **Security**: AWS WAF, DDoS protection

## Architecture

### Monorepo Structure
```
eduvidya-pro/
├── apps/
│   ├── web/          # Next.js 14 web application
│   └── mobile/       # React Native Expo mobile app
├── services/
│   ├── auth/         # Authentication microservice (JWT + OTP)
│   ├── sessions/     # Live session management (Agora.io)
│   ├── payments/     # Payment processing (Razorpay)
│   ├── ai/           # VidyaBot AI tutor service
│   └── notifications/# WhatsApp/SMS/Email service
├── packages/
│   ├── db/           # Prisma schema and shared database models
│   ├── types/        # Shared TypeScript type definitions
│   └── ui/           # Shared React component library
├── infra/
│   ├── docker/       # Docker configurations
│   ├── k8s/          # Kubernetes manifests
│   └── terraform/    # Infrastructure as Code
├── docker-compose.yml
└── package.json
```

### Microservices Architecture
Each service is independently deployable with its own:
- Docker container
- Environment configuration
- Database schema (where applicable)
- API endpoints
- Monitoring/Logging

## User Roles

1. **STUDENT**: Access to learning content, sessions, AI tutor, tests
2. **TUTOR**: Create/host sessions, upload content, manage students, view earnings
3. **PARENT**: Monitor child's progress, payments, communicate with tutors
4. **SCHOOL**: Manage enrolled students, assign tutors, school analytics
5. **ADMIN**: Full platform access, user management, moderation

## Core Features

### 1. Live Learning Suite
- 1:1 HD Video Tutoring (Agora.io + WebRTC)
- Group Live Classes (2-30 students)
- Interactive Whiteboard with LaTeX
- Screen Sharing, Recording & Replay
- Breakout Rooms, Polls, Q&A Tools

### 2. VidyaBot AI Tutor
- 24/7 Socratic AI doubt resolution
- Marathi/Hindi language support
- Photo-to-Solution (upload question image)
- Board-aligned curriculum context
- Voice input via Whisper STT

### 3. Content Library
- 10,000+ video lessons (CBSE/SSC/HSC/State Boards)
- 100,000+ practice questions
- Previous year papers with solutions
- JEE/NEET/MPSC/UPSC prep content
- Tutor-created courses (marketplace)

### 4. Gamification Engine
- XP Points & Level System (20 levels)
- 100+ Achievement Badges
- Daily Streak Rewards
- Class/City/State/National Leaderboards
- Live Quiz Tournaments
- Virtual Rewards Store

### 5. Tutor Marketplace
- AI-powered tutor matching
- <15% acceptance rate (quality control)
- Video introductions
- Ratings & Reviews
- Flexible pricing (₹150-1500/hr)
- 15% commission (vs Preply's 33%)

### 6. Analytics & Reporting
- Student Progress Dashboard
- Weekly WhatsApp Parent Reports
- Tutor Performance Analytics
- School-wide Analytics
- Learning Heatmaps

### 7. B2B School Integration
- White-label platform option
- Bulk student enrollment
- Custom curriculum upload
- Teacher training module
- School dashboard

## Supported Languages

Phase 1: Marathi, Hindi, English (Full support)
Phase 2: Tamil, Telugu, Kannada (Basic Q&A)
Phase 3: Gujarati, Bengali, Punjabi (Basic Q&A)
Phase 4: Malayalam, Odia, Assamese (Basic Q&A)

## Curriculum Alignment

- Maharashtra SSC (Class 5-10)
- Maharashtra HSC (Class 11-12)
- CBSE (Class 1-12)
- ICSE/ISC
- JEE Main/Advanced
- NEET UG
- MPSC (Rajyaseva, PSI, STI)
- UPSC (Prelims + Mains)
- SSC, IBPS, CLAT, CAT

## Pricing Structure

### Student Subscriptions
- **Free**: ₹0 (5 AI doubts/day, 20 questions/day)
- **Basic**: ₹99/mo (Unlimited AI, full video library)
- **Standard**: ₹299/mo (All Basic + mock tests, parent dashboard)
- **Premium**: ₹599/mo (2 live sessions included, photo-to-solution)
- **Competitive**: ₹899/mo (Unlimited sessions, full test series)

### Tutor Session Pricing
- Standard: ₹150-500/hr (15% commission)
- Expert: ₹500-1500/hr (15% commission)
- Group: ₹80-600/seat (15% commission)

### B2B Licensing
- Schools: ₹15,000-1,00,000/year (based on student count)

## India-Specific Features

- UPI/PhonePe/Google Pay/Paytm payments
- Low-data mode (180p video)
- Offline content download
- WhatsApp-first notifications
- ₹-friendly pricing (₹150/session)
- 2G/3G network optimization
- Aadhaar-verified tutor badges
- Female student safety features

## Key Differentiators

1. **True Multilingual**: UI, content, AI, support all in Marathi/Hindi
2. **VidyaBot**: India-specific AI tutor with board alignment
3. **Most Affordable**: ₹150/session vs ₹3000+ on global platforms
4. **School Integration**: B2B white-label option
5. **Parent-First**: WhatsApp reports, session replay, spending control
6. **Gamification**: Culturally relevant rewards
7. **Photo-to-Solution**: AI-powered homework help
8. **Low Tutor Commission**: 15% (vs 33% at Preply)

## API Conventions

### RESTful Endpoints
```
GET    /api/v1/users
POST   /api/v1/users
GET    /api/v1/users/:id
PUT    /api/v1/users/:id
DELETE /api/v1/users/:id

GET    /api/v1/sessions
POST   /api/v1/sessions
GET    /api/v1/sessions/:id
PUT    /api/v1/sessions/:id
DELETE /api/v1/sessions/:id

POST   /api/v1/sessions/:id/book
POST   /api/v1/sessions/:id/feedback
```

### Response Format
```json
{
  "success": true,
  "data": { ... },
  "error": null,
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 100,
    "totalPages": 5
  }
}
```

### Error Format
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": { "email": "Invalid email format" }
  }
}
```

## Security Requirements

- AES-256 encryption at rest
- TLS 1.3 encryption in transit
- OAuth 2.0 + JWT authentication
- MFA for tutors and school admins
- India DPDP Act 2023 compliant
- PCI-DSS compliant payments
- SOC 2 certification roadmap
- Quarterly penetration testing

## Performance Targets

- Page load: <2s on 4G, <5s on 3G
- Video latency: <100ms (Agora SLA)
- AI response: <3s first token, <8s full
- Platform uptime: 99.9% SLA
- Support 100,000 concurrent users by Month 12

## Development Guidelines

### Code Style
- TypeScript strict mode
- ESLint + Prettier
- Conventional commits
- Feature branches with PR reviews

### Git Workflow
- main: Production-ready code
- develop: Integration branch
- feature/*: New features
- bugfix/*: Bug fixes
- hotfix/*: Critical production fixes

### Testing
- Unit tests: Jest, Vitest
- Integration tests: Supertest
- E2E tests: Playwright (web), Detox (mobile)
- Coverage: 80% minimum

### Code Review
- Minimum 1 approval required
- Lint must pass
- Tests must pass
- No unresolved comments

## Environment Variables

See `.env.example` for all required environment variables. Key categories:
- Database: DATABASE_URL, MONGODB_URI, REDIS_URL
- Auth: JWT_SECRET, JWT_REFRESH_SECRET
- SMS/OTP: TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN
- Payments: RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET
- Video: AGORA_APP_ID, AGORA_APP_CERTIFICATE
- AI: ANTHROPIC_API_KEY
- Email: SENDGRID_API_KEY
- WhatsApp: WHATSAPP_API_TOKEN
- AWS: AWS_ACCESS_KEY, AWS_SECRET_KEY, AWS_BUCKET

## Deployment

### Development
```bash
docker-compose up -d
npm run dev
```

### Production
```bash
# Build all services
npm run build

# Deploy to Kubernetes
kubectl apply -f infra/k8s/

# Or use AWS ECS/Fargate
```

## Monitoring & Observability

- **APM**: Datadog for application performance
- **Errors**: Sentry for error tracking
- **Logs**: CloudWatch, ELK Stack
- **Alerts**: PagerDuty integration
- **Dashboards**: Grafana

## Related Documentation

- [Blueprint](./EduVidya_Blueprint.html)
- [PRD](./EduVidya_Pro_PRD_v1.0.docx)
- [API Documentation](./docs/api/)
- [Database Schema](./packages/db/prisma/schema.prisma)
- [Component Library](./packages/ui/)

## Contact

- Product Team: EduVidya
- Institution: Shree Warana Vidyalaya, Warananagar, Kolhapur
- Email: support@eduvidyapro.com
- Website: https://eduvidyapro.com

---

*Last Updated: March 2026*
*Version: 1.0*
