# EduVidya Pro - UI Screens Index

All screens are located in `apps/web/screens/`

## Design System
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS with Material 3-inspired custom palette
- **Fonts:** Public Sans (headlines), Work Sans (body), Inter (labels), Noto Sans Devanagari (Marathi/Hindi)

### Color Palette
| Token | Hex | Usage |
|-------|-----|-------|
| primary | #002452 | Navy - Trust, Authority |
| primary-container | #1B3A6B | Hero backgrounds |
| secondary | #904D00 | Saffron - CTAs, Progress |
| tertiary | #3c1e00 | Accents |
| surface | #F8F9FA | Base background |
| surface-container-low | #F3F4F5 | Section backgrounds |
| surface-container-lowest | #FFFFFF | Card backgrounds |
| on-surface | #191c1d | Primary text |
| on-surface-variant | #44474f | Secondary text |

---

## Screen Categories

### 1. Authentication & Registration (8 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Registration - Account Creation | `registration_account_creation/` | ❌ | Email, phone, password signup |
| Registration - Academic Profile | `registration_academic_profile/` | ❌ | Board, grade, subjects selection |
| Registration - Goal Selection | `registration_goal_selection/` | ❌ | Career goals, exam prep |
| Registration Step 1 (Mobile) | `registration_step_1_mobile/` | ✅ | Mobile signup |
| Registration Step 2 (Mobile) | `registration_step_2_mobile/` | ✅ | Mobile profile |
| Registration Step 3 (Mobile) | `registration_step_3_mobile/` | ✅ | Mobile goals |
| First Day Onboarding | `first_day_onboarding/` | ❌ | Welcome flow |
| First Day Onboarding (Mobile) | `first_day_onboarding_mobile/` | ✅ | Mobile welcome |

### 2. Student Dashboard & Home (10 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Student Home | `student_home/` | ❌ | Main dashboard |
| Student Performance Detail | `student_performance_detail/` | ❌ | Grades, analytics |
| Student Progress Tracking | `student_progress_tracking_mobile/` | ✅ | Progress charts |
| Subject Mastery | `subject_mastery_mobile/` | ✅ | Subject-wise progress |
| Goal Tracking Dashboard | `goal_tracking_dashboard/` | ❌ | Set & track goals |
| Goal Tracking (Mobile) | `goal_tracking_mobile/` | ✅ | Mobile goals |
| Upcoming Sessions | `upcoming_sessions_schedule/` | ❌ | Session calendar |
| Upcoming Sessions (Mobile) | `upcoming_sessions_mobile/` | ✅ | Mobile sessions |
| Course Completed | `course_completed_mobile/` | ✅ | Completion celebration |
| Student Community Forum | `student_community_forum/` | ❌ | Peer discussions |

### 3. Tutor Features (5 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Tutor Marketplace | `tutor_marketplace/` | ❌ | Browse & filter tutors |
| Tutor Profile | `tutor_profile/` | ❌ | Tutor detail page |
| Tutor Dashboard | `tutor_dashboard_mobile/` | ✅ | Mobile tutor home |
| Tutor Portal Dashboard | `teacher_portal_dashboard/` | ❌ | Tutor web dashboard |
| Tutor Portal Dashboard (Mobile) | `teacher_portal_dashboard_mobile/` | ✅ | Mobile tutor portal |
| Tutor Onboarding Verification | `tutor_onboarding_verification/` | ❌ | KYC, demo scheduling |

### 4. Course & Content (12 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Course Marketplace | `course_marketplace/` | ❌ | Browse all courses |
| Course Detail Page 1 | `course_detail_page_1/` | ❌ | Overview, curriculum |
| Course Detail Page 2 | `course_detail_page_2/` | ❌ | Reviews, enrollment |
| Course Detail (Mobile) 1 | `course_detail_mobile_1/` | ✅ | Mobile course info |
| Course Detail (Mobile) 2 | `course_detail_mobile_2/` | ✅ | Mobile enrollment |
| Learning Materials Library 1 | `learning_materials_library_1/` | ❌ | Video library |
| Learning Materials Library 2 | `learning_materials_library_2/` | ❌ | Study materials |
| Learning Materials (Mobile) 1 | `learning_materials_mobile_1/` | ✅ | Mobile library |
| Learning Materials (Mobile) 2 | `learning_materials_mobile_2/` | ✅ | Mobile materials |
| Course Materials | `course_materials_mobile/` | ✅ | Mobile course content |
| Material Detail | `material_detail_mobile/` | ✅ | Single material view |
| Enrollment Success | `enrollment_success/` | ❌ | After course signup |

