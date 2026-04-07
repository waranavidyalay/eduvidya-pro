'use client';

import Link from 'next/link';
import { 
  Users, BookOpen, Calendar, TrendingUp, BarChart3,
  GraduationCap, Settings, Bell, Search, Building2, BookMarked
} from 'lucide-react';

const SCHOOL_STATS = {
  totalStudents: 1250,
  totalTeachers: 45,
  activeClasses: 28,
  avgAttendance: 92,
  monthlyGrowth: 8,
};

const UPCOMING_CLASSES = [
  { id: '1', class: 'Class 10-A', subject: 'Mathematics', time: '9:00 AM', teacher: 'Prof. Anjali' },
  { id: '2', class: 'Class 9-B', subject: 'Science', time: '10:30 AM', teacher: 'Dr. Raj' },
  { id: '3', class: 'Class 8-A', subject: 'History', time: '11:30 AM', teacher: 'Ms. Sunita' },
];

const RECENT_ACTIVITY = [
  { id: '1', type: 'enrollment', message: '15 new students enrolled', time: '2 hours ago' },
  { id: '2', type: 'session', message: 'Math class completed - Class 10-A', time: '1 day ago' },
  { id: '3', type: 'test', message: 'Unit test scheduled for Class 9', time: '2 days ago' },
];

export default function SchoolDashboardPage() {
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
              <span className="text-[#44474F]">School Dashboard</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#44474F]" />
                <input 
                  type="text" 
                  placeholder="Search students..."
                  className="pl-10 pr-4 py-2 rounded-lg border border-[#C4C6D0]/20 bg-surface-container-low w-64"
                />
              </div>
              <button className="p-2 hover:bg-surface-container-high rounded-lg relative">
                <Bell className="w-5 h-5 text-[#44474F]" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#BA1A1A] rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-surface-container-high rounded-lg">
                <Settings className="w-5 h-5 text-[#44474F]" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#7C3AED] rounded-full flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-[#191c1d]">Shree Warana Vidyalaya</p>
                  <p className="text-xs text-[#44474F]">School Admin</p>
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
                <Users className="w-5 h-5 text-[#1B3A6B]" />
              </div>
              <span className="text-sm text-[#44474F]">Total Students</span>
            </div>
            <p className="text-2xl font-bold text-[#1B3A6B]">{SCHOOL_STATS.totalStudents}</p>
            <p className="text-xs text-[#10B981] flex items-center gap-1 mt-1">
              <TrendingUp className="w-3 h-3" /> +{SCHOOL_STATS.monthlyGrowth}% this month
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#C4C6D0]/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#FFF4E6] rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-[#904D00]" />
              </div>
              <span className="text-sm text-[#44474F]">Teachers</span>
            </div>
            <p className="text-2xl font-bold text-[#1B3A6B]">{SCHOOL_STATS.totalTeachers}</p>
            <p className="text-xs text-[#44474F] mt-1">Active & Verified</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#C4C6D0]/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#E8FFE8] rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-[#10B981]" />
              </div>
              <span className="text-sm text-[#44474F]">Active Classes</span>
            </div>
            <p className="text-2xl font-bold text-[#1B3A6B]">{SCHOOL_STATS.activeClasses}</p>
            <p className="text-xs text-[#44474F] mt-1">Running today</p>
          </div>

          <div className="bg-white p-6 rounded-xl border border-[#C4C6D0]/20">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#F3E8FF] rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-[#7C3AED]" />
              </div>
              <span className="text-sm text-[#44474F]">Attendance</span>
            </div>
            <p className="text-2xl font-bold text-[#1B3A6B]">{SCHOOL_STATS.avgAttendance}%</p>
            <p className="text-xs text-[#10B981] mt-1">Average today</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Today's Schedule */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[#1B3A6B]">Today's Classes</h2>
                <Link href="/school/schedule" className="text-sm text-[#904D00] hover:underline">
                  View Full Schedule
                </Link>
              </div>
              <div className="space-y-3">
                {UPCOMING_CLASSES.map((cls) => (
                  <div key={cls.id} className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#E8F4FD] rounded-full flex items-center justify-center">
                        <BookMarked className="w-6 h-6 text-[#1B3A6B]" />
                      </div>
                      <div>
                        <p className="font-medium text-[#191c1d]">{cls.class}</p>
                        <p className="text-sm text-[#44474F]">{cls.subject} • {cls.teacher}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-[#191c1d]">{cls.time}</p>
                      <p className="text-xs text-[#10B981]">On Time</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {RECENT_ACTIVITY.map((activity) => (
                  <div key={activity.id} className="flex items-start gap-3 p-3 border-b border-[#C4C6D0]/10 last:border-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === 'enrollment' ? 'bg-[#E8F4FD]' :
                      activity.type === 'session' ? 'bg-[#FFF4E6]' : 'bg-[#E8FFE8]'
                    }`}>
                      {activity.type === 'enrollment' && <Users className="w-4 h-4 text-[#1B3A6B]" />}
                      {activity.type === 'session' && <BookOpen className="w-4 h-4 text-[#904D00]" />}
                      {activity.type === 'test' && <BarChart3 className="w-4 h-4 text-[#10B981]" />}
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
                  <Users className="w-5 h-5 text-[#1B3A6B]" />
                  <span className="font-medium text-[#1B3A6B]">Add Student</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-[#FFF4E6] rounded-lg hover:bg-[#ffe9cc] transition-colors">
                  <BookOpen className="w-5 h-5 text-[#904D00]" />
                  <span className="font-medium text-[#904D00]">Assign Tutor</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-[#E8FFE8] rounded-lg hover:bg-[#d4ffd4] transition-colors">
                  <BarChart3 className="w-5 h-5 text-[#10B981]" />
                  <span className="font-medium text-[#10B981]">View Reports</span>
                </button>
                <button className="w-full flex items-center gap-3 p-3 bg-[#F3E8FF] rounded-lg hover:bg-[#e9d4fc] transition-colors">
                  <Calendar className="w-5 h-5 text-[#7C3AED]" />
                  <span className="font-medium text-[#7C3AED]">Manage Schedule</span>
                </button>
              </div>
            </div>

            {/* Subscription */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">School Plan</h2>
              <div className="text-center mb-4">
                <span className="inline-block px-4 py-1 bg-[#7C3AED]/10 text-[#7C3AED] rounded-full font-semibold">
                  Institution Plan
                </span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#44474F]">Students</span>
                  <span className="font-medium text-[#191c1d]">1,250 / 2,000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#44474F]">Valid Until</span>
                  <span className="font-medium text-[#191c1d]">March 2027</span>
                </div>
              </div>
              <button className="w-full mt-4 py-2 border border-[#1B3A6B] text-[#1B3A6B] rounded-lg font-medium hover:bg-[#1B3A6B] hover:text-white transition-colors">
                Upgrade Plan
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}