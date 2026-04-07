'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  User, Bell, Lock, CreditCard, Globe, Moon, Sun,
  Volume2, Monitor, Smartphone, HelpCircle, ChevronRight,
  ChevronDown, Check, Camera, Mail, Phone, MapPin
} from 'lucide-react';

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Lock },
  { id: 'payments', label: 'Payments', icon: CreditCard },
  { id: 'appearance', label: 'Appearance', icon: Monitor },
  { id: 'language', label: 'Language', icon: Globe },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile');
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const languages = ['English', 'Marathi', 'Hindi'];

  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-surface-container-lowest border-b border-[#E5E7EB] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/dashboard/student" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
                <span className="text-white font-bold">EV</span>
              </div>
              <span className="font-bold text-[#1B3A6B]">EduVidya Pro</span>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/dashboard/student" className="text-[#44474F] hover:text-[#1B3A6B]">Dashboard</Link>
            <Link href="/help" className="text-[#44474F] hover:text-[#1B3A6B]">Help</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="text-3xl font-bold text-[#1B3A6B] mb-8">Settings</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <nav className="space-y-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-[#1B3A6B] text-white'
                      : 'text-[#44474F] hover:bg-surface-container-low'
                  }`}
                >
                  <tab.icon size={20} />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1">
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
                  <h2 className="text-lg font-semibold text-[#191c1d] mb-6">Profile Information</h2>
                  
                  <div className="flex items-center gap-6 mb-6">
                    <div className="relative">
                      <div className="w-24 h-24 rounded-full bg-[#1B3A6B] flex items-center justify-center text-white text-3xl font-bold">
                        RS
                      </div>
                      <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#904D00] rounded-full flex items-center justify-center text-white">
                        <Camera size={14} />
                      </button>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-[#191c1d]">Rahul Sharma</h3>
                      <p className="text-[#44474F]">Class 10 • CBSE</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#191c1d] mb-2">Full Name</label>
                      <input
                        type="text"
                        defaultValue="Rahul Sharma"
                        className="w-full px-4 py-3 border border-[#C4C6D0]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/20"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#191c1d] mb-2">Email</label>
                      <div className="flex items-center gap-2">
                        <Mail size={18} className="text-[#44474F]" />
                        <input
                          type="email"
                          defaultValue="rahul@example.com"
                          className="flex-1 px-4 py-3 border border-[#C4C6D0]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/20"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#191c1d] mb-2">Phone</label>
                      <div className="flex items-center gap-2">
                        <Phone size={18} className="text-[#44474F]" />
                        <input
                          type="tel"
                          defaultValue="9876543210"
                          className="flex-1 px-4 py-3 border border-[#C4C6D0]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/20"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#191c1d] mb-2">Location</label>
                      <div className="flex items-center gap-2">
                        <MapPin size={18} className="text-[#44474F]" />
                        <input
                          type="text"
                          defaultValue="Mumbai, Maharashtra"
                          className="flex-1 px-4 py-3 border border-[#C4C6D0]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/20"
                        />
                      </div>
                    </div>
                  </div>

                  <button className="mt-6 px-6 py-3 bg-[#904D00] text-white rounded-xl hover:bg-[#6e3900] transition-colors">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
                  <h2 className="text-lg font-semibold text-[#191c1d] mb-6">Notification Preferences</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                      <div>
                        <p className="font-medium text-[#191c1d]">Email Notifications</p>
                        <p className="text-sm text-[#44474F]">Receive updates via email</p>
                      </div>
                      <button
                        onClick={() => setEmailNotifications(!emailNotifications)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          emailNotifications ? 'bg-[#10B981]' : 'bg-[#C4C6D0]'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          emailNotifications ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                      <div>
                        <p className="font-medium text-[#191c1d]">Push Notifications</p>
                        <p className="text-sm text-[#44474F]">Receive push notifications on device</p>
                      </div>
                      <button
                        onClick={() => setPushNotifications(!pushNotifications)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          pushNotifications ? 'bg-[#10B981]' : 'bg-[#C4C6D0]'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          pushNotifications ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                      <div>
                        <p className="font-medium text-[#191c1d]">Weekly Progress Digest</p>
                        <p className="text-sm text-[#44474F]">Receive weekly progress report</p>
                      </div>
                      <button
                        onClick={() => setWeeklyDigest(!weeklyDigest)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          weeklyDigest ? 'bg-[#10B981]' : 'bg-[#C4C6D0]'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          weeklyDigest ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
                  <h2 className="text-lg font-semibold text-[#191c1d] mb-6">Security Settings</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                      <div>
                        <p className="font-medium text-[#191c1d]">Change Password</p>
                        <p className="text-sm text-[#44474F]">Update your account password</p>
                      </div>
                      <ChevronRight className="text-[#44474F]" size={20} />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                      <div>
                        <p className="font-medium text-[#191c1d]">Two-Factor Authentication</p>
                        <p className="text-sm text-[#44474F]">Add extra security to your account</p>
                      </div>
                      <span className="px-3 py-1 text-sm bg-[#DCFCE7] text-[#10B981] rounded-full">Enabled</span>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                      <div>
                        <p className="font-medium text-[#191c1d]">Active Sessions</p>
                        <p className="text-sm text-[#44474F]">Manage your active sessions</p>
                      </div>
                      <ChevronRight className="text-[#44474F]" size={20} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="space-y-6">
                <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
                  <h2 className="text-lg font-semibold text-[#191c1d] mb-6">Payment Methods</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-8 bg-[#1A1A1A] rounded flex items-center justify-center text-white text-xs font-bold">
                          VISA
                        </div>
                        <div>
                          <p className="font-medium text-[#191c1d]">•••• •••• •••• 4242</p>
                          <p className="text-sm text-[#44474F]">Expires 12/25</p>
                        </div>
                      </div>
                      <span className="px-3 py-1 text-sm bg-[#DCFCE7] text-[#10B981] rounded-full">Default</span>
                    </div>

                    <button className="w-full p-4 border-2 border-dashed border-[#C4C6D0] rounded-xl text-[#44474F] hover:border-[#1B3A6B] hover:text-[#1B3A6B] transition-colors">
                      + Add Payment Method
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
                  <h2 className="text-lg font-semibold text-[#191c1d] mb-6">Appearance Settings</h2>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-surface-container-low rounded-xl">
                      <div className="flex items-center gap-3">
                        {darkMode ? <Moon size={20} className="text-[#44474F]" /> : <Sun size={20} className="text-[#44474F]" />}
                        <div>
                          <p className="font-medium text-[#191c1d]">Dark Mode</p>
                          <p className="text-sm text-[#44474F]">Switch between light and dark theme</p>
                        </div>
                      </div>
                      <button
                        onClick={() => setDarkMode(!darkMode)}
                        className={`w-12 h-6 rounded-full transition-colors ${
                          darkMode ? 'bg-[#1B3A6B]' : 'bg-[#C4C6D0]'
                        }`}
                      >
                        <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                          darkMode ? 'translate-x-6' : 'translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'language' && (
              <div className="space-y-6">
                <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
                  <h2 className="text-lg font-semibold text-[#191c1d] mb-6">Language & Region</h2>
                  
                  <div className="space-y-3">
                    {languages.map((lang) => (
                      <button
                        key={lang}
                        onClick={() => setSelectedLanguage(lang)}
                        className={`w-full flex items-center justify-between p-4 rounded-xl transition-colors ${
                          selectedLanguage === lang
                            ? 'bg-[#1B3A6B] text-white'
                            : 'bg-surface-container-low text-[#191c1d] hover:bg-surface-container-high'
                        }`}
                      >
                        <span>{lang}</span>
                        {selectedLanguage === lang && <Check size={20} />}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
