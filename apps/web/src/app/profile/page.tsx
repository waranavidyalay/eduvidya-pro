'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  User, Camera, Mail, Phone, MapPin, BookOpen, 
  Award, Settings, Bell, Shield, CreditCard, LogOut,
  GraduationCap, ChevronRight, Check
} from 'lucide-react';

const DEMO_USER = {
  name: 'Rahul Sharma',
  email: 'student@demo.com',
  phone: '+91 9876543210',
  avatar: 'RS',
  role: 'Student',
  board: 'CBSE',
  grade: 'Class 10',
  language: 'English',
  streak: 15,
  xp: 24500,
  level: 12,
  joinedDate: 'January 2025',
};

const ACHIEVEMENTS = [
  { id: '1', name: 'Fast Learner', icon: '⚡', earned: true },
  { id: '2', name: 'Streak Master', icon: '🔥', earned: true },
  { id: '3', name: 'Quiz Winner', icon: '🏆', earned: true },
  { id: '4', name: 'Top 100', icon: '🥇', earned: false },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('profile');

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
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-surface-container-high rounded-lg">
                <Bell className="w-5 h-5 text-[#44474F]" />
              </button>
              <Link href="/dashboard/student" className="text-[#1B3A6B] font-medium hover:underline">
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6 mb-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 bg-[#1B3A6B] rounded-full flex items-center justify-center text-3xl text-white font-bold">
                {DEMO_USER.avatar}
              </div>
              <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#904D00] rounded-full flex items-center justify-center text-white">
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-2xl font-bold text-[#1B3A6B]">{DEMO_USER.name}</h1>
              <p className="text-[#44474F]">{DEMO_USER.role} • {DEMO_USER.board} • {DEMO_USER.grade}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
                <div className="flex items-center gap-2 px-3 py-1 bg-[#E8F4FD] rounded-full">
                  <span className="text-[#1B3A6B] font-semibold">Level {DEMO_USER.level}</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-[#FFF4E6] rounded-full">
                  <span className="text-[#904D00] font-semibold">🔥 {DEMO_USER.streak} Day Streak</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1 bg-[#E8FFE8] rounded-full">
                  <span className="text-[#10B981] font-semibold">⭐ {DEMO_USER.xp.toLocaleString()} XP</span>
                </div>
              </div>
            </div>
            <button className="p-3 hover:bg-surface-container-high rounded-lg">
              <Settings className="w-5 h-5 text-[#44474F]" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto">
          {[
            { id: 'profile', label: 'Profile', icon: User },
            { id: 'achievements', label: 'Achievements', icon: Award },
            { id: 'notifications', label: 'Notifications', icon: Bell },
            { id: 'security', label: 'Security', icon: Shield },
            { id: 'billing', label: 'Billing', icon: CreditCard },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                activeTab === tab.id 
                  ? 'bg-[#1B3A6B] text-white' 
                  : 'bg-white text-[#44474F] hover:bg-surface-container-high'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B]">Personal Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#44474F] mb-2">Full Name</label>
                  <input 
                    type="text" 
                    defaultValue={DEMO_USER.name}
                    className="w-full px-4 py-3 rounded-lg border border-[#C4C6D0]/20 bg-surface-container-low"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#44474F] mb-2">Email</label>
                  <input 
                    type="email" 
                    defaultValue={DEMO_USER.email}
                    className="w-full px-4 py-3 rounded-lg border border-[#C4C6D0]/20 bg-surface-container-low"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#44474F] mb-2">Phone</label>
                  <input 
                    type="tel" 
                    defaultValue={DEMO_USER.phone}
                    className="w-full px-4 py-3 rounded-lg border border-[#C4C6D0]/20 bg-surface-container-low"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#44474F] mb-2">Language</label>
                  <select 
                    defaultValue={DEMO_USER.language}
                    className="w-full px-4 py-3 rounded-lg border border-[#C4C6D0]/20 bg-surface-container-low"
                  >
                    <option>English</option>
                    <option>Marathi</option>
                    <option>Hindi</option>
                  </select>
                </div>
              </div>
              <button className="px-6 py-2 bg-[#904D00] text-white rounded-lg font-medium hover:bg-[#6e3900]">
                Save Changes
              </button>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div>
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-6">Your Achievements</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {ACHIEVEMENTS.map((achievement) => (
                  <div 
                    key={achievement.id}
                    className={`p-4 rounded-xl text-center ${
                      achievement.earned 
                        ? 'bg-[#FFF4E6] border border-[#904D00]/20' 
                        : 'bg-surface-container-low opacity-50'
                    }`}
                  >
                    <span className="text-4xl block mb-2">{achievement.icon}</span>
                    <p className="font-medium text-[#191c1d]">{achievement.name}</p>
                    {achievement.earned ? (
                      <span className="text-xs text-[#10B981] flex items-center justify-center gap-1 mt-2">
                        <Check className="w-3 h-3" /> Earned
                      </span>
                    ) : (
                      <span className="text-xs text-[#44474F]">Locked</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-[#1B3A6B]">Notification Preferences</h2>
              {[
                { label: 'Session Reminders', desc: 'Get notified before scheduled sessions', enabled: true },
                { label: 'Achievement Alerts', desc: 'When you earn badges or level up', enabled: true },
                { label: 'Weekly Progress Report', desc: 'Summary of your weekly learning', enabled: true },
                { label: 'New Content Available', desc: 'When new courses or tests are added', enabled: false },
                { label: 'Promotional Offers', desc: 'Discounts and special offers', enabled: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg">
                  <div>
                    <p className="font-medium text-[#191c1d]">{item.label}</p>
                    <p className="text-sm text-[#44474F]">{item.desc}</p>
                  </div>
                  <button className={`w-12 h-6 rounded-full transition-colors ${item.enabled ? 'bg-[#904D00]' : 'bg-gray-300'}`}>
                    <span className={`block w-5 h-5 bg-white rounded-full shadow transition-transform ${item.enabled ? 'translate-x-6' : 'translate-x-0.5'}`} />
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B]">Security Settings</h2>
              <div className="space-y-4">
                <button className="w-full flex items-center justify-between p-4 bg-surface-container-low rounded-lg hover:bg-surface-container-high">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-[#1B3A6B]" />
                    <span className="font-medium text-[#191c1d]">Change Password</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#44474F]" />
                </button>
                <button className="w-full flex items-center justify-between p-4 bg-surface-container-low rounded-lg hover:bg-surface-container-high">
                  <div className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-[#1B3A6B]" />
                    <span className="font-medium text-[#191c1d]">Two-Factor Authentication</span>
                  </div>
                  <span className="text-sm text-[#10B981]">Enabled</span>
                </button>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 text-[#BA1A1A] border border-[#BA1A1A] rounded-lg hover:bg-[#FEE2E2]">
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          )}

          {activeTab === 'billing' && (
            <div className="space-y-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B]">Billing & Subscription</h2>
              <div className="p-4 bg-[#FFF4E6] rounded-lg border border-[#904D00]/20">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-[#1B3A6B]">Premium Plan</p>
                    <p className="text-sm text-[#44474F]">₹599/month • Next billing: April 15, 2026</p>
                  </div>
                  <button className="px-4 py-2 border border-[#904D00] text-[#904D00] rounded-lg font-medium">
                    Manage
                  </button>
                </div>
              </div>
              <button className="w-full flex items-center justify-between p-4 bg-surface-container-low rounded-lg hover:bg-surface-container-high">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-[#1B3A6B]" />
                  <span className="font-medium text-[#191c1d]">Payment Methods</span>
                </div>
                <ChevronRight className="w-5 h-5 text-[#44474F]" />
              </button>
              <button className="w-full flex items-center justify-between p-4 bg-surface-container-low rounded-lg hover:bg-surface-container-high">
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-[#1B3A6B]" />
                  <span className="font-medium text-[#191c1d]">Billing History</span>
                </div>
                <ChevronRight className="w-5 h-5 text-[#44474F]" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}