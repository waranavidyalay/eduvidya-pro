'use client';

import Link from 'next/link';
import { 
  BookOpen, Users, DollarSign, Calendar, Star, 
  TrendingUp, Clock, Video, BarChart3, Settings,
  GraduationCap, Award, ChevronRight, Play
} from 'lucide-react';

const DEMO_TUTOR = {
  id: 'demo-tutor-001',
  name: 'Prof. Anjali Desai',
  email: 'tutor@demo.com',
  phone: '9876543211',
  rating: 4.9,
  totalRatings: 127,
  totalSessions: 850,
  totalEarnings: 425000,
  subjects: ['Mathematics', 'Physics'],
  hourlyRate: 500,
  pendingPayout: 15000,
};

const UPCOMING_SESSIONS = [
  { id: '1', student: 'Rahul Sharma', subject: 'Mathematics', time: '10:00 AM', date: 'Today' },
  { id: '2', student: 'Priya Patil', subject: 'Physics', time: '2:00 PM', date: 'Today' },
  { id: '3', student: 'Amit Kumar', subject: 'Mathematics', time: '11:00 AM', date: 'Tomorrow' },
];

const RECENT_REVIEWS = [
  { id: '1', student: 'Rahul Sharma', rating: 5, comment: 'Excellent teaching! Very patient.', date: '2 hours ago' },
  { id: '2', student: 'Priya Patil', rating: 5, comment: 'Clear explanations, helped me understand physics.', date: '1 day ago' },
  { id: '3', student: 'Sneha Joshi', rating: 4, comment: 'Great session, would recommend!', date: '2 days ago' },
];

