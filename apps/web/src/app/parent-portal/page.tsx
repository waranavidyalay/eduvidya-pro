'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Users, BookOpen, Clock, Award, Calendar, Video, 
  CreditCard, Settings, ChevronRight, TrendingUp, 
  Bell, Lock, Eye, Search, Star
} from 'lucide-react';

const CHILD_DATA = {
  name: 'Rahul Sharma',
  avatar: 'RS',
  class: 'Class 10',
  board: 'CBSE',
  xp: 1250,
  level: 12,
  streak: 7,
  rank: 15,
  totalStudents: 250,
};

const SESSIONS = [
  { id: '1', tutor: 'Prof. Priya Sharma', subject: 'Mathematics', date: 'Today', time: '4:00 PM', status: 'upcoming' },
  { id: '2', tutor: 'Rahul Verma', subject: 'Physics', date: 'Tomorrow', time: '10:00 AM', status: 'upcoming' },
];

const PROGRESS = [
  { subject: 'Mathematics', progress: 72, rank: 8 },
  { subject: 'Physics', progress: 58, rank: 12 },
  { subject: 'Chemistry', progress: 65, rank: 10 },
  { subject: 'Biology', progress: 83, rank: 5 },
];

const PAYMENTS = [
  { id: '1', date: 'Mar 28, 2024', amount: 599, description: 'Premium Plan - Monthly', status: 'paid' },
  { id: '2', date: 'Feb 28, 2024', amount: 599, description: 'Premium Plan - Monthly', status: 'paid' },
  { id: '3', date: 'Jan 28, 2024', amount: 599, description: 'Premium Plan - Monthly', status: 'paid' },
];

const NOTIFICATIONS = [
  { id: '1', title: 'Session Reminder', message: 'Math session starts in 30 minutes', time: '30 min ago', type: 'session' },
  { id: '2', title: 'Payment Received', message: 'March subscription payment successful', time: '2 hours ago', type: 'payment' },
  { id: '3', title: 'Achievement Unlocked', message: 'Rahul earned "7-Day Streak" badge', time: 'Yesterday', type: 'achievement' },
];

