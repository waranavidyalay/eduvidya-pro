import Link from 'next/link';
import { ArrowRight, BookOpen, Users, Sparkles, Award, Clock, Shield, GraduationCap, Bot, Video, Target, TrendingUp } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-[#C4C6D0]/20 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-[#1B3A6B]" />
              <span className="text-xl font-bold text-[#1B3A6B]">EduVidya Pro</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-[#44474F] hover:text-[#1B3A6B] transition-colors">Features</a>
              <a href="#tutors" className="text-[#44474F] hover:text-[#1B3A6B] transition-colors">Tutors</a>
              <a href="#pricing" className="text-[#44474F] hover:text-[#1B3A6B] transition-colors">Pricing</a>
              <a href="#about" className="text-[#44474F] hover:text-[#1B3A6B] transition-colors">About</a>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/auth/login" className="text-[#1B3A6B] font-medium hover:underline px-4 py-2">
                Login
              </Link>
              <Link href="/auth/register" className="bg-[#904D00] hover:bg-[#6e3900] text-white font-medium px-5 py-2 rounded-lg transition-colors">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#E8F4FD] to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-[#1B3A6B]/10 text-[#1B3A6B] px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              India&apos;s #1 Multilingual Learning Platform
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-[#1B3A6B] mb-6 leading-tight">
              Quality Education in Your Language
            </h1>
            <p className="text-xl text-[#44474F] mb-10 max-w-2xl mx-auto">
              Live 1:1 tutoring, AI-powered doubt resolution, and gamified learning — 
              all in Marathi, Hindi, and English. Starting at just ₹150/session.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth/register" className="bg-[#904D00] hover:bg-[#6e3900] text-white font-semibold px-8 py-4 rounded-lg transition-colors flex items-center gap-2 text-lg">
                Start Learning Free
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/tutors" className="border-2 border-[#1B3A6B] text-[#1B3A6B] font-semibold px-8 py-4 rounded-lg transition-colors flex items-center gap-2 text-lg hover:bg-[#1B3A6B] hover:text-white">
                Find a Tutor
              </Link>
            </div>
            <p className="mt-6 text-sm text-[#44474F] flex items-center justify-center gap-2">
              <Shield className="w-4 h-4 text-[#10B981]" />
              15-minute free trial • Verified tutors • Secure payments
            </p>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { value: '50K+', label: 'Students' },
              { value: '5K+', label: 'Expert Tutors' },
              { value: '1M+', label: 'Sessions Completed' },
              { value: '4.9', label: 'Average Rating' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-[#1B3A6B]">{stat.value}</div>
                <div className="text-[#44474F]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1B3A6B] mb-4">
              Why Choose EduVidya Pro?
            </h2>
            <p className="text-xl text-[#44474F] max-w-2xl mx-auto">
              We combine the best of global EdTech with India-specific features
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Video,
                title: 'Live 1:1 Video Tutoring',
                description: 'HD video sessions with expert tutors. Interactive whiteboard, screen sharing, and real-time collaboration.',
                color: 'bg-blue-100',
              },
              {
                icon: Bot,
                title: 'VidyaBot AI Tutor',
                description: '24/7 AI-powered doubt resolution. Ask questions in Marathi, Hindi, or English. Get step-by-step explanations.',
                color: 'bg-orange-100',
              },
              {
                icon: BookOpen,
                title: 'Curriculum Aligned',
                description: 'Content for CBSE, SSC, HSC, JEE, NEET, MPSC, and more. Maharashtra board specialists available.',
                color: 'bg-green-100',
              },
              {
                icon: Target,
                title: 'Photo-to-Solution',
                description: 'Upload a photo of your homework or exam question. AI analyzes and provides step-by-step solutions.',
                color: 'bg-purple-100',
              },
              {
                icon: Award,
                title: 'Gamified Learning',
                description: 'Earn XP, unlock badges, climb leaderboards. Make learning fun with daily streaks and rewards.',
                color: 'bg-yellow-100',
              },
              {
                icon: TrendingUp,
                title: 'Progress Analytics',
                description: 'Track your learning journey with detailed analytics. Weekly WhatsApp reports for parents.',
                color: 'bg-pink-100',
              },
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-2xl border border-[#C4C6D0]/20 hover:shadow-lg transition-shadow">
                <div className={`w-12 h-12 rounded-xl ${feature.color} flex items-center justify-center mb-4`}>
                  <feature.icon className="w-6 h-6 text-[#1B3A6B]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1B3A6B] mb-2">{feature.title}</h3>
                <p className="text-[#44474F]">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Subjects Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#E8F4FD]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1B3A6B] mb-4">
              We Cover All Major Subjects
            </h2>
            <p className="text-xl text-[#44474F]">
              From school exams to competitive exams — we have you covered
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Mathematics', 'Physics', 'Chemistry', 'Biology',
              'Mathematics', 'History', 'Geography', 'Marathi',
            ].map((subject, i) => (
              <div key={i} className="bg-white p-4 rounded-xl text-center hover:shadow-md transition-shadow cursor-pointer">
                <BookOpen className="w-8 h-8 text-[#904D00] mx-auto mb-2" />
                <span className="font-medium text-[#1B3A6B]">{subject}</span>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/tutors" className="text-[#904D00] font-semibold hover:underline flex items-center justify-center gap-2">
              View All Subjects <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1B3A6B] mb-4">
              Simple, Affordable Pricing
            </h2>
            <p className="text-xl text-[#44474F]">
              Choose the plan that works best for you
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Free',
                price: '₹0',
                period: '/month',
                description: 'Perfect for trying out',
                features: [
                  '5 AI doubts/day',
                  '20 practice questions',
                  'Limited video library',
                  'Community support',
                ],
                cta: 'Get Started',
                popular: false,
              },
              {
                name: 'Premium',
                price: '₹599',
                period: '/month',
                description: 'Best for serious learners',
                features: [
                  'Unlimited AI doubts',
                  'Unlimited practice questions',
                  'Full video library',
                  '2 live sessions included',
                  'Photo-to-solution',
                  'Priority support',
                ],
                cta: 'Start Free Trial',
                popular: true,
              },
              {
                name: 'Competitive',
                price: '₹899',
                period: '/month',
                description: 'For exam preparation',
                features: [
                  'Everything in Premium',
                  'Unlimited live sessions',
                  'Full test series access',
                  'Previous year papers',
                  'Mock tests with analytics',
                  '1-on-1 mentorship',
                ],
                cta: 'Start Free Trial',
                popular: false,
              },
            ].map((plan, i) => (
              <div key={i} className={`p-8 rounded-2xl border-2 ${plan.popular ? 'border-[#904D00] bg-[#904D00]/5' : 'border-[#C4C6D0]/20'}`}>
                {plan.popular && (
                  <span className="bg-[#904D00] text-white text-xs font-bold px-3 py-1 rounded-full">
                    MOST POPULAR
                  </span>
                )}
                <h3 className="text-xl font-semibold text-[#1B3A6B] mt-4">{plan.name}</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-[#1B3A6B]">{plan.price}</span>
                  <span className="text-[#44474F]">{plan.period}</span>
                </div>
                <p className="text-[#44474F] mt-2">{plan.description}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2 text-[#44474F]">
                      <Shield className="w-4 h-4 text-[#10B981]" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/auth/register"
                  className={`mt-8 block w-full py-3 px-6 rounded-lg text-center font-semibold transition-colors ${
                    plan.popular
                      ? 'bg-[#904D00] hover:bg-[#6e3900] text-white'
                      : 'border-2 border-[#1B3A6B] text-[#1B3A6B] hover:bg-[#1B3A6B] hover:text-white'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#1B3A6B]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Transform Your Learning?
          </h2>
          <p className="text-xl text-white/80 mb-10">
            Join thousands of students already learning with EduVidya Pro
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth/register" className="bg-[#904D00] hover:bg-[#6e3900] text-white font-semibold px-8 py-4 rounded-lg transition-colors text-lg">
              Get Started Free
            </Link>
            <Link href="/vidyabot" className="bg-white text-[#1B3A6B] font-semibold px-8 py-4 rounded-lg transition-colors text-lg hover:bg-gray-100">
              Try VidyaBot Now
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A1929] text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <GraduationCap className="w-8 h-8 text-[#904D00]" />
                <span className="text-xl font-bold">EduVidya Pro</span>
              </div>
              <p className="text-white/70">
                India&apos;s leading multilingual online tutoring platform. 
                Quality education in your language.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Platform</h4>
              <ul className="space-y-2 text-white/70">
                <li><Link href="/tutors" className="hover:text-white">Find a Tutor</Link></li>
                <li><Link href="/vidyabot" className="hover:text-white">VidyaBot AI</Link></li>
                <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
                <li><a href="#about" className="hover:text-white">About Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-white/70">
                <li><a href="#" className="hover:text-white">Help Center</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-white/70">
                <li>Shree Warana Vidyalaya</li>
                <li>Warananagar, Kolhapur</li>
                <li>Maharashtra 416113</li>
                <li>support@eduvidyapro.com</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/50">
            <p>&copy; 2026 EduVidya Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
