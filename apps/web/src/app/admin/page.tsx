'use client';

import Link from 'next/link';
import { 
  Users, BookOpen, DollarSign, Settings, TrendingUp,
  GraduationCap, Shield, BarChart3, Video, MessageSquare,
  Bell, Search, ChevronRight, CheckCircle, XCircle, Clock
} from 'lucide-react';

const STATS = {
  totalUsers: 52847,
  activeTutors: 5234,
  totalRevenue: 12500000,
  monthlyGrowth: 15,
  totalSessions: 125000,
  completionRate: 94,
};

const RECENT_USERS = [
  { id: '1', name: 'Rahul Sharma', role: 'Student', email: 'rahul@email.com', date: '2 hours ago' },
  { id: '2', name: 'Prof. Anjali Desai', role: 'Tutor', email: 'anjali@email.com', date: '5 hours ago' },
  { id: '3', name: 'Suresh Patel', role: 'Parent', email: 'suresh@email.com', date: '1 day ago' },
];

const PENDING_TUTOR_VERIFICATIONS = [
  { id: '1', name: 'Dr. Raj Kumar', subjects: ['Physics', 'Chemistry'], experience: '8 years', status: 'pending' },
  { id: '2', name: 'Ms. Priya Singh', subjects: ['Mathematics'], experience: '5 years', status: 'pending' },
];

const REVENUE_DATA = [
  { month: 'Jan', revenue: 850000 },
  { month: 'Feb', revenue: 920000 },
  { month: 'Mar', revenue: 1100000 },
  { month: 'Apr', revenue: 1250000 },
];

