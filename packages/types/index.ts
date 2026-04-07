// ============================================================================
// EduVidya Pro - Shared TypeScript Type Definitions
// Version: 1.0
// ============================================================================

// ----------------------------------------------------------------------------
// Enums
// ----------------------------------------------------------------------------

export enum UserRole {
  STUDENT = 'STUDENT',
  TUTOR = 'TUTOR',
  PARENT = 'PARENT',
  SCHOOL = 'SCHOOL',
  ADMIN = 'ADMIN',
}

export enum SessionType {
  ONE_ON_ONE = 'ONE_ON_ONE',
  GROUP = 'GROUP',
}

export enum SessionStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  NO_SHOW = 'NO_SHOW',
}

export enum PaymentMethod {
  UPI = 'UPI',
  CARD = 'CARD',
  NETBANKING = 'NETBANKING',
  EMI = 'EMI',
  WALLET = 'WALLET',
}

export enum PaymentStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

export enum SubscriptionPlan {
  FREE = 'FREE',
  BASIC = 'BASIC',
  STANDARD = 'STANDARD',
  PREMIUM = 'PREMIUM',
  COMPETITIVE = 'COMPETITIVE',
}

export enum SubscriptionStatus {
  ACTIVE = 'ACTIVE',
  EXPIRED = 'EXPIRED',
  CANCELLED = 'CANCELLED',
  PAUSED = 'PAUSED',
}

export enum Board {
  CBSE = 'CBSE',
  ICSE = 'ICSE',
  SSC = 'SSC',
  HSC = 'HSC',
  STATE_BOARD = 'STATE_BOARD',
}

export enum Language {
  MARATHI = 'MARATHI',
  HINDI = 'HINDI',
  ENGLISH = 'ENGLISH',
  TAMIL = 'TAMIL',
  TELUGU = 'TELUGU',
  KANNADA = 'KANNADA',
  GUJARATI = 'GUJARATI',
  BENGALI = 'BENGALI',
  PUNJABI = 'PUNJABI',
  MALAYALAM = 'MALAYALAM',
  ODIA = 'ODIA',
  ASSAMESE = 'ASSAMESE',
}

export enum TutorVerificationStatus {
  PENDING = 'PENDING',
  DOCUMENTS_SUBMITTED = 'DOCUMENTS_SUBMITTED',
  DEMO_PENDING = 'DEMO_PENDING',
  DEMO_COMPLETED = 'DEMO_COMPLETED',
  TRAINING_PENDING = 'TRAINING_PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum ExamType {
  JEE_MAIN = 'JEE_MAIN',
  JEE_ADVANCED = 'JEE_ADVANCED',
  NEET = 'NEET',
  UPSC = 'UPSC',
  MPSC = 'MPSC',
  SSC = 'SSC',
  IBPS = 'IBPS',
  CLAT = 'CLAT',
  CAT = 'CAT',
}

// ----------------------------------------------------------------------------
// User & Authentication Types
// ----------------------------------------------------------------------------

export interface Address {
  street?: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relation: string;
}

