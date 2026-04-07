'use client';

import Link from 'next/link';
import { 
  BookOpen, Users, Calendar, TrendingUp, Clock, 
  GraduationCap, Award, ChevronRight, Play, MessageSquare,
  Video, Settings, Bell
} from 'lucide-react';

const DEMO_PARENT = {
  id: 'demo-parent-001',
  name: 'Suresh Patel',
  email: 'parent@demo.com',
  phone: '9876543212',
  children: [
    { id: 'child-1', name: 'Aryan Patel', grade: 'Class 10', board: 'CBSE', avatar: 'AP' }
  ]
};

const CHILD_PROGRESS = {
  name: 'Aryan Patel',
  grade: 'Class 10',
  board: 'CBSE',
  xp: 2450,
  level: 12,
  streak: 15,
  completedSessions: 45,
  upcomingSessions: 3,
  averageScore: 87,
};

const UPCOMING_SESSIONS = [
  { id: '1', tutor: 'Prof. Anjali Desai', subject: 'Mathematics', date: 'Today', time: '4:00 PM', child: 'Aryan' },
  { id: '2', tutor: 'Dr. Raj Sharma', subject: 'Physics', date: 'Tomorrow', time: '5:00 PM', child: 'Aryan' },
];

const RECENT_ACTIVITY = [
  { id: '1', type: 'session', message: 'Completed Math session with Prof. Anjali', time: '2 hours ago' },
  { id: '2', type: 'achievement', message: 'Aryan earned "Speed Master" badge', time: '1 day ago' },
  { id: '3', type: 'test', message: 'Scored 92% in Physics test', time: '2 days ago' },
];

export default function ParentDashboardPage() {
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
              <span className="text-[#44474F]">Parent Dashboard</span>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-surface-container-high rounded-lg relative">
                <Bell className="w-5 h-5 text-[#44474F]" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#BA1A1A] rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-surface-container-high rounded-lg">
                <Settings className="w-5 h-5 text-[#44474F]" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#10B981] rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">SP</span>
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-[#191c1d]">{DEMO_PARENT.name}</p>
                  <p className="text-xs text-[#44474F]">Parent Account</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Child Selector */}
        <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-4 mb-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#1B3A6B] rounded-full flex items-center justify-center">
              <span className="text-white text-xl font-bold">AP</span>
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-[#1B3A6B]">{CHILD_PROGRESS.name}</h2>
              <p className="text-[#44474F]">{CHILD_PROGRESS.grade} • {CHILD_PROGRESS.board}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-[#904D00]">🔥 {CHILD_PROGRESS.streak}</p>
                <p className="text-xs text-[#44474F]">Day Streak</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-[#1B3A6B]">Lvl {CHILD_PROGRESS.level}</p>
                <p className="text-xs text-[#44474F]">{CHILD_PROGRESS.xp.toLocaleString()} XP</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress Overview */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">Progress Overview</h2>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-[#E8F4FD] rounded-lg">
                  <p className="text-3xl font-bold text-[#1B3A6B]">{CHILD_PROGRESS.completedSessions}</p>
                  <p className="text-sm text-[#44474F]">Sessions Completed</p>
                </div>
                <div className="text-center p-4 bg-[#FFF4E6] rounded-lg">
                  <p className="text-3xl font-bold text-[#904D00]">{CHILD_PROGRESS.upcomingSessions}</p>
                  <p className="text-sm text-[#44474F]">Upcoming Sessions</p>
                </div>
                <div className="text-center p-4 bg-[#E8FFE8] rounded-lg">
                  <p className="text-3xl font-bold text-[#10B981]">{CHILD_PROGRESS.averageScore}%</p>
                  <p className="text-sm text-[#44474F]">Average Score</p>
                </div>
              </div>
            </div>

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
                        <Video className="w-6 h-6 text-[#1B3A6B]" />
                      </div>
                      <div>
                        <p className="font-medium text-[#191c1d]">{session.tutor}</p>
                        <p className="text-sm text-[#44474F]">{session.subject} • {session.child}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-[#191c1d]">{session.time}</p>
                      <p className="text-sm text-[#44474F]">{session.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[#1B3A6B]">Recent Activity</h2>
              </div>
              <div className="space-y-4">
                {RECENT_ACTIVITY.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 border-b border-[#C4C6D0]/10 last:border-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === 'session' ? 'bg-[#E8F4FD]' :
                      activity.type === 'achievement' ? 'bg-[#FFF4E6]' : 'bg-[#E8FFE8]'
                    }`}>
                      {activity.type === 'session' && <Video className="w-4 h-4 text-[#1B3A6B]" />}
                      {activity.type === 'achievement' && <Award className="w-4 h-4 text-[#904D00]" />}
                      {activity.type === 'test' && <TrendingUp className="w-4 h-4 text-[#10B981]" />}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-[#191c1d]">{activity.message}</p>
                      <p className="text-xs text-[#44474F] mt-1">{activity.time}</p>
                    </div>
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
                  <span className="font-medium text-[#1B3A6B]">Book Session</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-[#FFF4E6] rounded-lg hover:bg-[#ffe9cc] transition-colors">
                  <MessageSquare className="w-5 h-5 text-[#904D00]" />
                  <span className="font-medium text-[#904D00]">Message Tutor</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-[#F3E8FF] rounded-lg hover:bg-[#e9d4fc] transition-colors">
                  <BookOpen className="w-5 h-5 text-[#7C3AED]" />
                  <span className="font-medium text-[#7C3AED]">View Progress</span>
                </button>
              </div>
            </div>

            {/* Subscription */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">Subscription</h2>
              <div className="text-center mb-4">
                <span className="inline-block px-4 py-1 bg-[#904D00]/10 text-[#904D00] rounded-full font-semibold">
                  Premium Plan
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#44474F]">Next Billing Date</span>
                  <span className="font-medium text-[#191c1d]">April 15, 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#44474F]">Amount</span>
                  <span className="font-medium text-[#191c1d]">₹599/month</span>
                </div>
              </div>
              <button className="w-full mt-4 py-2 border border-[#1B3A6B] text-[#1B3A6B] rounded-lg font-medium hover:bg-[#1B3A6B] hover:text-white transition-colors">
                Manage Subscription
              </button>
            </div>

            {/* Spending */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">This Month Spending</h2>
              <div className="text-center mb-4">
                <p className="text-3xl font-bold text-[#1B3A6B]">₹2,450</p>
                <p className="text-sm text-[#44474F]">Total spent on sessions</p>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#44474F]">Sessions (8)</span>
                  <span className="font-medium text-[#191c1d]">₹2,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#44474F]">Test Series</span>
                  <span className="font-medium text-[#191c1d]">₹450</span>
                </div>
              </div>
              <button className="w-full mt-4 py-2 text-[#904D00] font-medium hover:underline">
                View Payment History
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}