export default function AdminDashboardPage() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Admin Header */}
      <header className="bg-[#1B3A6B] text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <GraduationCap className="w-8 h-8" />
                <span className="text-xl font-bold">EduVidya Pro</span>
              </Link>
              <span className="text-white/50">/</span>
              <span className="text-white/80">Admin Dashboard</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/50" />
                <input 
                  type="text" 
                  placeholder="Search users, tutors..."
                  className="bg-white/10 border border-white/20 rounded-lg pl-10 pr-4 py-2 text-white placeholder:text-white/50 focus:outline-none focus:border-white/40 w-64"
                />
              </div>
              <button className="p-2 hover:bg-white/10 rounded-lg relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#BA1A1A] rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg">
                <Settings className="w-5 h-5" />
              </button>
              <div className="flex items-center gap-3 pl-4 border-l border-white/20">
                <div className="w-10 h-10 bg-[#904D00] rounded-full flex items-center justify-center">
                  <span className="font-semibold">Admin</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          <aside className="w-64 shrink-0">
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-4 sticky top-24">
              <nav className="space-y-1">
                {[
                  { icon: BarChart3, label: 'Dashboard', active: true },
                  { icon: Users, label: 'User Management', active: false },
                  { icon: Video, label: 'Session Management', active: false },
                  { icon: DollarSign, label: 'Revenue & Payouts', active: false },
                  { icon: BookOpen, label: 'Content Management', active: false },
                  { icon: Shield, label: 'Tutor Verification', active: false },
                  { icon: MessageSquare, label: 'Support Tickets', active: false },
                  { icon: Settings, label: 'Settings', active: false },
                ].map((item, i) => (
                  <button
                    key={i}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left ${
                      item.active 
                        ? 'bg-[#1B3A6B] text-white' 
                        : 'text-[#44474F] hover:bg-surface-container-high'
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-8">
            {/* Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-6 rounded-xl border border-[#C4C6D0]/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-[#E8F4FD] rounded-lg flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#1B3A6B]" />
                  </div>
                  <span className="text-sm text-[#44474F]">Total Users</span>
                </div>
                <p className="text-2xl font-bold text-[#1B3A6B]">{STATS.totalUsers.toLocaleString()}</p>
                <p className="text-xs text-[#10B981] flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" /> +{STATS.monthlyGrowth}% this month
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#C4C6D0]/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-[#FFF4E6] rounded-lg flex items-center justify-center">
                    <Video className="w-5 h-5 text-[#904D00]" />
                  </div>
                  <span className="text-sm text-[#44474F]">Active Tutors</span>
                </div>
                <p className="text-2xl font-bold text-[#1B3A6B]">{STATS.activeTutors.toLocaleString()}</p>
                <p className="text-xs text-[#44474F] mt-1">Verified & Active</p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#C4C6D0]/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-[#E8FFE8] rounded-lg flex items-center justify-center">
                    <DollarSign className="w-5 h-5 text-[#10B981]" />
                  </div>
                  <span className="text-sm text-[#44474F]">Total Revenue</span>
                </div>
                <p className="text-2xl font-bold text-[#1B3A6B]">₹{(STATS.totalRevenue / 100000).toFixed(1)}L</p>
                <p className="text-xs text-[#10B981] flex items-center gap-1 mt-1">
                  <TrendingUp className="w-3 h-3" /> +{STATS.monthlyGrowth}% this month
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#C4C6D0]/20">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 bg-[#F3E8FF] rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-[#7C3AED]" />
                  </div>
                  <span className="text-sm text-[#44474F]">Sessions</span>
                </div>
                <p className="text-2xl font-bold text-[#1B3A6B]">{STATS.totalSessions.toLocaleString()}</p>
                <p className="text-xs text-[#10B981] mt-1">{STATS.completionRate}% completion rate</p>
              </div>
            </div>

            {/* Pending Tutor Verifications */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-[#1B3A6B]">Pending Tutor Verifications</h2>
                <Link href="/admin/tutor-verifications" className="text-sm text-[#904D00] hover:underline flex items-center gap-1">
                  View All <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-3">
                {PENDING_TUTOR_VERIFICATIONS.map((tutor) => (
                  <div key={tutor.id} className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-[#E8F4FD] rounded-full flex items-center justify-center">
                        <span className="text-[#1B3A6B] font-semibold">{tutor.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-medium text-[#191c1d]">{tutor.name}</p>
                        <p className="text-sm text-[#44474F]">{tutor.subjects.join(', ')} • {tutor.experience}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="p-2 hover:bg-[#E8FFE8] rounded-lg text-[#10B981]">
                        <CheckCircle className="w-5 h-5" />
                      </button>
                      <button className="p-2 hover:bg-[#FEE2E2] rounded-lg text-[#BA1A1A]">
                        <XCircle className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Users & Revenue Chart Placeholder */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-[#1B3A6B]">Recent Users</h2>
                  <Link href="/admin/users" className="text-sm text-[#904D00] hover:underline">
                    View All
                  </Link>
                </div>
                <div className="space-y-3">
                  {RECENT_USERS.map((user) => (
                    <div key={user.id} className="flex items-center justify-between p-3 border-b border-[#C4C6D0]/10 last:border-0">
                      <div>
                        <p className="font-medium text-[#191c1d]">{user.name}</p>
                        <p className="text-sm text-[#44474F]">{user.email}</p>
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        user.role === 'Student' ? 'bg-[#E8F4FD] text-[#1B3A6B]' :
                        user.role === 'Tutor' ? 'bg-[#FFF4E6] text-[#904D00]' :
                        'bg-[#E8FFE8] text-[#10B981]'
                      }`}>
                        {user.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
                <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">Revenue Trend</h2>
                <div className="h-48 flex items-end justify-between gap-2">
                  {REVENUE_DATA.map((data, i) => (
                    <div key={i} className="flex-1 bg-[#E8F4FD] rounded-t-lg relative" style={{ height: `${(data.revenue / 1250000) * 100}%` }}>
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs text-[#44474F]">{data.month}</div>
                    </div>
                  ))}
                </div>
                <p className="text-center text-sm text-[#44474F] mt-8">Last 4 months</p>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}