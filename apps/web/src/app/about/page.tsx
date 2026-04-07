'use client';

import Link from 'next/link';
import { 
  GraduationCap, Users, Award, TrendingUp, Globe, Heart,
  Play, BookOpen, Video, MessageCircle, Star, MapPin, Mail, Phone
} from 'lucide-react';

const STATS = [
  { value: '50K+', label: 'Students', icon: Users },
  { value: '2,500+', label: 'Tutors', icon: BookOpen },
  { value: '10K+', label: 'Live Sessions', icon: Video },
  { value: '95%', label: 'Success Rate', icon: TrendingUp },
];

const FEATURES = [
  {
    icon: Video,
    title: 'Live Interactive Sessions',
    description: 'HD video sessions with expert tutors. Interactive whiteboard, screen sharing, and real-time collaboration.'
  },
  {
    icon: MessageCircle,
    title: 'AI-Powered VidyaBot',
    description: '24/7 AI doubt resolution in Marathi, Hindi, and English. Get instant answers to your questions.'
  },
  {
    icon: Award,
    title: 'Gamified Learning',
    description: 'Earn XP, unlock badges, and climb leaderboards. Make learning fun and engaging.'
  },
  {
    icon: Globe,
    title: 'Multilingual Support',
    description: 'Complete platform localization in Marathi, Hindi, and English. Learn in your preferred language.'
  },
];

const TEAM = [
  { name: 'Dr. Sunil Patil', role: 'Founder & CEO', image: 'SP' },
  { name: 'Priya Desai', role: 'Chief Academic Officer', image: 'PD' },
  { name: 'Rahul Sharma', role: 'Head of Technology', image: 'RS' },
  { name: 'Anita Joshi', role: 'Head of Operations', image: 'AJ' },
];

const PARTNERS = [
  { name: 'CBSE', logo: '📚' },
  { name: 'Maharashtra Board', logo: '🏛️' },
  { name: 'SSC', logo: '📋' },
  { name: 'NCERT', logo: '📖' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-white border-b border-[#C4C6D0]/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-[#1B3A6B]" />
              <span className="text-xl font-bold text-[#1B3A6B]">EduVidya Pro</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/courses" className="text-[#44474F] hover:text-[#1B3A6B]">Courses</Link>
              <Link href="/tutors" className="text-[#44474F] hover:text-[#1B3A6B]">Tutors</Link>
              <Link href="/about" className="text-[#1B3A6B] font-medium">About</Link>
              <Link href="/help" className="text-[#44474F] hover:text-[#1B3A6B]">Help</Link>
            </nav>
            <Link href="/auth/login" className="px-4 py-2 bg-[#904D00] text-white rounded-lg hover:bg-[#6e3900] transition-colors">
              Login
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="bg-gradient-to-b from-[#E8F4FD] to-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-[#1B3A6B] mb-6">
              Democratizing Quality Education
            </h1>
            <p className="text-xl text-[#44474F] max-w-3xl mx-auto mb-8">
              EduVidya Pro is India&apos;s leading multilingual online tutoring platform, 
              connecting learners with expert tutors across the nation.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Link href="/auth/register" className="px-8 py-4 bg-[#904D00] text-white font-semibold rounded-xl hover:bg-[#6e3900] transition-colors">
                Start Learning Free
              </Link>
              <Link href="/courses" className="px-8 py-4 border-2 border-[#1B3A6B] text-[#1B3A6B] font-semibold rounded-xl hover:bg-[#1B3A6B]/5 transition-colors">
                Explore Courses
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {STATS.map((stat, index) => (
                <div key={index} className="text-center">
                  <stat.icon className="w-8 h-8 mx-auto mb-3 text-[#1B3A6B]" />
                  <p className="text-4xl font-bold text-[#1B3A6B] mb-1">{stat.value}</p>
                  <p className="text-[#44474F]">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-[#1B3A6B] mb-12">
              Why Choose EduVidya Pro?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {FEATURES.map((feature, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-[#E5E7EB]">
                  <div className="w-14 h-14 rounded-xl bg-[#D7E2FF] flex items-center justify-center mb-4">
                    <feature.icon className="text-[#1B3A6B]" size={28} />
                  </div>
                  <h3 className="text-lg font-semibold text-[#191c1d] mb-2">{feature.title}</h3>
                  <p className="text-[#44474F]">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[#1B3A6B] mb-6">Our Mission</h2>
                <p className="text-lg text-[#44474F] mb-6">
                  &quot;To democratize quality education in India by connecting every learner — 
                  from rural Maharashtra to metropolitan cities — with expert tutors, 
                  AI-powered learning tools, and curriculum-aligned content in their 
                  own language, at a price every family can afford.&quot;
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Heart className="text-[#BA1A1A]" size={24} />
                    <span className="text-[#191c1d] font-medium">Made with love in India</span>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-surface rounded-xl p-6">
                  <p className="text-4xl font-bold text-[#904D00] mb-2">12+</p>
                  <p className="text-[#44474F]">Languages Supported</p>
                </div>
                <div className="bg-surface rounded-xl p-6">
                  <p className="text-4xl font-bold text-[#1B3A6B] mb-2">₹150</p>
                  <p className="text-[#44474F]">Starting Session Price</p>
                </div>
                <div className="bg-surface rounded-xl p-6">
                  <p className="text-4xl font-bold text-[#10B981] mb-2">15%</p>
                  <p className="text-[#44474F]">Tutor Commission</p>
                </div>
                <div className="bg-surface rounded-xl p-6">
                  <p className="text-4xl font-bold text-[#7C3AED] mb-2">24/7</p>
                  <p className="text-[#44474F]">AI Support Available</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-[#1B3A6B] mb-12">Our Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {TEAM.map((member, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 text-center shadow-sm">
                  <div className="w-20 h-20 rounded-full bg-[#1B3A6B] mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                    {member.image}
                  </div>
                  <h3 className="font-semibold text-[#191c1d]">{member.name}</h3>
                  <p className="text-sm text-[#44474F]">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-center text-[#1B3A6B] mb-8">Our Partners</h2>
            <div className="flex items-center justify-center gap-8 flex-wrap">
              {PARTNERS.map((partner, index) => (
                <div key={index} className="flex items-center gap-2 text-xl font-semibold text-[#44474F]">
                  <span className="text-3xl">{partner.logo}</span>
                  <span>{partner.name}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-20 bg-surface">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center text-[#1B3A6B] mb-12">Get in Touch</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
              <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                <MapPin className="w-8 h-8 mx-auto mb-3 text-[#1B3A6B]" />
                <p className="text-[#191c1d] font-medium">Warananagar, Kolhapur</p>
                <p className="text-sm text-[#44474F]">Maharashtra, India</p>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                <Mail className="w-8 h-8 mx-auto mb-3 text-[#1B3A6B]" />
                <p className="text-[#191c1d] font-medium">support@eduvidyapro.com</p>
                <p className="text-sm text-[#44474F]">We reply within 24 hours</p>
              </div>
              <div className="bg-white rounded-xl p-6 text-center shadow-sm">
                <Phone className="w-8 h-8 mx-auto mb-3 text-[#1B3A6B]" />
                <p className="text-[#191c1d] font-medium">1800-123-4567</p>
                <p className="text-sm text-[#44474F]">Toll-free (Mon-Sat)</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
