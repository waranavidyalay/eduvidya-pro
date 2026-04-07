// ============================================================================
// EduVidya Pro - Database Seed
// Version: 1.0
// Description: Seed script with sample data for development
// ============================================================================

import { PrismaClient, Role, Language, Board, SessionType, SessionStatus, PaymentMethod, PaymentStatus, SubscriptionPlan, NotificationType, NotificationChannel, LicenseType, ExamType } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clear existing data
  console.log('🧹 Clearing existing data...');
  await prisma.auditLog.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.otpVerification.deleteMany();
  await prisma.tutorDailyStats.deleteMany();
  await prisma.dailyActivity.deleteMany();
  await prisma.earnedBadge.deleteMany();
  await prisma.badge.deleteMany();
  await prisma.xPTransaction.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.testAttempt.deleteMany();
  await prisma.mockTest.deleteMany();
  await prisma.testSeries.deleteMany();
  await prisma.lessonProgress.deleteMany();
  await prisma.enrollment.deleteMany();
  await prisma.courseLesson.deleteMany();
  await prisma.courseChapter.deleteMany();
  await prisma.course.deleteMany();
  await prisma.review.deleteMany();
  await prisma.sessionGroupEnrollment.deleteMany();
  await prisma.sessionBooking.deleteMany();
  await prisma.sessionFeedback.deleteMany();
  await prisma.session.deleteMany();
  await prisma.tutorPayout.deleteMany();
  await prisma.walletTransaction.deleteMany();
  await prisma.wallet.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.subscription.deleteMany();
  await prisma.aIDoubtSubmission.deleteMany();
  await prisma.vidyaBotMessage.deleteMany();
  await prisma.vidyaBotConversation.deleteMany();
  await prisma.practiceQuestion.deleteMany();
  await prisma.videoContent.deleteMany();
  await prisma.parentChildLink.deleteMany();
  await prisma.batch.deleteMany();
  await prisma.schoolProfile.deleteMany();
  await prisma.studentProfile.deleteMany();
  await prisma.parentProfile.deleteMany();
  await prisma.tutorAvailability.deleteMany();
  await prisma.tutorProfile.deleteMany();
  await prisma.user.deleteMany();

  // Hash password
  const passwordHash = await bcrypt.hash('password123', 12);

  // ============================================================================
  // CREATE ADMIN USER
  // ============================================================================
  console.log('👤 Creating Admin user...');
  const admin = await prisma.user.create({
    data: {
      name: 'Platform Admin',
      email: 'admin@eduvidyapro.com',
      phone: '+919876543210',
      passwordHash,
      role: Role.ADMIN,
      languagePref: Language.ENGLISH,
      isEmailVerified: true,
      isPhoneVerified: true,
      isVerified: true,
    },
  });
  console.log(`   ✅ Admin created: ${admin.email}`);

  // ============================================================================
  // CREATE TUTOR USERS
  // ============================================================================
  console.log('👩‍🏫 Creating Tutor users...');

  const tutor1 = await prisma.user.create({
    data: {
      name: 'Prof. Sunita Deshmukh',
      email: 'sunita.deshmukh@eduvidyapro.com',
      phone: '+919876543211',
      passwordHash,
      role: Role.TUTOR,
      languagePref: Language.MARATHI,
      state: 'Maharashtra',
      city: 'Kolhapur',
      isEmailVerified: true,
      isPhoneVerified: true,
    },
  });

  const tutorProfile1 = await prisma.tutorProfile.create({
    data: {
      userId: tutor1.id,
      bio: 'Experienced mathematics teacher with 12 years of teaching experience. Specializing in JEE and NEET preparation. Passionate about making complex concepts simple and engaging.',
      headline: 'Math Expert | JEE/NEET Specialist | 12+ Years Experience',
      yearsOfExperience: 12,
      subjects: ['Mathematics', 'Physics'],
      boards: [Board.CBSE, Board.SSC, Board.HSC],
      languages: [Language.MARATHI, Language.HINDI, Language.ENGLISH],
      hourlyRate: 50000, // ₹500
      groupRate: 20000, // ₹200 per seat
      rating: 4.8,
      totalRatings: 156,
      totalSessions: 1240,
      totalEarnings: 62000000, // ₹6.2L
      isVerified: true,
      isBackgroundChecked: true,
      verificationStatus: 'APPROVED',
      maxStudentsPerSlot: 5,
    },
  });

  // Add availability
  await prisma.tutorAvailability.createMany({
    data: [
      { tutorId: tutorProfile1.id, dayOfWeek: 1, startTime: '09:00', endTime: '17:00' },
      { tutorId: tutorProfile1.id, dayOfWeek: 2, startTime: '09:00', endTime: '17:00' },
      { tutorId: tutorProfile1.id, dayOfWeek: 3, startTime: '09:00', endTime: '17:00' },
      { tutorId: tutorProfile1.id, dayOfWeek: 4, startTime: '09:00', endTime: '17:00' },
      { tutorId: tutorProfile1.id, dayOfWeek: 5, startTime: '09:00', endTime: '17:00' },
      { tutorId: tutorProfile1.id, dayOfWeek: 6, startTime: '10:00', endTime: '14:00' },
    ],
  });

  console.log(`   ✅ Tutor 1 created: ${tutor1.email}`);

  const tutor2 = await prisma.user.create({
    data: {
      name: 'Rajesh Kulkarni',
      email: 'rajesh.kulkarni@eduvidyapro.com',
      phone: '+919876543212',
      passwordHash,
      role: Role.TUTOR,
      languagePref: Language.HINDI,
      state: 'Maharashtra',
      city: 'Pune',
      isEmailVerified: true,
      isPhoneVerified: true,
    },
  });

  const tutorProfile2 = await prisma.tutorProfile.create({
    data: {
      userId: tutor2.id,
      bio: 'Chemistry professor specializing in organic chemistry. Former faculty at MIT. Expert in JEE and NEET preparation with unique teaching methodology.',
      headline: 'Chemistry Expert | IIT Alumnus | JEE/NEET Coach',
      yearsOfExperience: 15,
      subjects: ['Chemistry', 'Biology'],
      boards: [Board.CBSE, Board.ICSE, Board.HSC],
      languages: [Language.HINDI, Language.ENGLISH, Language.MARATHI],
      hourlyRate: 75000, // ₹750
      groupRate: 30000, // ₹300 per seat
      rating: 4.9,
      totalRatings: 203,
      totalSessions: 1850,
      totalEarnings: 138750000, // ₹13.87L
      isVerified: true,
      isBackgroundChecked: true,
      verificationStatus: 'APPROVED',
      maxStudentsPerSlot: 10,
    },
  });

  await prisma.tutorAvailability.createMany({
    data: [
      { tutorId: tutorProfile2.id, dayOfWeek: 1, startTime: '10:00', endTime: '18:00' },
      { tutorId: tutorProfile2.id, dayOfWeek: 2, startTime: '10:00', endTime: '18:00' },
      { tutorId: tutorProfile2.id, dayOfWeek: 3, startTime: '10:00', endTime: '18:00' },
      { tutorId: tutorProfile2.id, dayOfWeek: 4, startTime: '10:00', endTime: '18:00' },
      { tutorId: tutorProfile2.id, dayOfWeek: 5, startTime: '10:00', endTime: '18:00' },
      { tutorId: tutorProfile2.id, dayOfWeek: 6, startTime: '11:00', endTime: '15:00' },
      { tutorId: tutorProfile2.id, dayOfWeek: 0, startTime: '14:00', endTime: '18:00' },
    ],
  });

  console.log(`   ✅ Tutor 2 created: ${tutor2.email}`);

  // ============================================================================
  // CREATE STUDENT USERS
  // ============================================================================
  console.log('👨‍🎓 Creating Student users...');

  const student1 = await prisma.user.create({
    data: {
      name: 'Aditya Patil',
      email: 'aditya.patil@student.com',
      phone: '+919876543213',
      passwordHash,
      role: Role.STUDENT,
      languagePref: Language.MARATHI,
      board: Board.CBSE,
      grade: 10,
      state: 'Maharashtra',
      city: 'Kolhapur',
      isEmailVerified: true,
      isPhoneVerified: true,
    },
  });

  const studentProfile1 = await prisma.studentProfile.create({
    data: {
      userId: student1.id,
      schoolName: 'St. Xavier High School',
      stream: null,
      weakAreas: ['Algebra', 'Trigonometry'],
      strongAreas: ['Arithmetic', 'Geometry'],
      learningStyle: 'VISUAL',
      xpPoints: 2450,
      level: 5,
      streakDays: 12,
      aiQueriesToday: 3,
    },
  });

  // Create wallet for student
  await prisma.wallet.create({
    data: {
      userId: student1.id,
      balance: 50000, // ₹500 referral credits
      referralCredits: 50000,
    },
  });

  console.log(`   ✅ Student 1 created: ${student1.email}`);

  const student2 = await prisma.user.create({
    data: {
      name: 'Priya Jadhav',
      email: 'priya.jadhav@student.com',
      phone: '+919876543214',
      passwordHash,
      role: Role.STUDENT,
      languagePref: Language.MARATHI,
      board: Board.SSC,
      grade: 8,
      state: 'Maharashtra',
      city: 'Sangli',
      isEmailVerified: true,
      isPhoneVerified: true,
    },
  });

  const studentProfile2 = await prisma.studentProfile.create({
    data: {
      userId: student2.id,
      schoolName: 'Shree Warana Vidyalaya',
      weakAreas: ['English Grammar', 'Science'],
      strongAreas: ['Mathematics', 'History'],
      xpPoints: 1820,
      level: 4,
      streakDays: 7,
      aiQueriesToday: 5,
    },
  });

  await prisma.wallet.create({
    data: {
      userId: student2.id,
      balance: 0,
    },
  });

  console.log(`   ✅ Student 2 created: ${student2.email}`);

  // ============================================================================
  // CREATE PARENT USER
  // ============================================================================
  console.log('👨‍👩‍👧 Creating Parent user...');

  const parent1 = await prisma.user.create({
    data: {
      name: 'Vikram Patil',
      email: 'vikram.patil@parent.com',
      phone: '+919876543215',
      passwordHash,
      role: Role.PARENT,
      languagePref: Language.MARATHI,
      state: 'Maharashtra',
      city: 'Kolhapur',
      isEmailVerified: true,
      isPhoneVerified: true,
    },
  });

  await prisma.parentProfile.create({
    data: {
      userId: parent1.id,
      occupation: 'Business Owner',
      preferWhatsapp: true,
      preferEmail: true,
      spendingLimit: 500000, // ₹5000 monthly limit
    },
  });

  // Link parent to student1
  await prisma.parentChildLink.create({
    data: {
      parentId: parent1.id,
      childId: student1.id,
      isPrimary: true,
    },
  });

  console.log(`   ✅ Parent created: ${parent1.email}`);
  console.log(`   🔗 Linked ${parent1.name} as parent of ${student1.name}`);

  // ============================================================================
  // CREATE SCHOOL USER
  // ============================================================================
  console.log('🏫 Creating School user...');

  const schoolUser = await prisma.user.create({
    data: {
      name: 'Shree Warana Vidyalaya',
      email: 'contact@shreewaranavidyalaya.edu.in',
      phone: '+919876543216',
      passwordHash,
      role: Role.SCHOOL,
      languagePref: Language.MARATHI,
      state: 'Maharashtra',
      city: 'Warananagar',
      isEmailVerified: true,
      isPhoneVerified: true,
    },
  });

  const schoolProfile = await prisma.schoolProfile.create({
    data: {
      userId: schoolUser.id,
      institutionName: 'Shree Warana Vidyalaya',
      institutionType: 'PRIVATE',
      affiliation: 'Maharashtra State Board',
      address: 'Warananagar, Tal. Shahuwadi',
      city: 'Warananagar',
      state: 'Maharashtra',
      pincode: '416113',
      principalName: 'Dr. S.B. Patil',
      contactPerson: 'Mr. R.K. Sharma',
      licenseType: LicenseType.PREMIUM,
      maxStudents: 500,
      currentStudents: 0,
      customDomain: 'school.eduvidyapro.com',
    },
  });

  // Create batches
  await prisma.batch.createMany({
    data: [
      {
        schoolId: schoolProfile.id,
        name: 'SSC Class 10 - Science Batch',
        description: 'Focus on Science and Mathematics for SSC board exam',
        subject: 'Science & Math',
        grade: 10,
        assignedTutorId: tutorProfile1.id,
        studentIds: [student2.id],
        schedule: JSON.stringify([
          { dayOfWeek: 1, startTime: '15:00', endTime: '17:00' },
          { dayOfWeek: 3, startTime: '15:00', endTime: '17:00' },
          { dayOfWeek: 5, startTime: '15:00', endTime: '17:00' },
        ]),
      },
      {
        schoolId: schoolProfile.id,
        name: 'CBSE Class 10 - JEE Prep',
        description: 'JEE Foundation course for CBSE Class 10 students',
        subject: 'Physics & Chemistry',
        grade: 10,
        studentIds: [student1.id],
        schedule: JSON.stringify([
          { dayOfWeek: 2, startTime: '16:00', endTime: '18:00' },
          { dayOfWeek: 4, startTime: '16:00', endTime: '18:00' },
          { dayOfWeek: 6, startTime: '10:00', endTime: '14:00' },
        ]),
      },
    ],
  });

  console.log(`   ✅ School created: ${schoolProfile.institutionName}`);

  // ============================================================================
  // CREATE SAMPLE SESSION
  // ============================================================================
  console.log('📹 Creating sample sessions...');

  const session1 = await prisma.session.create({
    data: {
      tutorId: tutor1.id,
      studentId: student1.id,
      type: SessionType.ONE_ON_ONE,
      subject: 'Mathematics',
      board: Board.CBSE,
      grade: 10,
      language: Language.MARATHI,
      title: 'Quadratic Equations - Complete Mastery',
      description: 'Learn to solve quadratic equations using various methods including factorization, completing the square, and quadratic formula.',
      startTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      endTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000), // 1 hour session
      duration: 60,
      status: SessionStatus.SCHEDULED,
      amount: 50000,
      agoraChannel: `session_${Date.now()}`,
    },
  });

  const session2 = await prisma.session.create({
    data: {
      tutorId: tutor2.id,
      type: SessionType.GROUP,
      subject: 'Chemistry',
      board: Board.CBSE,
      grade: 10,
      language: Language.HINDI,
      title: 'Organic Chemistry Basics - Group Class',
      description: 'Introduction to organic chemistry covering hydrocarbons, functional groups, and basic reactions.',
      startTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
      endTime: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 90 * 60 * 1000),
      duration: 90,
      status: SessionStatus.SCHEDULED,
      amount: 30000,
      maxStudents: 10,
      currentStudents: 2,
      agoraChannel: `session_group_${Date.now()}`,
    },
  });

  // Create booking for session1
  await prisma.sessionBooking.create({
    data: {
      sessionId: session1.id,
      studentId: student1.id,
      status: SessionStatus.SCHEDULED,
      isTrial: false,
    },
  });

  // Create past session with feedback
  const pastSession = await prisma.session.create({
    data: {
      tutorId: tutor1.id,
      studentId: student1.id,
      type: SessionType.ONE_ON_ONE,
      subject: 'Mathematics',
      board: Board.CBSE,
      grade: 10,
      language: Language.MARATHI,
      title: 'Triangle Properties - Previous Session',
      startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      endTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000),
      duration: 60,
      status: SessionStatus.COMPLETED,
      amount: 50000,
      recordingUrl: 'https://storage.eduvidyapro.com/recordings/session123.mp4',
    },
  });

  // Create feedback
  await prisma.sessionFeedback.create({
    data: {
      sessionId: pastSession.id,
      fromUserId: student1.id,
      toUserId: tutor1.id,
      rating: 5,
      comment: 'Excellent teaching! Explained all concepts clearly with examples. Very patient and helpful.',
      strengths: ['Clear explanations', 'Patient', 'Good examples', 'Interactive'],
      improvements: ['Could cover more topics'],
      wouldRecommend: true,
    },
  });

  console.log(`   ✅ Sessions created: 1 upcoming, 1 group, 1 past with feedback`);

  // ============================================================================
  // CREATE SAMPLE PAYMENT
  // ============================================================================
  console.log('💳 Creating sample payments...');

  await prisma.payment.create({
    data: {
      userId: student1.id,
      amount: 50000,
      currency: 'INR',
      method: PaymentMethod.UPI,
      gateway: 'RAZORPAY',
      gatewayOrderId: 'order_1234567890',
      gatewayPaymentId: 'pay_1234567890',
      status: PaymentStatus.CAPTURED,
      gstAmount: 9000,
      description: 'Payment for Mathematics session',
      type: 'SESSION',
      tutorId: tutor1.id,
      tutorShare: 42500,
      platformFee: 7500,
    },
  });

  await prisma.payment.create({
    data: {
      userId: parent1.id,
      amount: 29900, // ₹299 Standard plan
      currency: 'INR',
      method: PaymentMethod.CREDIT_CARD,
      gateway: 'RAZORPAY',
      gatewayOrderId: 'order_0987654321',
      gatewayPaymentId: 'pay_0987654321',
      status: PaymentStatus.CAPTURED,
      gstAmount: 5382,
      description: 'Subscription - Standard Plan (Monthly)',
      type: 'SUBSCRIPTION',
      gstNumber: '27XXXXX1234X1Z5',
    },
  });

  console.log(`   ✅ Payments created: 1 session, 1 subscription`);

  // ============================================================================
  // CREATE SAMPLE SUBSCRIPTION
  // ============================================================================
  console.log('📋 Creating sample subscription...');

  await prisma.subscription.create({
    data: {
      userId: student1.id,
      plan: SubscriptionPlan.STANDARD,
      status: 'ACTIVE',
      currentPeriodStart: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      currentPeriodEnd: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000),
      autoRenew: true,
      features: {
        aiDoubtLimit: -1,
        liveSessionLimit: 0,
        mockTestLimit: 5,
        recordedReplayLimit: -1,
      },
    },
  });

  console.log(`   ✅ Subscription created: Standard plan for ${student1.email}`);

  // ============================================================================
  // CREATE SAMPLE COURSE
  // ============================================================================
  console.log('📚 Creating sample course...');

  const course1 = await prisma.course.create({
    data: {
      tutorId: tutor1.id,
      title: 'Complete Mathematics for SSC Class 10',
      titleMr: 'SSC वर्ग 10 साठी संपूर्ण गणित',
      description: 'Master SSC Class 10 Mathematics with this comprehensive course covering all chapters with video lessons, practice questions, and mock tests.',
      descriptionMr: 'या व्यापक कोर्समध्ये व्हिडिओ व्याख्याने, सराव प्रश्न आणि मॉक चाचण्यांसह SSC वर्ग 10 गणितात महारत मिळवा.',
      language: Language.MARATHI,
      board: Board.SSC,
      subject: 'Mathematics',
      grade: 10,
      price: 499900, // ₹4999
      isPaid: true,
      totalDuration: 36000, // 10 hours
      totalLessons: 45,
      totalEnrollments: 234,
      totalRatings: 189,
      averageRating: 4.6,
      isPublished: true,
      isFeatured: true,
      chapters: {
        create: [
          {
            title: 'Chapter 1: Real Numbers',
            titleMr: 'प्रकरण 1: वास्तविक संख्या',
            position: 1,
            totalDuration: 2400,
            isPreview: true,
            previewVideoUrl: 'https://storage.eduvidyapro.com/preview/ch1.mp4',
            lessons: {
              create: [
                { title: 'Introduction to Real Numbers', titleMr: 'वास्तविक संख्यांचा परिचय', videoDuration: 900, position: 1, isFree: true },
                { title: 'Euclid\'s Division Lemma', titleMr: 'यूक्लिडचा भागाकार लेम्मा', videoDuration: 1200, position: 2 },
                { title: 'Fundamental Theorem of Arithmetic', titleMr: 'अंकगणिताचे मूलभूत प्रमेय', videoDuration: 1500, position: 3 },
              ],
            },
          },
          {
            title: 'Chapter 2: Polynomials',
            titleMr: 'प्रकरण 2: बहुपदी',
            position: 2,
            totalDuration: 1800,
            lessons: {
              create: [
                { title: 'Introduction to Polynomials', titleMr: 'बहुपदीचा परिचय', videoDuration: 800, position: 1, isFree: true },
                { title: 'Zeros of a Polynomial', titleMr: 'बहुपदीचे शून्यक', videoDuration: 1000, position: 2 },
              ],
            },
          },
        ],
      },
    },
  });

  console.log(`   ✅ Course created: "${course1.title}"`);

  // ============================================================================
  // CREATE SAMPLE NOTIFICATIONS
  // ============================================================================
  console.log('🔔 Creating sample notifications...');

  await prisma.notification.createMany({
    data: [
      {
        userId: student1.id,
        type: NotificationType.SESSION_REMINDER,
        channel: NotificationChannel.WHATSAPP,
        title: 'Session Tomorrow!',
        titleMr: 'उद्या शिक्षण सत्र आहे!',
        body: 'Your Mathematics session with Prof. Sunita Deshmukh is scheduled for tomorrow at 10:00 AM.',
        bodyMr: 'प्रो. सुनिता देऊष्मुख यांचे गणिताचे शिक्षण सत्र उद्या सकाळी 10:00 वाजता निश्चित आहे.',
        isRead: false,
        isSent: true,
        sentAt: new Date(),
      },
      {
        userId: student1.id,
        type: NotificationType.LEVEL_UP,
        channel: NotificationChannel.IN_APP,
        title: 'Congratulations! Level Up!',
        titleMr: 'अभिनंदन! पातळी वाढली!',
        body: 'You\'ve reached Level 5! Keep up the great work!',
        bodyMr: 'तुम्ही पातळी 5 ला पोहोचला आहात! चांगले काम सुरू ठेवा!',
        isRead: true,
        isSent: true,
        sentAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        userId: parent1.id,
        type: NotificationType.PARENT_WEEKLY_REPORT,
        channel: NotificationChannel.WHATSAPP,
        title: 'Weekly Progress Report',
        titleMr: 'साप्ताहिक प्रगती अहवाल',
        body: 'Aditya attended 4 sessions this week. Overall progress: Good. Areas to improve: Trigonometry.',
        bodyMr: 'या आठवड्यात अदित्याने 4 सत्रांमध्ये भाग घेतला. एकूण प्रगती: चांगली. सुधारण्या करण्याच्या क्षेत्रात: त्रिकोणमिती.',
        isRead: false,
        isSent: true,
        sentAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      },
    ],
  });

  console.log(`   ✅ Notifications created: 3 sample notifications`);

  // ============================================================================
  // CREATE XP TRANSACTIONS
  // ============================================================================
  console.log('⭐ Creating XP transactions...');

  await prisma.xPTransaction.createMany({
    data: [
      { userId: student1.id, points: 100, action: 'LESSON_COMPLETED', description: 'Completed "Introduction to Real Numbers"', referenceType: 'LESSON', referenceId: 'lesson_1' },
      { userId: student1.id, points: 150, action: 'SESSION_ATTENDED', description: 'Attended 1-hour Mathematics session', referenceType: 'SESSION', referenceId: pastSession.id },
      { userId: student1.id, points: 50, action: 'DAILY_LOGIN', description: 'Logged in for 7 consecutive days', referenceType: 'STREAK' },
      { userId: student1.id, points: 200, action: 'TEST_PASSED', description: 'Scored 85% in Chapter 1 Test', referenceType: 'TEST', referenceId: 'test_1' },
    ],
  });

  console.log(`   ✅ XP transactions created: 4 transactions for ${student1.name}`);

  // ============================================================================
  // CREATE BADGES
  // ============================================================================
  console.log('🏆 Creating badges...');

  await prisma.badge.createMany({
    data: [
      { name: 'First Step', nameMr: 'पहिले पाऊल', description: 'Complete your first lesson', descriptionMr: 'तुमचे पहिले धडा पूर्ण करा', icon: '🎯', rarity: 'COMMON', category: 'ACADEMIC', criteriaType: 'LESSONS_COMPLETED', criteriaValue: 1, xpReward: 50 },
      { name: 'Dedicated Learner', nameMr: 'समर्पित शिक्षणार्थी', description: 'Complete 10 lessons', descriptionMr: '10 धडे पूर्ण करा', icon: '📚', rarity: 'RARE', category: 'ACADEMIC', criteriaType: 'LESSONS_COMPLETED', criteriaValue: 10, xpReward: 200 },
      { name: 'Math Whiz', nameMr: 'गणित विशेषज्ञ', description: 'Score 100% in a Math test', descriptionMr: 'गणित चाचणीत 100% गुण मिळवा', icon: '🧮', rarity: 'EPIC', category: 'ACADEMIC', criteriaType: 'PERFECT_TEST', criteriaValue: 100, xpReward: 500, criteriaSubject: 'Mathematics' },
      { name: 'Week Warrior', nameMr: 'आठवडा योद्धा', description: 'Maintain a 7-day streak', descriptionMr: '7 दिवसांची स्ट्रीक राखा', icon: '🔥', rarity: 'RARE', category: 'STREAK', criteriaType: 'STREAK_DAYS', criteriaValue: 7, xpReward: 150 },
      { name: 'Session Star', nameMr: 'सत्र तारा', description: 'Attend 10 live sessions', descriptionMr: '10 खाजगी सत्रांमध्ये भाग घ्या', icon: '⭐', rarity: 'EPIC', category: 'ACADEMIC', criteriaType: 'SESSIONS_COMPLETED', criteriaValue: 10, xpReward: 300 },
    ],
  });

  // Award badges to student
  await prisma.earnedBadge.createMany({
    data: [
      { userId: student1.id, badgeId: 'badge_first_step', referenceType: 'LESSON', referenceId: 'lesson_1' },
      { userId: student1.id, badgeId: 'badge_week_warrior' },
    ],
  });

  console.log(`   ✅ Badges created: 5 badge types, 2 earned by ${student1.name}`);

  // ============================================================================
  // CREATE PRACTICE QUESTIONS
  // ============================================================================
  console.log('❓ Creating practice questions...');

  await prisma.practiceQuestion.createMany({
    data: [
      {
        subject: 'Mathematics',
        board: Board.SSC,
        grade: 10,
        chapter: 'Real Numbers',
        type: 'MCQ',
        difficulty: 'EASY',
        question: 'What is the HCF of 12 and 18?',
        questionMr: '12 आणि 18 चा मसावि किती आहे?',
        options: JSON.stringify([
          { id: 'a', text: '2', textMr: '2', isCorrect: false },
          { id: 'b', text: '3', textMr: '3', isCorrect: false },
          { id: 'c', text: '6', textMr: '6', isCorrect: true },
          { id: 'd', text: '9', textMr: '9', isCorrect: false },
        ]),
        correctAnswer: 'c',
        correctAnswerMr: '6',
        explanation: 'The HCF (Highest Common Factor) of 12 and 18 is 6.',
        explanationMr: '12 आणि 18 चा मसावि (सर्वात मोठा सामान्य घटक) 6 आहे.',
        marks: 1,
        language: Language.MARATHI,
        tags: ['HCF', 'LCM', 'Real Numbers'],
        isPublished: true,
      },
      {
        subject: 'Mathematics',
        board: Board.SSC,
        grade: 10,
        chapter: 'Real Numbers',
        type: 'MCQ',
        difficulty: 'MEDIUM',
        question: 'If p and q are co-prime numbers, then their LCM is:',
        questionMr: 'जर p आणि q हे सह-मूळ संख्या असतील, तर त्यांचा लसावि आहे:',
        options: JSON.stringify([
          { id: 'a', text: 'p', textMr: 'p', isCorrect: false },
          { id: 'b', text: 'q', textMr: 'q', isCorrect: false },
          { id: 'c', text: 'p × q', textMr: 'p × q', isCorrect: true },
          { id: 'd', text: 'p / q', textMr: 'p / q', isCorrect: false },
        ]),
        correctAnswer: 'c',
        correctAnswerMr: 'p × q',
        explanation: 'For co-prime numbers, LCM = Product of the numbers.',
        explanationMr: 'सह-मूळ संख्यांसाठी, लसावि = संख्यांचे गुणाकार.',
        marks: 1,
        language: Language.MARATHI,
        tags: ['Co-prime', 'LCM'],
        isPublished: true,
      },
    ],
  });

  console.log(`   ✅ Practice questions created: 2 questions`);

  // ============================================================================
  // CREATE VIDEO CONTENT
  // ============================================================================
  console.log('🎬 Creating video content...');

  await prisma.videoContent.createMany({
    data: [
      {
        title: 'Introduction to Real Numbers - SSC Class 10',
        titleMr: 'वास्तविक संख्या - परिचय - SSC वर्ग 10',
        description: 'Learn the basics of real numbers including natural numbers, whole numbers, integers, and rational numbers.',
        subject: 'Mathematics',
        board: Board.SSC,
        grade: 10,
        chapter: 'Real Numbers',
        videoUrl: 'https://storage.eduvidyapro.com/videos/real-numbers-intro.mp4',
        thumbnailUrl: 'https://storage.eduvidyapro.com/thumbnails/real-numbers.jpg',
        duration: 900,
        language: Language.MARATHI,
        difficulty: 'EASY',
        views: 1250,
        likes: 89,
        completionRate: 0.72,
        tags: ['Real Numbers', 'Basics', 'SSC'],
        isPublished: true,
        isFeatured: true,
      },
      {
        title: 'Quadratic Equations - Complete Guide',
        titleMr: 'वर्गसमीकरणे - संपूर्ण मार्गदर्शक',
        description: 'Master quadratic equations with multiple solving methods.',
        subject: 'Mathematics',
        board: Board.CBSE,
        grade: 10,
        chapter: 'Quadratic Equations',
        videoUrl: 'https://storage.eduvidyapro.com/videos/quadratic-equations.mp4',
        thumbnailUrl: 'https://storage.eduvidyapro.com/thumbnails/quadratic.jpg',
        duration: 2400,
        language: Language.MARATHI,
        difficulty: 'MEDIUM',
        views: 890,
        likes: 67,
        tags: ['Quadratic', 'Equations', 'CBSE'],
        isPublished: true,
      },
    ],
  });

  console.log(`   ✅ Video content created: 2 videos`);

  // ============================================================================
  // CREATE TEST SERIES
  // ============================================================================
  console.log('📝 Creating test series...');

  const testSeries = await prisma.testSeries.create({
    data: {
      title: 'JEE Main 2026 - Complete Preparation',
      titleMr: 'JEE Main 2026 - संपूर्ण तयारी',
      description: 'Comprehensive test series for JEE Main 2026 aspirants covering Physics, Chemistry, and Mathematics.',
      examType: ExamType.JEE,
      subject: 'Physics, Chemistry, Mathematics',
      language: Language.HINDI,
      price: 99900, // ₹999
      totalTests: 50,
      totalEnrollments: 456,
      isPublished: true,
      isFeatured: true,
    },
  });

  await prisma.mockTest.create({
    data: {
      testSeriesId: testSeries.id,
      title: 'JEE Main Mock Test 1 - Physics',
      titleMr: 'JEE Main मॉक चाचणी 1 - भौतिकशास्त्र',
      questions: JSON.stringify([
        { id: 'q1', type: 'MCQ', question: 'A particle moves in a circle with uniform speed. Its motion is:', options: ['Uniform', 'Accelerated', 'Decelerated', 'None'], correctAnswer: 'Accelerated', marks: 4, explanation: 'Centripetal acceleration is always present.' },
        { id: 'q2', type: 'MCQ', question: 'The SI unit of Planck\'s constant is:', options: ['Js', 'Js^-1', 'J/s', 'J/s^2'], correctAnswer: 'Js', marks: 4, explanation: 'Planck\'s constant has unit of Joule-second.' },
      ]),
      timeLimit: 60,
      totalMarks: 120,
      negativeMarking: 1,
      difficulty: 'MEDIUM',
      attemptCount: 1234,
      averageScore: 68.5,
      isFree: true,
      isPublished: true,
    },
  });

  console.log(`   ✅ Test series created: "${testSeries.title}"`);

  // ============================================================================
  // CREATE REVIEWS
  // ============================================================================
  console.log('⭐ Creating reviews...');

  await prisma.review.createMany({
    data: [
      {
        tutorId: tutor1.id,
        studentId: student1.id,
        sessionId: pastSession.id,
        rating: 5,
        comment: 'Prof. Sunita is an excellent teacher. She explains concepts so clearly and makes math fun!',
        strengths: ['Clear explanations', 'Patient teaching', 'Good examples'],
        improvements: [],
        isPublic: true,
        isVerified: true,
      },
      {
        tutorId: tutor2.id,
        studentId: student1.id,
        rating: 4,
        comment: 'Very knowledgeable chemistry teacher. The organic chemistry sessions were very helpful.',
        strengths: ['Deep knowledge', 'Good preparation'],
        improvements: ['Could slow down the pace sometimes'],
        isPublic: true,
        isVerified: true,
      },
    ],
  });

  console.log(`   ✅ Reviews created: 2 reviews`);

  // ============================================================================
  // CREATE NOTIFICATION PREFERENCES FOR ALL USERS
  // ============================================================================
  console.log('⚙️ Creating notification records...');

  await prisma.notification.createMany({
    data: [
      {
        userId: tutor1.id,
        type: NotificationType.NEW_MESSAGE,
        channel: NotificationChannel.IN_APP,
        title: 'New booking request',
        body: 'You have a new booking request from Aditya Patil for Mathematics session.',
        isRead: false,
      },
      {
        userId: tutor2.id,
        type: NotificationType.REVIEW_RECEIVED,
        channel: NotificationChannel.IN_APP,
        title: 'New review received',
        body: 'You received a 5-star review from Aditya Patil!',
        isRead: true,
        isSent: true,
        sentAt: new Date(),
      },
    ],
  });

  console.log(`   ✅ Notifications created: 2 for tutors`);

  // ============================================================================
  // SUMMARY
  // ============================================================================
  console.log('\n========================================');
  console.log('✅ Database seed completed successfully!');
  console.log('========================================\n');
  console.log('📊 Summary:');
  console.log(`   👤 Users: 1 Admin, 2 Tutors, 2 Students, 1 Parent, 1 School`);
  console.log(`   📹 Sessions: 3 (1 upcoming, 1 group, 1 completed)`);
  console.log(`   💳 Payments: 2`);
  console.log(`   📚 Courses: 1`);
  console.log(`   📝 Questions: 2`);
  console.log(`   🎬 Videos: 2`);
  console.log(`   📋 Subscriptions: 1`);
  console.log(`   🔔 Notifications: 5`);
  console.log(`   ⭐ XP Transactions: 4`);
  console.log(`   🏆 Badges: 5 (2 earned)`);
  console.log(`   📝 Test Series: 1`);
  console.log(`   ⭐ Reviews: 2`);
  console.log('\n🔑 Login Credentials:');
  console.log(`   Admin:   admin@eduvidyapro.com / password123`);
  console.log(`   Tutor 1: sunita.deshmukh@eduvidyapro.com / password123`);
  console.log(`   Tutor 2: rajesh.kulkarni@eduvidyapro.com / password123`);
  console.log(`   Student: aditya.patil@student.com / password123`);
  console.log(`   Parent:  vikram.patil@parent.com / password123`);
  console.log('\n========================================\n');
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