### 5. Live Learning (2 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Live Learning Session | `live_learning_session/` | ❌ | Video + whiteboard |
| VidyaBot AI Tutor | `vidyabot_ai_tutor/` | ❌ | AI chat interface |

### 6. AI & Doubt Solving (2 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| VidyaBot AI Doubt Solver | `vidyabot_ai_doubt_solver/` | ❌ | Photo-to-solution |
| Topic Review | `topic_review_mobile/` | ✅ | Topic explanations |
| Topic Review: Quantum Mechanics | `topic_review_quantum_mechanics/` | ❌ | Sample topic page |

### 7. Tests & Practice (4 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| JEE/NEET Test Series | `jee_neet_test_series/` | ❌ | Exam prep tests |
| Practice Quiz: Trigonometry | `practice_quiz_trigonometry_mastery/` | ❌ | Topic quizzes |
| Practice Quiz (Mobile) | `practice_quiz_mobile/` | ✅ | Mobile quiz |
| Test Analysis Dashboard | `test_analysis_dashboard/` | ❌ | Performance analytics |
| Test Analysis (Mobile) | `test_analysis_mobile/` | ✅ | Mobile analytics |

### 8. Payments & Checkout (8 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Checkout Order Summary | `checkout_order_summary/` | ❌ | Order review |
| Checkout Payment Method | `checkout_payment_method/` | ❌ | UPI/Card selection |
| Select Payment Method (Desktop) | `select_payment_method_desktop/` | ❌ | Desktop payment |
| Select Payment Method (Mobile) | `select_payment_method_mobile/` | ✅ | Mobile payment |
| Payment Success (Desktop) | `payment_success_desktop/` | ❌ | Success page |
| Payment Success (Mobile) | `payment_success_mobile/` | ✅ | Mobile success |
| Payment Failed (Desktop) | `payment_failed_desktop/` | ❌ | Error page |
| Payment Failed (Mobile) | `payment_failed_mobile/` | ✅ | Mobile error |

### 9. Gamification & Rewards (8 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Rewards & Gamification Store | `rewards_gamification_store/` | ❌ | Redeem rewards |
| My Rewards Inventory | `my_rewards_inventory_mobile/` | ✅ | User rewards |
| Redemption Success | `redemption_success_confirmation/` | ❌ | Order placed |
| Redemption Success (Mobile) | `redemption_success_mobile/` | ✅ | Mobile redemption |
| Level Up Celebration | `level_up_celebration/` | ❌ | XP milestone |
| Level Up Celebration (Mobile) | `level_up_celebration_mobile/` | ✅ | Mobile celebration |
| Global Leaderboard | `global_leaderboard_mobile/` | ✅ | Rankings |
| Share Achievement | `share_achievement_mobile/` | ✅ | Social sharing |

### 10. Referral & Invites (4 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Referral Milestone Celebration | `referral_milestone_celebration_desktop/` | ❌ | Referral rewards |
| Referral Milestone Celebration (Mobile) | `referral_milestone_celebration_mobile/` | ✅ | Mobile referral |
| Invite Success | `invite_success_mobile/` | ✅ | After invite |
| Refer & Earn Dashboard | `refer_earn_dashboard_mobile/` | ✅ | Earn credits |

### 11. Parent Dashboard (2 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Parent Dashboard | `parent_dashboard/` | ❌ | Monitor child progress |
| Parent Dashboard (Mobile) | `parent_dashboard_mobile/` | ✅ | Mobile parent view |

### 12. School Portal (3 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| School Portal Dashboard | `school_portal_dashboard/` | ❌ | School admin panel |
| Class Management Dashboard | `class_management_dashboard/` | ❌ | Batch management |
| Class Performance Report | `class_performance_report/` | ❌ | Class analytics |
| Class Attendance Report | `class_attendance_report_mobile/` | ✅ | Mobile attendance |
| Class Performance Dashboard | `class_performance_dashboard_mobile/` | ✅ | Mobile class stats |

### 13. Teacher Management (2 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Teacher Management Dashboard | `teacher_management_dashboard/` | ❌ | Assign tutors |
| Teacher Management (Mobile) | `teacher_management_mobile/` | ✅ | Mobile management |

### 14. Teacher Performance (2 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Teacher Performance Dashboard | `teacher_performance_dashboard/` | ❌ | Tutor analytics |
| Teacher Performance Report | `teacher_performance_report_mobile/` | ✅ | Mobile report |