export interface User {
  id: string;
  email: string;
  phone: string;
  name: string;
  role: UserRole;
  avatar?: string;
  dateOfBirth?: string;
  gender?: 'MALE' | 'FEMALE' | 'OTHER';
  languagePreference: Language;
  address?: Address;
  emergencyContact?: EmergencyContact;
  isPhoneVerified: boolean;
  isEmailVerified: boolean;
  isActive: boolean;
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface StudentProfile extends User {
  role: UserRole.STUDENT;
  grade?: number;
  board: Board;
  school?: string;
  parentId?: string;
  linkedParentIds: string[];
  subjects: string[];
  weakAreas: string[];
  strongAreas: string[];
  learningStyle?: 'VISUAL' | 'AUDITORY' | 'READING' | 'KINESTHETIC';
  xpPoints: number;
  level: number;
  streakDays: number;
  lastActiveAt?: string;
  subscriptionId?: string;
  aiDailyUsage: number;
  aiDailyLimit: number;
}

export interface ParentProfile extends User {
  role: UserRole.PARENT;
  linkedStudentIds: string[];
  notificationPreferences: {
    whatsappReports: boolean;
    emailReports: boolean;
    pushNotifications: boolean;
    weeklyReportDay: number;
  };
  spendingLimit?: number;
}

export interface TutorProfile extends User {
  role: UserRole.TUTOR;
  bio: string;
  headline?: string;
  videoIntroUrl?: string;
  subjects: string[];
  boards: Board[];
  languages: Language[];
  hourlyRate: number;
  rating: number;
  reviewCount: number;
  yearsOfExperience: number;
  qualifications: Qualification[];
  verificationStatus: TutorVerificationStatus;
  isVerified: boolean;
  isBackgroundChecked: boolean;
  isAvailableForTrial: boolean;
  trialSessionMinutes: number;
  maxGroupSize: number;
  availability: WeeklyAvailability;
  earnings: TutorEarnings;
  stats: TutorStats;
  createdAt: string;
  updatedAt: string;
}

export interface Qualification {
  degree: string;
  institution: string;
  year: number;
  documentUrl?: string;
}

export interface WeeklyAvailability {
  monday: TimeSlot[];
  tuesday: TimeSlot[];
  wednesday: TimeSlot[];
  thursday: TimeSlot[];
  friday: TimeSlot[];
  saturday: TimeSlot[];
  sunday: TimeSlot[];
}

export interface TimeSlot {
  start: string;
  end: string;
}

export interface TutorEarnings {
  totalEarned: number;
  pendingPayout: number;
  totalSessions: number;
  lastPayoutDate?: string;
  nextPayoutDate?: string;
}

export interface TutorStats {
  totalSessions: number;
  completedSessions: number;
  cancelledSessions: number;
  noShowSessions: number;
  averageRating: number;
  totalReviews: number;
  studentCount: number;
  responseRate: number;
  responseTimeMinutes: number;
}

export interface SchoolProfile extends User {
  role: UserRole.SCHOOL;
  institutionName: string;
  institutionType: 'GOVT' | 'PRIVATE' | 'AIDED' | 'INTERNATIONAL';
  affiliation?: string;
  studentCount: number;
  teacherCount: number;
  licenseType: 'BASIC' | 'PREMIUM' | 'ENTERPRISE';
  customDomain?: string;
  whiteLabelEnabled: boolean;
  branding?: SchoolBranding;
  batches: Batch[];
  enrolledStudents: string[];
  assignedTutors: string[];
  subscriptionExpiry?: string;
  createdAt: string;
}

export interface SchoolBranding {
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  favicon?: string;
}

export interface Batch {
  id: string;
  name: string;
  description?: string;
  subject: string;
  grade: number;
  students: string[];
  assignedTutorId?: string;
  schedule: BatchSchedule[];
  createdAt: string;
}

export interface BatchSchedule {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

export interface AdminProfile extends User {
  role: UserRole.ADMIN;
  permissions: AdminPermission[];
  department?: string;
}

// Admin Permissions
export type AdminPermission =
  | 'USERS_MANAGE'
  | 'CONTENT_MANAGE'
  | 'TUTORS_APPROVE'
  | 'PAYMENTS_VIEW'
  | 'ANALYTICS_VIEW'
  | 'SETTINGS_MANAGE'
  | 'SUPPORT_HANDLE'
  | 'B2B_MANAGE';

// ----------------------------------------------------------------------------
// Session Types
// ----------------------------------------------------------------------------

export interface Session {
  id: string;
  tutorId: string;
  studentId?: string;
  groupSessionId?: string;
  type: SessionType;
  subject: string;
  board?: Board;
  grade?: number;
  title: string;
  description?: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  status: SessionStatus;
  price: number;
  currency: string;
  maxParticipants: number;
  currentParticipants: number;
  recordingUrl?: string;
  recordingAvailableUntil?: string;
  whiteboardSnapshotUrl?: string;
  resources?: SessionResource[];
  feedback?: SessionFeedback;
  attendance?: SessionAttendance;
  createdAt: string;
  updatedAt: string;
}

export interface GroupSession extends Omit<Session, 'studentId'> {
  type: SessionType.GROUP;
  enrolledStudentIds: string[];
  breakoutRooms?: BreakoutRoom[];
  isPublic: boolean;
  recordingEnabled: boolean;
}

export interface BreakoutRoom {
  id: string;
  name: string;
  studentIds: string[];
  isActive: boolean;
}

export interface SessionResource {
  id: string;
  type: 'PDF' | 'VIDEO' | 'LINK' | 'DOCUMENT';
  title: string;
  url: string;
  uploadedAt: string;
}

export interface SessionFeedback {
  id: string;
  sessionId: string;
  studentId: string;
  rating: number;
  comment?: string;
  strengths: string[];
  improvements: string[];
  wouldRecommend: boolean;
  createdAt: string;
}

export interface SessionAttendance {
  sessionId: string;
  attendees: AttendeeRecord[];
  lateComers: string[];
  noShows: string[];
}

export interface AttendeeRecord {
  userId: string;
  joinedAt: string;
  leftAt?: string;
  durationMinutes: number;
  wasPresent: boolean;
}

export interface SessionBooking {
  id: string;
  sessionId: string;
  studentId: string;
  status: 'CONFIRMED' | 'PENDING' | 'CANCELLED' | 'COMPLETED';
  bookedAt: string;
  paymentId?: string;
  isTrialSession: boolean;
  rescheduleCount: number;
  lastRescheduleAt?: string;
}

// ----------------------------------------------------------------------------
// Payment Types
// ----------------------------------------------------------------------------

export interface Payment {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  method: PaymentMethod;
  status: PaymentStatus;
  gateway: 'RAZORPAY' | 'PAYU';
  gatewayTransactionId?: string;
  gatewayOrderId?: string;
  gatewayPaymentId?: string;
  gatewaySignature?: string;
  webhookData?: Record<string, unknown>;
  description?: string;
  metadata?: Record<string, unknown>;
  gstAmount?: number;
  gstInvoiceUrl?: string;
  refundId?: string;
  refundAmount?: number;
  refundReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SessionPayment extends Payment {
  sessionId: string;
  tutorId: string;
  tutorShare: number;
  platformCommission: number;
  commissionPercent: number;
}

export interface SubscriptionPayment extends Payment {
  subscriptionId: string;
  plan: SubscriptionPlan;
  periodStart: string;
  periodEnd: string;
  autoRenew: boolean;
}

export interface TutorPayout {
  id: string;
  tutorId: string;
  amount: number;
  currency: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  method: 'NEFT' | 'IMPS' | 'BANK_TRANSFER';
  bankAccountNumber: string;
  bankName: string;
  ifscCode: string;
  transactionId?: string;
  scheduledDate: string;
  processedDate?: string;
  failureReason?: string;
  createdAt: string;
}

export interface Wallet {
  id: string;
  userId: string;
  balance: number;
  currency: string;
  referralCredits: number;
  cashbackBalance: number;
  totalSpent: number;
  totalEarned: number;
  transactions: WalletTransaction[];
  createdAt: string;
  updatedAt: string;
}

export interface WalletTransaction {
  id: string;
  walletId: string;
  type: 'CREDIT' | 'DEBIT';
  amount: number;
  balanceAfter: number;
  source: 'REFERRAL' | 'CASHBACK' | 'REFUND' | 'SUBSCRIPTION' | 'SESSION' | 'PURCHASE' | 'PAYOUT';
  description: string;
  referenceId?: string;
  createdAt: string;
}

// ----------------------------------------------------------------------------
// Subscription Types
// ----------------------------------------------------------------------------

export interface Subscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  periodStart: string;
  periodEnd: string;
  autoRenew: boolean;
  cancelAtPeriodEnd: boolean;
  cancelledAt?: string;
  features: SubscriptionFeature[];
  usage: SubscriptionUsage;
  paymentHistory: string[];
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionFeature {
  feature: string;
  included: boolean;
  limit?: number;
  used?: number;
}

export interface SubscriptionUsage {
  aiDoubtLimit: number;
  aiDoubtUsed: number;
  videoLessonsLimit: number;
  videoLessonsUsed: number;
  liveSessionsLimit: number;
  liveSessionsUsed: number;
  mockTestsLimit: number;
  mockTestsUsed: number;
  recordedReplaysLimit: number;
  recordedReplaysUsed: number;
}

export const SUBSCRIPTION_LIMITS: Record<SubscriptionPlan, SubscriptionUsage> = {
  [SubscriptionPlan.FREE]: {
    aiDoubtLimit: 5,
    aiDoubtUsed: 0,
    videoLessonsLimit: 5,
    videoLessonsUsed: 0,
    liveSessionsLimit: 0,
    liveSessionsUsed: 0,
    mockTestsLimit: 0,
    mockTestsUsed: 0,
    recordedReplaysLimit: 0,
    recordedReplaysUsed: 0,
  },
  [SubscriptionPlan.BASIC]: {
    aiDoubtLimit: -1,
    aiDoubtUsed: 0,
    videoLessonsLimit: -1,
    videoLessonsUsed: 0,
    liveSessionsLimit: 0,
    liveSessionsUsed: 0,
    mockTestsLimit: 0,
    mockTestsUsed: 0,
    recordedReplaysLimit: 2,
    recordedReplaysUsed: 0,
  },
  [SubscriptionPlan.STANDARD]: {
    aiDoubtLimit: -1,
    aiDoubtUsed: 0,
    videoLessonsLimit: -1,
    videoLessonsUsed: 0,
    liveSessionsLimit: 0,
    liveSessionsUsed: 0,
    mockTestsLimit: 5,
    mockTestsUsed: 0,
    recordedReplaysLimit: -1,
    recordedReplaysUsed: 0,
  },
  [SubscriptionPlan.PREMIUM]: {
    aiDoubtLimit: -1,
    aiDoubtUsed: 0,
    videoLessonsLimit: -1,
    videoLessonsUsed: 0,
    liveSessionsLimit: 2,
    liveSessionsUsed: 0,
    mockTestsLimit: -1,
    mockTestsUsed: 0,
    recordedReplaysLimit: -1,
    recordedReplaysUsed: 0,
  },
  [SubscriptionPlan.COMPETITIVE]: {
    aiDoubtLimit: -1,
    aiDoubtUsed: 0,
    videoLessonsLimit: -1,
    videoLessonsUsed: 0,
    liveSessionsLimit: -1,
    liveSessionsUsed: 0,
    mockTestsLimit: -1,
    mockTestsUsed: 0,
    recordedReplaysLimit: -1,
    recordedReplaysUsed: 0,
  },
};

// ----------------------------------------------------------------------------
// Content & Curriculum Types
// ----------------------------------------------------------------------------

export interface Course {
  id: string;
  tutorId: string;
  title: string;
  titleMarathi?: string;
  titleHindi?: string;
  description: string;
  language: Language;
  board?: Board;
  subject: string;
  grade?: number;
  examType?: ExamType;
  price: number;
  currency: string;
  thumbnailUrl?: string;
  previewVideoUrl?: string;
  totalDuration: number;
  totalLessons: number;
  totalStudents: number;
  rating: number;
  reviewCount: number;
  chapters: Chapter[];
  isPublished: boolean;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Chapter {
  id: string;
  courseId: string;
  title: string;
  order: number;
  lessons: Lesson[];
  quizId?: string;
}

export interface Lesson {
  id: string;
  chapterId: string;
  title: string;
  description?: string;
  duration: number;
  videoUrl?: string;
  videoDuration: number;
  resources?: LessonResource[];
  order: number;
  isFree: boolean;
  isCompleted?: boolean;
  progress?: number;
}

export interface LessonResource {
  id: string;
  type: 'PDF' | 'VIDEO' | 'AUDIO' | 'LINK';
  title: string;
  url: string;
  size?: number;
}

export interface VideoContent {
  id: string;
  subject: string;
  board: Board;
  grade: number;
  chapter: string;
  title: string;
  titleMarathi?: string;
  titleHindi?: string;
  description?: string;
  videoUrl: string;
  duration: number;
  thumbnailUrl: string;
  transcriptUrl?: string;
  language: Language;
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  tags: string[];
  views: number;
  likes: number;
  createdAt: string;
}

export interface PracticeQuestion {
  id: string;
  subject: string;
  board: Board;
  grade: number;
  chapter: string;
  type: 'MCQ' | 'SHORT_ANSWER' | 'LONG_ANSWER' | 'NUMERICAL';
  difficulty: 'EASY' | 'MEDIUM' | 'HARD';
  question: string;
  questionMarathi?: string;
  questionHindi?: string;
  options?: QuestionOption[];
  correctAnswer: string | string[];
  explanation?: string;
  explanationMarathi?: string;
  explanationHindi?: string;
  marks: number;
  language: Language;
  hint?: string;
  solution?: string;
  tags: string[];
  explanationVideoUrl?: string;
  createdAt: string;
}

export interface QuestionOption {
  id: string;
  text: string;
  textMarathi?: string;
  textHindi?: string;
  isCorrect: boolean;
}

export interface MockTest {
  id: string;
  title: string;
  examType?: ExamType;
  board?: Board;
  subject?: string;
  grade?: number;
  totalQuestions: number;
  totalMarks: number;
  duration: number;
  language: Language;
  isPaid: boolean;
  price?: number;
  questions: MockTestQuestion[];
  instructions?: string;
  isPublished: boolean;
  attemptCount: number;
  averageScore?: number;
  createdAt: string;
}

export interface MockTestQuestion {
  questionId: string;
  order: number;
  marks: number;
  negativeMarks?: number;
}

export interface MockTestAttempt {
  id: string;
  testId: string;
  studentId: string;
  answers: TestAnswer[];
  score: number;
  totalMarks: number;
  percentage: number;
  timeTaken: number;
  startedAt: string;
  submittedAt: string;
  isPassed?: boolean;
  rank?: number;
  percentile?: number;
  strengths: string[];
  weaknesses: string[];
  timePerQuestion: Record<string, number>;
  difficultyAnalysis: DifficultyAnalysis;
}

export interface TestAnswer {
  questionId: string;
  answer: string | string[];
  isCorrect: boolean;
  marksObtained: number;
  timeSpent: number;
}

export interface DifficultyAnalysis {
  easy: { correct: number; total: number };
  medium: { correct: number; total: number };
  hard: { correct: number; total: number };
}

// ----------------------------------------------------------------------------
// AI Tutor (VidyaBot) Types
// ----------------------------------------------------------------------------

export interface VidyaBotConversation {
  id: string;
  studentId: string;
  subject?: string;
  board?: Board;
  grade?: number;
  language: Language;
  messages: VidyaBotMessage[];
  context?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface VidyaBotMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  attachments?: Attachment[];
  attachmentsFeedback?: string;
  suggestedQuestions?: string[];
  topic?: string;
  confidence?: number;
  createdAt: string;
}

export interface Attachment {
  type: 'image' | 'document';
  url: string;
  name: string;
  size?: number;
}

export interface VidyaBotSuggestion {
  id: string;
  conversationId: string;
  text: string;
  textMarathi?: string;
  textHindi?: string;
  topic?: string;
  clickCount: number;
  successRate?: number;
}

export interface AIDoubtSubmission {
  id: string;
  studentId: string;
  type: 'TEXT' | 'IMAGE' | 'VOICE';
  content: string;
  imageUrl?: string;
  subject?: string;
  chapter?: string;
  board?: Board;
  grade?: number;
  response?: string;
  responseTimeMs?: number;
  confidence?: number;
  wasHelpful?: boolean;
  createdAt: string;
}

// ----------------------------------------------------------------------------
// Gamification Types
// ----------------------------------------------------------------------------

export interface GamificationProfile {
  userId: string;
  xpPoints: number;
  level: number;
  levelName: string;
  streak: StreakInfo;
  badges: EarnedBadge[];
  achievements: Achievement[];
  rank?: {
    class?: number;
    city?: number;
    state?: number;
    national?: number;
  };
  rewards: RewardItem[];
  statistics: GamificationStats;
  updatedAt: string;
}

export interface StreakInfo {
  current: number;
  longest: number;
  lastActiveDate: string;
  milestones: StreakMilestone[];
}

export interface StreakMilestone {
  days: number;
  reward: string;
  claimed: boolean;
}

export interface EarnedBadge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt: string;
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  category: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  rarity: 'COMMON' | 'RARE' | 'EPIC' | 'LEGENDARY';
  category: string;
  criteria: BadgeCriteria;
  xpReward: number;
}

export interface BadgeCriteria {
  type: string;
  value: number;
  subject?: string;
  streak?: number;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  progress: number;
  target: number;
  reward: string;
}

export interface GamificationStats {
  totalXP: number;
  lessonsCompleted: number;
  questionsAnswered: number;
  correctAnswers: number;
  quizzesTaken: number;
  quizzesWon: number;
  sessionsAttended: number;
  tournamentsJoined: number;
  tournamentsWon: number;
  helpProvided: number;
  peersHelped: number;
}

export interface RewardItem {
  id: string;
  type: 'DISCOUNT' | 'SESSION_CREDIT' | 'MERCHANDISE' | 'BADGE';
  value: string;
  description: string;
  expiresAt?: string;
  isRedeemed: boolean;
  redeemedAt?: string;
}

export interface QuizTournament {
  id: string;
  title: string;
  subject: string;
  startTime: string;
  endTime: string;
  maxParticipants: number;
  currentParticipants: number;
  prize: {
    xp: number;
    badges: string[];
    rewards?: string;
  };
  rules: string[];
  questions: number;
  duration: number;
  status: 'UPCOMING' | 'LIVE' | 'COMPLETED';
  leaderboard: TournamentLeaderboardEntry[];
}

export interface TournamentLeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  avatar?: string;
  score: number;
  correctAnswers: number;
  timeRemaining: number;
}

// ----------------------------------------------------------------------------
// Review & Rating Types
// ----------------------------------------------------------------------------

export interface Review {
  id: string;
  tutorId: string;
  studentId: string;
  sessionId?: string;
  courseId?: string;
  rating: number;
  comment?: string;
  strengths: string[];
  improvements: string[];
  isPublic: boolean;
  isVerified: boolean;
  reportCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface TutorReview extends Review {
  response?: {
    text: string;
    createdAt: string;
  };
}

// ----------------------------------------------------------------------------
// Notification Types
// ----------------------------------------------------------------------------

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  titleMarathi?: string;
  titleHindi?: string;
  message: string;
  messageMarathi?: string;
  messageHindi?: string;
  data?: Record<string, unknown>;
  isRead: boolean;
  isPushed: boolean;
  isEmailed: boolean;
  isWhatsapped: boolean;
  createdAt: string;
}

export type NotificationType =
  | 'SESSION_REMINDER'
  | 'SESSION_CANCELLED'
  | 'SESSION_RESCHEDULED'
  | 'PAYMENT_RECEIVED'
  | 'PAYMENT_FAILED'
  | 'REFUND_PROCESSED'
  | 'TUTOR_APPROVED'
  | 'TUTOR_REJECTED'
  | 'BADGE_EARNED'
  | 'LEVEL_UP'
  | 'STREAK_MILESTONE'
  | 'REVIEW_RECEIVED'
  | 'MESSAGE_RECEIVED'
  | 'SUBSCRIPTION_EXPIRING'
  | 'SUBSCRIPTION_EXPIRED'
  | 'PARENT_WEEKLY_REPORT'
  | 'AI_DAILY_LIMIT_REACHED'
  | 'NEW_MESSAGE'
  | 'TOURNAMENT_STARTING'
  | 'SYSTEM_ANNOUNCEMENT';

// ----------------------------------------------------------------------------
// Analytics Types
// ----------------------------------------------------------------------------

export interface StudentAnalytics {
  studentId: string;
  period: {
    start: string;
    end: string;
  };
  learningHours: number;
  sessionsAttended: number;
  sessionsMissed: number;
  averageSessionRating: number;
  lessonsWatched: number;
  questionsAnswered: number;
  correctAnswerRate: number;
  xpEarned: number;
  testsTaken: number;
  averageTestScore: number;
  strongestTopics: string[];
  weakestTopics: string[];
  dailyActivity: DailyActivity[];
  weeklyProgress: WeeklyProgress[];
}

export interface DailyActivity {
  date: string;
  learningMinutes: number;
  xpEarned: number;
  sessionsAttended: number;
  questionsAnswered: number;
  lessonsWatched: number;
}

export interface WeeklyProgress {
  week: string;
  topicsCovered: string[];
  skillsImproved: string[];
  skillsDeclined: string[];
  overallProgress: number;
}

export interface TutorAnalytics {
  tutorId: string;
  period: {
    start: string;
    end: string;
  };
  totalSessions: number;
  completedSessions: number;
  cancelledSessions: number;
  totalEarnings: number;
  averageRating: number;
  totalStudents: number;
  newStudents: number;
  returningStudents: number;
  averageSessionDuration: number;
  responseRate: number;
  responseTimeMinutes: number;
  popularSubjects: SubjectPerformance[];
  peakHours: string[];
}

export interface SubjectPerformance {
  subject: string;
  sessions: number;
  revenue: number;
  averageRating: number;
  studentCount: number;
}

export interface SchoolAnalytics {
  schoolId: string;
  period: {
    start: string;
    end: string;
  };
  totalStudents: number;
  activeStudents: number;
  totalTutors: number;
  totalSessions: number;
  averageUtilization: number;
  averageProgress: number;
  batchPerformance: BatchPerformance[];
  topPerformers: StudentPerformance[];
  strugglingStudents: StudentPerformance[];
  syllabusCoverage: {
    subject: string;
    covered: number;
    total: number;
    percentage: number;
  }[];
}

export interface BatchPerformance {
  batchId: string;
  batchName: string;
  studentCount: number;
  averageProgress: number;
  attendanceRate: number;
  averageScore: number;
}

export interface StudentPerformance {
  studentId: string;
  studentName: string;
  avatar?: string;
  grade: number;
  progress: number;
  attendanceRate: number;
  averageScore: number;
}

// ----------------------------------------------------------------------------
// API Response Types
// ----------------------------------------------------------------------------

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: ApiMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, unknown>;
}

export interface ApiMeta {
  page?: number;
  limit?: number;
  total?: number;
  totalPages?: number;
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  meta: ApiMeta;
}

// ----------------------------------------------------------------------------
// Utility Types
// ----------------------------------------------------------------------------

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export interface ISO8601DateString {
  toString(): string;
  valueOf(): string;
}

// Custom type guards
export const isStudent = (user: User): user is StudentProfile =>
  user.role === UserRole.STUDENT;

export const isTutor = (user: User): user is TutorProfile =>
  user.role === UserRole.TUTOR;

export const isParent = (user: User): user is ParentProfile =>
  user.role === UserRole.PARENT;

export const isSchool = (user: User): user is SchoolProfile =>
  user.role === UserRole.SCHOOL;

export const isAdmin = (user: User): user is AdminProfile =>
  user.role === UserRole.ADMIN;

export const isValidSubscriptionPlan = (plan: string): plan is SubscriptionPlan =>
  Object.values(SubscriptionPlan).includes(plan as SubscriptionPlan);

export const isValidPaymentMethod = (method: string): method is PaymentMethod =>
  Object.values(PaymentMethod).includes(method as PaymentMethod);

export const isValidLanguage = (lang: string): lang is Language =>
  Object.values(Language).includes(lang as Language);

export const isValidBoard = (board: string): board is Board =>
  Object.values(Board).includes(board as Board);
