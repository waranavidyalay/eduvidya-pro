'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Gift, Users, Share2, Copy, Check, ChevronRight,
  Wallet, CreditCard, IndianRupee, Zap, Award, Crown
} from 'lucide-react';

const REFERRAL_STATS = {
  totalReferrals: 12,
  pendingReferrals: 3,
  earned: 2500,
  pending: 450,
  referralCode: 'EDUVIDYA12',
  shareUrl: 'https://eduvidyapro.com/register?ref=EDUVIDYA12',
};

const REFERRALS = [
  { id: '1', name: 'Amit Sharma', email: 'amit@example.com', date: 'Mar 20, 2024', status: 'completed', reward: 250 },
  { id: '2', name: 'Priya Patel', email: 'priya@example.com', date: 'Mar 18, 2024', status: 'completed', reward: 250 },
  { id: '3', name: 'Rahul Desai', email: 'rahul@example.com', date: 'Mar 15, 2024', status: 'pending', reward: 0 },
  { id: '4', name: 'Sarah Johnson', email: 'sarah@example.com', date: 'Mar 10, 2024', status: 'completed', reward: 250 },
  { id: '5', name: 'Vikram Singh', email: 'vikram@example.com', date: 'Mar 5, 2024', status: 'completed', reward: 250 },
];

const REWARDS = [
  { referrals: 1, reward: '250 XP', bonus: 'None' },
  { referrals: 3, reward: '750 XP', bonus: '+100 Bonus XP' },
  { referrals: 5, reward: '1500 XP', bonus: '+500 Bonus XP' },
  { referrals: 10, reward: '3000 XP', bonus: '+Free Session' },
  { referrals: 25, reward: '7500 XP', bonus: '+Premium Month' },
];

export default function ReferralPage() {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const handleCopy = () => {
    navigator.clipboard.writeText(REFERRAL_STATS.referralCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareUrl = () => {
    navigator.clipboard.writeText(REFERRAL_STATS.shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
            <Link href="/rewards" className="text-[#44474F] hover:text-[#1B3A6B]">Rewards</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Gift className="text-[#904D00]" size={32} />
          <div>
            <h1 className="text-3xl font-bold text-[#1B3A6B]">Refer & Earn</h1>
            <p className="text-[#44474F]">Invite friends and earn rewards</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-[#904D00] to-[#6e3900] rounded-2xl p-6 text-white">
            <Users size={24} className="mb-2" />
            <p className="text-4xl font-bold mb-1">{REFERRAL_STATS.totalReferrals}</p>
            <p className="text-white/80">Total Referrals</p>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Check className="text-[#10B981]" size={24} />
              <span className="text-[#191c1d] font-semibold">Completed</span>
            </div>
            <p className="text-3xl font-bold text-[#10B981]">{REFERRAL_STATS.totalReferrals - REFERRAL_STATS.pendingReferrals}</p>
            <p className="text-sm text-[#44474F]">Successful referrals</p>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <IndianRupee className="text-[#1B3A6B]" size={24} />
              <span className="text-[#191c1d] font-semibold">Earned</span>
            </div>
            <p className="text-3xl font-bold text-[#1B3A6B]">₹{REFERRAL_STATS.earned}</p>
            <p className="text-sm text-[#44474F]">Total earned</p>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Wallet className="text-amber-500" size={24} />
              <span className="text-[#191c1d] font-semibold">Pending</span>
            </div>
            <p className="text-3xl font-bold text-amber-500">₹{REFERRAL_STATS.pending}</p>
            <p className="text-sm text-[#44474F]">Awaiting completion</p>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB] mb-8">
          <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Share Your Referral Code</h2>
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 bg-surface-container-low rounded-xl p-4">
              <p className="text-sm text-[#44474F] mb-1">Your Referral Code</p>
              <div className="flex items-center gap-3">
                <code className="text-2xl font-bold text-[#1B3A6B]">{REFERRAL_STATS.referralCode}</code>
                <button
                  onClick={handleCopy}
                  className="p-2 bg-[#1B3A6B] text-white rounded-lg hover:bg-[#002452] transition-colors"
                >
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
            </div>
            <div className="flex-1 bg-surface-container-low rounded-xl p-4">
              <p className="text-sm text-[#44474F] mb-1">Share Link</p>
              <div className="flex items-center gap-3">
                <input
                  type="text"
                  value={REFERRAL_STATS.shareUrl}
                  readOnly
                  className="flex-1 px-3 py-2 border border-[#C4C6D0]/30 rounded-lg bg-surface-container-high text-sm"
                />
                <button
                  onClick={handleShareUrl}
                  className="px-4 py-2 bg-[#904D00] text-white rounded-lg hover:bg-[#6e3900] transition-colors flex items-center gap-2"
                >
                  <Share2 size={18} />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-semibold text-[#191c1d] mb-4">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-surface-container-low rounded-xl p-4 text-center">
              <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-[#1B3A6B]">1</span>
              </div>
              <h3 className="font-medium text-[#191c1d] mb-1">Share Your Code</h3>
              <p className="text-sm text-[#44474F]">Share your referral code or link with friends</p>
            </div>
            <div className="bg-surface-container-low rounded-xl p-4 text-center">
              <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-[#1B3A6B]">2</span>
              </div>
              <h3 className="font-medium text-[#191c1d] mb-1">Friend Signs Up</h3>
              <p className="text-sm text-[#44474F]">Your friend creates an account using your code</p>
            </div>
            <div className="bg-surface-container-low rounded-xl p-4 text-center">
              <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-[#1B3A6B]">3</span>
              </div>
              <h3 className="font-medium text-[#191c1d] mb-1">Both Earn Rewards</h3>
              <p className="text-sm text-[#44474F]">You earn ₹250 when they complete their first session</p>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Milestone Rewards</h2>
          <div className="bg-surface-container-low rounded-xl overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Referrals</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Reward</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Bonus</th>
                </tr>
              </thead>
              <tbody>
                {REWARDS.map((reward) => (
                  <tr key={reward.referrals} className="border-t border-[#E5E7EB]">
                    <td className="py-3 px-4 font-medium text-[#191c1d]">{reward.referrals}</td>
                    <td className="py-3 px-4 text-[#1B3A6B]">{reward.reward}</td>
                    <td className="py-3 px-4 text-[#10B981]">{reward.bonus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Your Referrals</h2>
          <div className="bg-surface-container-lowest rounded-xl border border-[#E5E7EB] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Friend</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Status</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#44474F]">Reward</th>
                </tr>
              </thead>
              <tbody>
                {REFERRALS.map((referral) => (
                  <tr key={referral.id} className="border-t border-[#E5E7EB]">
                    <td className="py-3 px-4">
                      <p className="font-medium text-[#191c1d]">{referral.name}</p>
                      <p className="text-sm text-[#44474F]">{referral.email}</p>
                    </td>
                    <td className="py-3 px-4 text-[#44474F]">{referral.date}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                        referral.status === 'completed' 
                          ? 'bg-[#DCFCE7] text-[#10B981]' 
                          : 'bg-[#FEF3C7] text-[#D97706]'
                      }`}>
                        {referral.status === 'completed' ? 'Completed' : 'Pending'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      {referral.status === 'completed' ? (
                        <span className="text-[#10B981] font-medium">₹{referral.reward}</span>
                      ) : (
                        <span className="text-[#44474F]">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