export default function TutorDashboardPage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-white border-b border-[#C4C6D0]/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <GraduationCap className="w-8 h-8 text-[#1B3A6B]" />
                <span className="text-xl font-bold text-[#1B3A6B]">EduVidya Pro</span>
              </Link>
              <span className="text-[#44474F]">/</span>
              <span className="text-[#44474F]">Tutor Dashboard</span>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-surface-container-high rounded-lg">
                <Settings className="w-5 h-5 text-[#44474F]" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#904D00] rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">AD</span>
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-[#191c1d]">{DEMO_TUTOR.name}</p>
                  <p className="text-xs text-[#44474F]">Prof. Anjali Desai</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-xl border border-[#C4C6D0]/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#E8F4FD] rounded-lg flex items-center justify-center">
                <Video className="w-5 h-5 text-[#1B3A6B]" />
              </div>
              <span className="text-sm text-[#44474F]">Total Sessions</span>
            </div>
            <p className="text-2xl font-bold text-[#1B3A6B]">{DEMO_TUTOR.totalSessions}</p>
            <p className="text-xs text-[#10B981] flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" /> +12% this month
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#C4C6D0]/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#FFF4E6] rounded-lg flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-[#904D00]" />
              </div>
              <span className="text-sm text-[#44474F]">Total Earnings</span>
            </div>
            <p className="text-2xl font-bold text-[#1B3A6B]">₹{(DEMO_TUTOR.totalEarnings / 100).toLocaleString()}</p>
            <p className="text-xs text-[#44474F] mt-1">Pending: ₹{(DEMO_TUTOR.pendingPayout / 100).toLocaleString()}</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#C4C6D0]/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#E8FFE8] rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-[#10B981]" />
              </div>
              <span className="text-sm text-[#44474F]">Rating</span>
            </div>
            <p className="text-2xl font-bold text-[#1B3A6B]">{DEMO_TUTOR.rating}</p>
            <p className="text-xs text-[#44474F] mt-1">{DEMO_TUTOR.totalRatings} reviews</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#C4C6D0]/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#F3E8FF] rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-[#7C3AED]" />
              </div>
              <span className="text-sm text-[#44474F]">Active Students</span>
            </div>
            <p className="text-2xl font-bold text-[#1B3A6B]">24</p>
            <p className="text-xs text-[#44474F] mt-1">+3 this week</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Sessions */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[#1B3A6B]">Upcoming Sessions</h2>
                <Link href="/sessions" className="text-sm text-[#904D00] hover:underline flex items-center gap-1">
                  View All <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-3">
                {UPCOMING_SESSIONS.map((session) => (
                  <div key={session.id} className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#E8F4FD] rounded-full flex items-center justify-center">
                        <BookOpen className="w-6 h-6 text-[#1B3A6B]" />
                      </div>
                      <div>
                        <p className="font-medium text-[#191c1d]">{session.student}</p>
                        <p className="text-sm text-[#44474F]">{session.subject}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-[#191c1d]">{session.time}</p>
                      <p className="text-sm text-[#44474F]">{session.date}</p>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-4 py-3 bg-[#1B3A6B] text-white rounded-lg font-medium hover:bg-[#002452] transition-colors">
                Start Session
              </button>
            </div>

            {/* Recent Reviews */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[#1B3A6B]">Recent Reviews</h2>
                <Link href="/reviews" className="text-sm text-[#904D00] hover:underline flex items-center gap-1">
                  View All <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {RECENT_REVIEWS.map((review) => (
                  <div key={review.id} className="p-4 bg-surface-container-low rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-medium text-[#191c1d]">{review.student}</p>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-[#904D00] text-[#904D00]" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-[#44474F]">{review.comment}</p>
                    <p className="text-xs text-[#44474F] mt-2">{review.date}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <button className="w-full flex items-center gap-3 p-3 bg-[#E8F4FD] rounded-lg hover:bg-[#d4ebfd] transition-colors">
                  <Calendar className="w-5 h-5 text-[#1B3A6B]" />
                  <span className="font-medium text-[#1B3A6B]">Manage Schedule</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-[#FFF4E6] rounded-lg hover:bg-[#ffe9cc] transition-colors">
                  <Video className="w-5 h-5 text-[#904D00]" />
                  <span className="font-medium text-[#904D00]">Create Session</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-[#E8FFE8] rounded-lg hover:bg-[#d4ffd4] transition-colors">
                  <BarChart3 className="w-5 h-5 text-[#10B981]" />
                  <span className="font-medium text-[#10B981]">View Analytics</span>
                </button>
              </div>
            </div>

            {/* Earnings */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">This Month</h2>
              <div className="text-center mb-4">
                <p className="text-3xl font-bold text-[#1B3A6B]">₹{(DEMO_TUTOR.pendingPayout / 100).toLocaleString()}</p>
                <p className="text-sm text-[#44474F]">Pending Payout</p>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-[#44474F]">Sessions Completed</span>
                  <span className="font-medium text-[#191c1d]">18</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#44474F]">This Month Earnings</span>
                  <span className="font-medium text-[#191c1d]">₹8,500</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#44474F]">Platform Fee (15%)</span>
                  <span className="font-medium text-[#191c1d]">-₹1,500</span>
                </div>
              </div>
              <button className="w-full mt-4 py-2 border border-[#1B3A6B] text-[#1B3A6B] rounded-lg font-medium hover:bg-[#1B3A6B] hover:text-white transition-colors">
                Request Payout
              </button>
            </div>

            {/* Subjects */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">My Subjects</h2>
              <div className="flex flex-wrap gap-2">
                {DEMO_TUTOR.subjects.map((subject) => (
                  <span key={subject} className="px-3 py-1 bg-[#E8F4FD] text-[#1B3A6B] rounded-full text-sm font-medium">
                    {subject}
                  </span>
                ))}
                <button className="px-3 py-1 border border-dashed border-[#C4C6D0] text-[#44474F] rounded-full text-sm hover:border-[#1B3A6B] hover:text-[#1B3A6B]">
                  + Add Subject
                </button>
              </div>
              <div className="mt-4 pt-4 border-t border-[#C4C6D0]/20">
                <p className="text-sm text-[#44474F]">Hourly Rate: <span className="font-medium text-[#191c1d]">₹{DEMO_TUTOR.hourlyRate / 100}/hr</span></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}