### 15. Admin & Moderation (1 screen)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Admin Content Moderation | `admin_content_moderation/` | ❌ | Review content |

### 16. Financial & Revenue (4 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Financial Management Dashboard | `financial_management_dashboard/` | ❌ | Revenue overview |
| Revenue Report | `revenue_report_view/` | ❌ | Detailed reports |
| Revenue Report (Mobile) | `revenue_report_mobile/` | ✅ | Mobile revenue |
| Fee Breakdown (Desktop) | `fee_breakdown_desktop/` | ❌ | Tuition breakdown |
| Fee Breakdown (Mobile) | `fee_breakdown_mobile/` | ✅ | Mobile fees |

### 17. Scholarships (7 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Scholarship Program Info | `scholarship_program_info/` | ❌ | Scholarship details |
| Scholarship Program Info (Mobile) | `scholarship_program_info_mobile/` | ✅ | Mobile info |
| Scholarship Application Step 1 | `scholarship_application_step_1/` | ❌ | Application form |
| Scholarship Application Step 2 | `scholarship_application_step_2/` | ❌ | Document upload |
| Scholarship Application Review | `scholarship_application_review/` | ❌ | Admin review |
| Scholarship Application Status | `scholarship_application_status/` | ❌ | Track application |
| Scholarship Status (Mobile) | `scholarship_status_mobile/` | ✅ | Mobile status |
| Scholarship Step 1 (Mobile) | `scholarship_step_1_mobile/` | ✅ | Mobile step 1 |
| Scholarship Step 2 (Mobile) | `scholarship_step_2_mobile/` | ✅ | Mobile step 2 |
| Scholarship Review (Mobile) | `scholarship_review_mobile/` | ✅ | Mobile review |

### 18. Community & Social (3 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Friends Feed & Community Forum | `friends_feed_community_forum/` | ❌ | Social feed |
| Friends Feed (Mobile) | `friends_feed_mobile/` | ✅ | Mobile feed |

### 19. Profile & Settings (2 screens)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Profile Settings | `profile_settings/` | ❌ | Account settings |
| Profile Settings (Mobile) | `profile_settings_mobile/` | ✅ | Mobile settings |

### 20. Documents & PDFs (1 screen)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Official Fee Receipt PDF | `official_fee_receipt_pdf/` | ❌ | Downloadable receipt |

### 21. Enterprise (1 screen)
| Screen | File | Mobile | Description |
|--------|------|--------|-------------|
| Vidya Enterprise | `vidya_enterprise/` | ❌ | B2B white-label platform |

---

## Screen Count Summary

| Category | Desktop | Mobile | Total |
|----------|---------|--------|-------|
| Authentication | 3 | 5 | 8 |
| Student Dashboard | 5 | 5 | 10 |
| Tutor Features | 4 | 2 | 6 |
| Course & Content | 6 | 6 | 12 |
| Live Learning | 2 | 0 | 2 |
| AI & Doubt Solving | 3 | 1 | 4 |
| Tests & Practice | 3 | 2 | 5 |
| Payments | 5 | 3 | 8 |
| Gamification | 3 | 5 | 8 |
| Referral | 1 | 3 | 4 |
| Parent Dashboard | 1 | 1 | 2 |
| School Portal | 3 | 2 | 5 |
| Teacher Management | 2 | 2 | 4 |
| Admin | 1 | 0 | 1 |
| Financial | 3 | 2 | 5 |
| Scholarships | 4 | 6 | 10 |
| Community | 1 | 1 | 2 |
| Profile | 1 | 1 | 2 |
| Documents | 1 | 0 | 1 |
| Enterprise | 1 | 0 | 1 |
| **Total** | **54** | **47** | **99** |

---

## Implementation Notes

1. Each screen folder contains:
   - `screen.png` - Visual design mockup
   - `code.html` - Tailwind CSS implementation

2. To convert HTML to React/Next.js:
   - Extract Tailwind config from `<script id="tailwind-config">`
   - Copy color tokens to `tailwind.config.ts`
   - Convert HTML structure to React components
   - Replace static data with API calls
   - Add routing with Next.js

3. Key components to extract:
   - `TopAppBar` - Navigation header
   - `BottomNav` - Mobile navigation
   - `GlassNav` - Frosted glass navigation
   - Cards, buttons, input fields

4. Mobile-first approach recommended for new implementations.
