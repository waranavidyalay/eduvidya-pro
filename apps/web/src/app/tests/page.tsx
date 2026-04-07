'use client';

import Link from 'next/link';
import { Clock, Users, Star, Play, CheckCircle, GraduationCap, Target, TrendingUp } from 'lucide-react';

const TEST_SERIES = [
  { id: '1', title: 'JEE Main Complete Test Series', category: 'JEE', questions: 1000, tests: 25, price: 1999, rating: 4.9, students: 15420, features: ['Full Syllabus', 'Video Solutions', 'Analytics'] },
  { id: '2', title: 'NEET UG Complete Test Series', category: 'NEET', questions: 1500, tests: 30, price: 2499, rating: 4.8, students: 12350, features: ['Full Syllabus', 'Video Solutions', 'Rank Prediction'] },
  { id: '3', title: 'Maharashtra HSC Board Tests', category: 'HSC', questions: 500, tests: 15, price: 999, rating: 4.7, students: 8920, features: ['Chapter-wise', 'Model Papers', 'Solutions'] },
  { id: '4', title: 'SSC Class 10 Full Syllabus', category: 'SSC', questions: 800, tests: 20, price: 1499, rating: 4.9, students: 11200, features: ['Full Syllabus', 'Previous Year', 'Solutions'] },
  { id: '5', title: 'MPSC Prelims Test Series', category: 'MPSC', questions: 600, tests: 18, price: 1799, rating: 4.6, students: 6780, features: ['Current Affairs', 'Model Tests', 'Discussion'] },
  { id: '6', title: 'CBSE Class 12 Board Prep', category: 'CBSE', questions: 700, tests: 22, price: 1299, rating: 4.8, students: 9450, features: ['NCERT Based', 'Important Questions', 'Solutions'] },
];

const CATEGORIES = ['All', 'JEE', 'NEET', 'MPSC', 'SSC', 'HSC', 'CBSE', 'UPSC'];

const MY_TESTS = [
  { id: '1', title: 'Physics - Chapter 1: Kinematics', score: 85, total: 100, date: '2 days ago', status: 'completed' },
  { id: '2', title: 'Chemistry - Periodic Table', score: 72, total: 100, date: '5 days ago', status: 'completed' },
  { id: '3', title: 'Maths - Quadratic Equations', score: null, total: 50, date: 'Tomorrow', status: 'upcoming' },
];

export default function TestsPage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-white border-b border-[#C4C6D0]/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-[#1B3A6B]" />
              <span className="text-xl font-bold text-[#1B3A6B]">EduVidya Pro</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/tutors" className="text-[#44474F] hover:text-[#1B3A6B]">Find Tutors</Link>
              <Link href="/courses" className="text-[#44474F] hover:text-[#1B3A6B]">Courses</Link>
              <Link href="/tests" className="text-[#1B3A6B] font-medium">Test Series</Link>
              <Link href="/vidyabot" className="text-[#44474F] hover:text-[#1B3A6B]">VidyaBot</Link>
            </nav>
            <Link href="/auth/login" className="text-[#1B3A6B] font-medium hover:underline">
              Login
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero */}
        <div className="bg-gradient-to-r from-[#10B981] to-[#059669] rounded-2xl p-8 mb-8 text-white">
          <div className="flex items-center gap-3 mb-4">
            <Target className="w-10 h-10" />
            <h1 className="text-3xl font-bold">Test Series & Mock Tests</h1>
          </div>
          <p className="text-white/80 mb-6 max-w-2xl">Practice with thousands of questions, full-length mock tests, and detailed analytics to ace your exams.</p>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
              <CheckCircle className="w-5 h-5" />
              <span>150,000+ Questions</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
              <TrendingUp className="w-5 h-5" />
              <span>500+ Test Series</span>
            </div>
            <div className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg">
              <Users className="w-5 h-5" />
              <span>2L+ Students</span>
            </div>
          </div>
        </div>

        {/* My Tests (if logged in) */}
        <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6 mb-8">
          <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">My Tests</h2>
          <div className="space-y-3">
            {MY_TESTS.map((test) => (
              <div key={test.id} className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg">
                <div>
                  <p className="font-medium text-[#191c1d]">{test.title}</p>
                  <p className="text-sm text-[#44474F]">{test.date}</p>
                </div>
                {test.status === 'completed' ? (
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xl font-bold text-[#10B981]">{test.score}%</p>
                      <p className="text-xs text-[#44474F]">{test.total} marks</p>
                    </div>
                    <button className="px-4 py-2 border border-[#1B3A6B] text-[#1B3A6B] rounded-lg text-sm font-medium hover:bg-[#1B3A6B] hover:text-white">
                      View Analysis
                    </button>
                  </div>
                ) : (
                  <button className="px-4 py-2 bg-[#904D00] text-white rounded-lg text-sm font-medium">
                    Take Test
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2 mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                cat === 'All' 
                  ? 'bg-[#1B3A6B] text-white' 
                  : 'bg-white border border-[#C4C6D0]/20 text-[#44474F] hover:border-[#1B3A6B]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Test Series Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEST_SERIES.map((test) => (
            <div key={test.id} className="bg-white rounded-xl border border-[#C4C6D0]/20 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-32 bg-gradient-to-br from-[#E8F4FD] to-[#d4ebfd] p-6">
                <span className="inline-block px-3 py-1 bg-[#1B3A6B] text-white text-sm font-medium rounded-full">
                  {test.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-[#1B3A6B] mb-3">{test.title}</h3>
                <div className="flex items-center gap-4 text-sm text-[#44474F] mb-4">
                  <div className="flex items-center gap-1">
                    <Target className="w-4 h-4" />
                    <span>{test.questions} Questions</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Play className="w-4 h-4" />
                    <span>{test.tests} Tests</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#904D00] text-[#904D00]" />
                    <span>{test.rating}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {test.features.map((feature, i) => (
                    <span key={i} className="text-xs px-2 py-1 bg-surface-container-low text-[#44474F] rounded">
                      {feature}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#C4C6D0]/20">
                  <div>
                    <span className="text-xl font-bold text-[#1B3A6B]">₹{test.price}</span>
                    <span className="text-sm text-[#44474F] ml-2">({test.students.toLocaleString()} enrolled)</span>
                  </div>
                </div>
                <button className="w-full mt-4 py-2 bg-[#904D00] hover:bg-[#6e3900] text-white rounded-lg font-medium">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}