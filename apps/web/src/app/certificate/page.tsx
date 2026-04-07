'use client';

import { useState } from 'react';
import { 
  Award, Download, Calendar, Clock, CheckCircle, 
  Share2, Gift, Star, BookOpen, Users
} from 'lucide-react';

interface Certificate {
  id: string;
  title: string;
  description: string;
  issuedDate: string;
  course: string;
  score?: number;
  status: 'available' | 'earned';
  icon: string;
}

const certificates: Certificate[] = [
  { id: '1', title: 'Mathematics Master', description: 'Completed all Mathematics chapters with 90%+ score', issuedDate: '2024-01-15', course: 'Mathematics Class 10', score: 95, status: 'earned', icon: '📐' },
  { id: '2', title: 'Physics Pioneer', description: 'Excelled in Physics with outstanding performance', issuedDate: '2024-01-10', course: 'Physics Class 10', score: 88, status: 'earned', icon: '⚛️' },
  { id: '3', title: 'Chemistry Champion', description: 'Completed all Chemistry modules', issuedDate: '', course: 'Chemistry Class 10', status: 'available', icon: '🧪' },
  { id: '4', title: 'Biology Expert', description: 'Mastered all Biology topics', issuedDate: '', course: 'Biology Class 10', status: 'available', icon: '🧬' },
  { id: '5', title: 'Weekly Warrior', description: '7-day learning streak achieved', issuedDate: '2024-01-12', course: 'General', status: 'earned', icon: '🔥' },
  { id: '6', title: 'Test Topper', description: 'Scored 100% in any mock test', issuedDate: '2024-01-08', course: 'General', score: 100, status: 'earned', icon: '🎯' },
];

const tiers = [
  { name: 'Bronze', min: 0, color: 'bg-amber-700', icon: '🥉' },
  { name: 'Silver', min: 500, color: 'bg-gray-400', icon: '🥈' },
  { name: 'Gold', min: 1500, color: 'bg-yellow-500', icon: '🥇' },
  { name: 'Platinum', min: 5000, color: 'bg-cyan-400', icon: '💎' },
];

export default function CertificatePage() {
  const [activeTab, setActiveTab] = useState<'earned' | 'available'>('earned');
  const totalXp = 2450;
  const currentTier = tiers.slice(-1).find(t => totalXp >= t.min) || tiers[0];
  const nextTier = tiers[tiers.indexOf(currentTier) + 1];
  const xpToNext = nextTier ? nextTier.min - totalXp : 0;

  const earnedCerts = certificates.filter(c => c.status === 'earned');
  const availableCerts = certificates.filter(c => c.status === 'available');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Certificates & Achievements</h1>
          <p className="text-slate-400">Earn certificates and track your accomplishments</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${currentTier.color}`}>
                <span className="text-xl">{currentTier.icon}</span>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{currentTier.name}</p>
                <p className="text-sm text-slate-400">Current Tier</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Award className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{earnedCerts.length}</p>
                <p className="text-sm text-slate-400">Certificates Earned</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{totalXp.toLocaleString()}</p>
                <p className="text-sm text-slate-400">Total XP</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Gift className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{availableCerts.length}</p>
                <p className="text-sm text-slate-400">Available</p>
              </div>
            </div>
          </div>
        </div>

        {nextTier && (
          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700 p-4 mb-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Progress to {nextTier.name}</p>
                <p className="text-lg font-semibold text-white">{xpToNext.toLocaleString()} XP needed</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">{currentTier.icon}</span>
                <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${((totalXp - currentTier.min) / (nextTier.min - currentTier.min)) * 100}%` }}></div>
                </div>
                <span className="text-2xl">{nextTier.icon}</span>
              </div>
            </div>
          </div>
        )}

        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700">
          <div className="flex border-b border-slate-700">
            <button
              onClick={() => setActiveTab('earned')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'earned'
                  ? 'text-purple-400 border-b-2 border-purple-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Earned ({earnedCerts.length})
            </button>
            <button
              onClick={() => setActiveTab('available')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'available'
                  ? 'text-purple-400 border-b-2 border-purple-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Available ({availableCerts.length})
            </button>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(activeTab === 'earned' ? earnedCerts : availableCerts).map(cert => (
                <div key={cert.id} className={`rounded-xl p-4 border ${cert.status === 'earned' ? 'bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/30' : 'bg-slate-900/50 border-slate-700'}`}>
                  <div className="flex items-start justify-between mb-3">
                    <span className="text-3xl">{cert.icon}</span>
                    {cert.status === 'earned' && <CheckCircle className="w-5 h-5 text-green-400" />}
                  </div>
                  <h3 className="font-semibold text-white mb-1">{cert.title}</h3>
                  <p className="text-sm text-slate-400 mb-2">{cert.description}</p>
                  <p className="text-xs text-slate-500 mb-3">{cert.course}</p>
                  {cert.status === 'earned' ? (
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400">{cert.issuedDate}</span>
                      <div className="flex gap-2">
                        <button className="p-2 text-slate-400 hover:text-white">
                          <Share2 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-slate-400 hover:text-white">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center pt-2">
                      <span className="text-xs text-purple-400">Keep learning to earn!</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