export default function ParentPortalPage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [spendingLimit, setSpendingLimit] = useState(2000);
  const [sessionAlerts, setSessionAlerts] = useState(true);
  const [progressReports, setProgressReports] = useState(true);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'sessions', label: 'Sessions' },
    { id: 'progress', label: 'Progress' },
    { id: 'payments', label: 'Payments' },
    { id: 'settings', label: 'Settings' },
  ];

  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-surface-container-lowest border-b border-[#E5E7EB] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/parent" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                <span className="text-white font-bold">EV</span>
              </div>
              <span className="font-bold text-[#1B3A6B]">EduVidya Pro</span>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/dashboard/parent" className="text-[#44474F] hover:text-[#1B3A6B]">Dashboard</Link>
            <Link href="/auth/login" className="text-[#44474F] hover:text-[#1B3A6B]">Switch Child</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-16 h-16 rounded-full bg-[#1B3A6B] flex items-center justify-center text-white text-2xl font-bold">
            {CHILD_DATA.avatar}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-[#1B3A6B]">{CHILD_DATA.name}</h1>
            <p className="text-[#44474F]">{CHILD_DATA.class} • {CHILD_DATA.board}</p>
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#1B3A6B] text-white'
                  : 'bg-surface-container-low text-[#44474F] hover:bg-surface-container-high'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gradient-to-br from-[#904D00] to-[#6e3900] rounded-2xl p-6 text-white">
                <Award size={24} className="mb-2" />
                <p className="text-4xl font-bold mb-1">{CHILD_DATA.xp.toLocaleString()}</p>
                <p className="text-white/80">Total XP</p>
              </div>
              <div className="bg-surface-container-low rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="text-[#10B981]" size={24} />
                  <span className="text-[#191c1d] font-semibold">Class Rank</span>
                </div>
                <p className="text-3xl font-bold text-[#1B3A6B]">#{CHILD_DATA.rank}</p>
                <p className="text-sm text-[#44474F]">of {CHILD_DATA.totalStudents} students</p>
              </div>
              <div className="bg-surface-container-low rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="text-orange-500" size={24} />
                  <span className="text-[#191c1d] font-semibold">Streak</span>
                </div>
                <p className="text-3xl font-bold text-orange-500">{CHILD_DATA.streak} days</p>
                <p className="text-sm text-[#44474F]">Learning streak</p>
              </div>
              <div className="bg-surface-container-low rounded-xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Star className="text-amber-500" size={24} />
                  <span className="text-[#191c1d] font-semibold">Level</span>
                </div>
                <p className="text-3xl font-bold text-amber-500">{CHILD_DATA.level}</p>
                <p className="text-sm text-[#44474F]">Current level</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
                <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Upcoming Sessions</h2>
                <div className="space-y-3">
                  {SESSIONS.map((session) => (
                    <div key={session.id} className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl">
                      <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center">
                        <Video className="text-[#1B3A6B]" size={20} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-[#191c1d]">{session.subject}</h4>
                        <p className="text-sm text-[#44474F]">{session.tutor}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-[#191c1d]">{session.date}</p>
                        <p className="text-sm text-[#44474F]">{session.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/sessions" className="mt-4 text-[#1B3A6B] hover:underline text-sm">
                  View all sessions
                </Link>
              </div>

              <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
                <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Subject Progress</h2>
                <div className="space-y-4">
                  {PROGRESS.map((subject) => (
                    <div key={subject.subject}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-[#191c1d]">{subject.subject}</span>
                        <span className="text-[#44474F]">Rank #{subject.rank}</span>
                      </div>
                      <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#1B3A6B] rounded-full"
                          style={{ width: `${subject.progress}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <Link href="/analytics" className="mt-4 text-[#1B3A6B] hover:underline text-sm">
                  View detailed analytics
                </Link>
              </div>
            </div>
          </>
        )}

        {activeTab === 'sessions' && (
          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
            <h2 className="text-lg font-semibold text-[#191c1d] mb-4">All Sessions</h2>
            <div className="space-y-3">
              {SESSIONS.map((session) => (
                <div key={session.id} className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center">
                    <Video className="text-[#1B3A6B]" size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-[#191c1d]">{session.subject}</h4>
                    <p className="text-sm text-[#44474F]">{session.tutor}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-[#191c1d]">{session.date}</p>
                    <p className="text-sm text-[#44474F]">{session.time}</p>
                  </div>
                  <span className="px-3 py-1 text-sm bg-[#D7E2FF] text-[#1B3A6B] rounded-full">
                    {session.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'progress' && (
          <div className="space-y-6">
            <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
              <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Subject Rankings</h2>
              <div className="space-y-4">
                {PROGRESS.map((subject) => (
                  <div key={subject.subject} className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl">
                    <BookOpen className="text-[#1B3A6B]" size={20} />
                    <div className="flex-1">
                      <h4 className="font-medium text-[#191c1d]">{subject.subject}</h4>
                      <div className="w-full h-2 bg-surface-container-high rounded-full mt-2">
                        <div
                          className="h-full bg-[#1B3A6B] rounded-full"
                          style={{ width: `${subject.progress}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-[#1B3A6B]">{subject.progress}%</p>
                      <p className="text-sm text-[#44474F]">Rank #{subject.rank}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'payments' && (
          <div className="space-y-6">
            <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
              <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Payment History</h2>
              <div className="space-y-3">
                {PAYMENTS.map((payment) => (
                  <div key={payment.id} className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl">
                    <div className="w-12 h-12 rounded-full bg-[#DCFCE7] flex items-center justify-center">
                      <CreditCard className="text-[#10B981]" size={20} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-[#191c1d]">{payment.description}</h4>
                      <p className="text-sm text-[#44474F]">{payment.date}</p>
                    </div>
                    <p className="text-lg font-bold text-[#1B3A6B]">₹{payment.amount}</p>
                    <span className="px-3 py-1 text-sm bg-[#DCFCE7] text-[#10B981] rounded-full">
                      {payment.status}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6 p-4 bg-surface-container-low rounded-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-[#191c1d]">Monthly Spending</p>
                    <p className="text-sm text-[#44474F]">Current plan: Premium (₹599/mo)</p>
                  </div>
                  <p className="text-2xl font-bold text-[#1B3A6B]">₹599</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
              <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Parental Controls</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                  <div>
                    <p className="font-medium text-[#191c1d]">Monthly Spending Limit</p>
                    <p className="text-sm text-[#44474F]">Control monthly spending on sessions</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-bold text-[#1B3A6B]">₹{spendingLimit}</span>
                    <input
                      type="range"
                      min="500"
                      max="10000"
                      step="500"
                      value={spendingLimit}
                      onChange={(e) => setSpendingLimit(Number(e.target.value))}
                      className="w-32"
                    />
                  </div>
                </div>
                <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                  <div>
                    <p className="font-medium text-[#191c1d]">Session Alerts</p>
                    <p className="text-sm text-[#44474F]">Get notified before each session</p>
                  </div>
                  <button
                    onClick={() => setSessionAlerts(!sessionAlerts)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      sessionAlerts ? 'bg-[#10B981]' : 'bg-[#C4C6D0]'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      sessionAlerts ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                  <div>
                    <p className="font-medium text-[#191c1d]">Weekly Progress Reports</p>
                    <p className="text-sm text-[#44474F]">Receive weekly progress via WhatsApp</p>
                  </div>
                  <button
                    onClick={() => setProgressReports(!progressReports)}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      progressReports ? 'bg-[#10B981]' : 'bg-[#C4C6D0]'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                      progressReports ? 'translate-x-6' : 'translate-x-0.5'
                    }`} />
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
              <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Notification Preferences</h2>
              <div className="space-y-3">
                {NOTIFICATIONS.map((notif) => (
                  <div key={notif.id} className="flex items-center gap-4 p-3 bg-surface-container-low rounded-xl">
                    <Bell className="text-[#44474F]" size={18} />
                    <div className="flex-1">
                      <p className="font-medium text-[#191c1d] text-sm">{notif.title}</p>
                      <p className="text-xs text-[#44474F]">{notif.message}</p>
                    </div>
                    <span className="text-xs text-[#44474F]">{notif.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
