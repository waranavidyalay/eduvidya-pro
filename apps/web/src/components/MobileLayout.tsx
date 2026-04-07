'use client';

import Link from 'next/link';
import { useState } from 'react';
import { 
  Home, BookOpen, Video, Users, Trophy, MessageCircle, 
  Settings, LogOut, ChevronRight, GraduationCap, Bell
} from 'lucide-react';

const DEMO_USER = {
  name: 'Rahul Sharma',
  email: 'student@demo.com',
  avatar: 'RS',
  xp: 24500,
  level: 12,
  streak: 15,
};

const MENU_ITEMS = [
  { icon: Home, label: 'Dashboard', href: '/dashboard/student' },
  { icon: BookOpen, label: 'My Courses', href: '/my-courses' },
  { icon: Video, label: 'Sessions', href: '/sessions' },
  { icon: Trophy, label: 'Tests & Quizzes', href: '/tests' },
  { icon: MessageCircle, label: 'Community', href: '/community' },
  { icon: Users, label: 'Tutors', href: '/tutors' },
  { icon: Bell, label: 'Notifications', href: '/notifications' },
  { icon: Settings, label: 'Help', href: '/help' },
];

export default function MobileLayout({ children }: { children: React.ReactNode }) {
  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <div className="min-h-screen bg-surface pb-20 md:pb-0">
      {/* Mobile Header */}
      <header className="md:hidden bg-white border-b border-[#C4C6D0]/20 sticky top-0 z-50 px-4 py-3">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <GraduationCap className="w-8 h-8 text-[#1B3A6B]" />
            <span className="text-lg font-bold text-[#1B3A6B]">EduVidya</span>
          </Link>
          <div className="flex items-center gap-3">
            <button className="p-2 relative">
              <Bell className="w-5 h-5 text-[#44474F]" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-[#BA1A1A] rounded-full"></span>
            </button>
            <button 
              onClick={() => setShowDrawer(!showDrawer)}
              className="w-10 h-10 bg-[#1B3A6B] rounded-full flex items-center justify-center text-white font-semibold"
            >
              {DEMO_USER.avatar}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Content */}
      <main className="md:hidden px-4 py-4">
        {children}
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#C4C6D0]/20 px-2 py-2 flex justify-around z-40">
        <Link href="/dashboard/student" className="flex flex-col items-center p-2 text-[#44474F]">
          <Home className="w-6 h-6" />
          <span className="text-xs mt-1">Home</span>
        </Link>
        <Link href="/courses" className="flex flex-col items-center p-2 text-[#44474F]">
          <BookOpen className="w-6 h-6" />
          <span className="text-xs mt-1">Courses</span>
        </Link>
        <Link href="/vidyabot" className="flex flex-col items-center p-2 -mt-6">
          <div className="w-14 h-14 bg-[#904D00] rounded-full flex items-center justify-center shadow-lg">
            <span className="text-2xl">🤖</span>
          </div>
        </Link>
        <Link href="/tests" className="flex flex-col items-center p-2 text-[#44474F]">
          <Trophy className="w-6 h-6" />
          <span className="text-xs mt-1">Tests</span>
        </Link>
        <Link href="/community" className="flex flex-col items-center p-2 text-[#44474F]">
          <MessageCircle className="w-6 h-6" />
          <span className="text-xs mt-1">Community</span>
        </Link>
      </nav>

      {/* Side Drawer */}
      {showDrawer && (
        <div className="fixed inset-0 z-50">
          <div 
            className="absolute inset-0 bg-black/50"
            onClick={() => setShowDrawer(false)}
          />
          <div className="absolute right-0 top-0 bottom-0 w-80 bg-white shadow-lg p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-[#1B3A6B] rounded-full flex items-center justify-center text-white text-xl font-bold">
                {DEMO_USER.avatar}
              </div>
              <div>
                <p className="font-semibold text-[#1B3A6B]">{DEMO_USER.name}</p>
                <p className="text-sm text-[#44474F]">{DEMO_USER.email}</p>
              </div>
            </div>

            <div className="flex gap-4 mb-6 p-3 bg-surface-container-low rounded-lg">
              <div className="text-center">
                <p className="text-lg font-bold text-[#1B3A6B]">Lvl {DEMO_USER.level}</p>
                <p className="text-xs text-[#44474F]">{DEMO_USER.xp.toLocaleString()} XP</p>
              </div>
              <div className="w-px bg-[#C4C6D0]/20" />
              <div className="text-center">
                <p className="text-lg font-bold text-[#904D00]">🔥 {DEMO_USER.streak}</p>
                <p className="text-xs text-[#44474F]">Day Streak</p>
              </div>
            </div>

            <div className="space-y-1">
              {MENU_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-container-high text-[#44474F] hover:text-[#1B3A6B]"
                  onClick={() => setShowDrawer(false)}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="flex-1">{item.label}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-[#C4C6D0]/20 space-y-1">
              <Link 
                href="/profile"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-surface-container-high text-[#44474F]"
                onClick={() => setShowDrawer(false)}
              >
                <Settings className="w-5 h-5" />
                <span className="flex-1">Settings</span>
              </Link>
              <button className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#FEE2E2] text-[#BA1A1A] w-full">
                <LogOut className="w-5 h-5" />
                <span className="flex-1">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Desktop Layout */}
      <div className="hidden md:block">
        {children}
      </div>
    </div>
  );
}