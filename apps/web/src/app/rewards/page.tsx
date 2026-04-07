'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Gift, Star, Coins, ShoppingBag, Lock, CheckCircle, 
  ChevronRight, Crown, Zap, Coffee, Book, Headphones, Video, Award
} from 'lucide-react';

const REWARDS = [
  {
    id: '1',
    name: '1 Free Session',
    description: 'Get one free 1:1 tutoring session with any tutor',
    icon: '🎓',
    category: 'sessions',
    xpCost: 5000,
    stock: 10,
    featured: true,
  },
  {
    id: '2',
    name: 'Premium Badge',
    description: 'Exclusive badge displayed on your profile',
    icon: '⭐',
    category: 'badges',
    xpCost: 2000,
    stock: 50,
    featured: false,
  },
  {
    id: '3',
    name: 'Amazon Gift Card ₹100',
    description: 'Valid on Amazon.in',
    icon: '🎁',
    category: 'giftcards',
    xpCost: 10000,
    stock: 5,
    featured: true,
  },
  {
    id: '4',
    name: 'Study Materials',
    description: 'Access premium study materials for 1 month',
    icon: '📚',
    category: 'content',
    xpCost: 1500,
    stock: 100,
    featured: false,
  },
  {
    id: '5',
    name: 'Coffee Voucher',
    description: '₹50 off at Cafe Coffee Day',
    icon: '☕',
    category: 'food',
    xpCost: 800,
    stock: 25,
    featured: false,
  },
  {
    id: '6',
    name: 'Movie Ticket',
    description: '₹250 off on BookMyShow',
    icon: '🎬',
    category: 'entertainment',
    xpCost: 3000,
    stock: 15,
    featured: false,
  },
  {
    id: '7',
    name: 'Double XP Weekend',
    description: 'Earn 2x XP all weekend',
    icon: '⚡',
    category: 'boosters',
    xpCost: 2500,
    stock: 30,
    featured: false,
  },
  {
    id: '8',
    name: 'Headphones',
    description: 'Wireless headphones worth ₹2000',
    icon: '🎧',
    category: 'gadgets',
    xpCost: 25000,
    stock: 3,
    featured: true,
  },
  {
    id: '9',
    name: 'Certificate Frame',
    description: 'Custom certificate frame',
    icon: '🏆',
    category: 'badges',
    xpCost: 1200,
    stock: 50,
    featured: false,
  },
  {
    id: '10',
    name: 'Mobile Recharge ₹50',
    description: 'Instant mobile recharge',
    icon: '📱',
    category: 'giftcards',
    xpCost: 1800,
    stock: 20,
    featured: false,
  },
];

const CATEGORIES = [
  { id: 'all', name: 'All', icon: ShoppingBag },
  { id: 'sessions', name: 'Sessions', icon: Star },
  { id: 'giftcards', name: 'Gift Cards', icon: Gift },
  { id: 'badges', name: 'Badges', icon: Award },
  { id: 'content', name: 'Content', icon: Book },
  { id: 'boosters', name: 'Boosters', icon: Zap },
  { id: 'gadgets', name: 'Gadgets', icon: Headphones },
];

const USER_STATS = {
  xp: 4250,
  level: 12,
  streak: 7,
  xpToNextLevel: 2500,
  redeemed: [
    { id: '1', name: 'Study Materials', date: '2024-01-15', xpCost: 1500 },
    { id: '2', name: 'Coffee Voucher', date: '2024-02-01', xpCost: 800 },
  ],
};

export default function RewardsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showRedeemed, setShowRedeemed] = useState(false);

  const filteredRewards = REWARDS.filter((reward) => {
    const matchesCategory = selectedCategory === 'all' || reward.category === selectedCategory;
    return matchesCategory;
  });

  const canAfford = (cost: number) => USER_STATS.xp >= cost;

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
            <Link href="/achievements" className="text-[#44474F] hover:text-[#1B3A6B]">Achievements</Link>
            <Link href="/leaderboard" className="text-[#44474F] hover:text-[#1B3A6B]">Leaderboard</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">Rewards Store</h1>
          <p className="text-[#44474F]">Spend your XP on exciting rewards</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-[#904D00] to-[#6e3900] rounded-2xl p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Coins size={24} />
              <span className="text-lg font-semibold">My XP</span>
            </div>
            <p className="text-4xl font-bold">{USER_STATS.xp.toLocaleString()}</p>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Crown className="text-amber-500" size={24} />
              <span className="text-lg font-semibold text-[#191c1d]">Level</span>
            </div>
            <p className="text-4xl font-bold text-amber-500">{USER_STATS.level}</p>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="text-orange-500" size={24} />
              <span className="text-lg font-semibold text-[#191c1d]">Streak</span>
            </div>
            <p className="text-4xl font-bold text-orange-500">{USER_STATS.streak} days</p>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Crown className="text-[#1B3A6B]" size={24} />
              <span className="text-lg font-semibold text-[#191c1d]">Next Level</span>
            </div>
            <p className="text-2xl font-bold text-[#191c1d]">{USER_STATS.xpToNextLevel} XP</p>
            <p className="text-sm text-[#44474F]">to Level {USER_STATS.level + 1}</p>
          </div>
        </div>

        <div className="flex gap-2 flex-wrap mb-6">
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === category.id
                  ? 'bg-[#1B3A6B] text-white'
                  : 'bg-surface-container-low text-[#44474F] hover:bg-surface-container-high'
              }`}
            >
              <category.icon size={18} />
              {category.name}
            </button>
          ))}
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-[#191c1d] mb-4">Featured Rewards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {REWARDS.filter(r => r.featured).map((reward) => (
              <div
                key={reward.id}
                className={`relative rounded-2xl p-6 border-2 transition-all ${
                  canAfford(reward.xpCost)
                    ? 'border-[#904D00] bg-surface-container-lowest hover:shadow-lg'
                    : 'border-[#C4C6D0]/30 bg-surface-container-low opacity-60'
                }`}
              >
                {!canAfford(reward.xpCost) && (
                  <div className="absolute top-3 right-3">
                    <Lock size={16} className="text-[#44474F]" />
                  </div>
                )}
                <div className="text-5xl mb-4">{reward.icon}</div>
                <h3 className="font-semibold text-[#191c1d] mb-1">{reward.name}</h3>
                <p className="text-sm text-[#44474F] mb-3">{reward.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-lg font-bold ${
                    canAfford(reward.xpCost) ? 'text-[#904D00]' : 'text-[#44474F]'
                  }`}>
                    {reward.xpCost.toLocaleString()} XP
                  </span>
                  <span className="text-sm text-[#44474F]">{reward.stock} left</span>
                </div>
                <button
                  disabled={!canAfford(reward.xpCost)}
                  className={`w-full mt-4 py-3 rounded-xl font-medium transition-colors ${
                    canAfford(reward.xpCost)
                      ? 'bg-[#904D00] text-white hover:bg-[#6e3900]'
                      : 'bg-surface-container-high text-[#44474F] cursor-not-allowed'
                  }`}
                >
                  Redeem
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl font-semibold text-[#191c1d] mb-4">All Rewards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredRewards.filter(r => !r.featured).map((reward) => (
              <div
                key={reward.id}
                className={`relative rounded-xl p-4 border transition-all ${
                  canAfford(reward.xpCost)
                    ? 'border-[#E5E7EB] bg-surface-container-lowest hover:shadow-sm'
                    : 'border-[#C4C6D0]/30 bg-surface-container-low opacity-60'
                }`}
              >
                {!canAfford(reward.xpCost) && (
                  <div className="absolute top-2 right-2">
                    <Lock size={14} className="text-[#44474F]" />
                  </div>
                )}
                <div className="text-3xl mb-2">{reward.icon}</div>
                <h3 className="font-medium text-[#191c1d] mb-1">{reward.name}</h3>
                <p className="text-xs text-[#44474F] mb-2 line-clamp-2">{reward.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-bold ${
                    canAfford(reward.xpCost) ? 'text-[#904D00]' : 'text-[#44474F]'
                  }`}>
                    {reward.xpCost.toLocaleString()} XP
                  </span>
                  <span className="text-xs text-[#44474F]">{reward.stock} left</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-low rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-[#191c1d]">Your Redeemed Rewards</h2>
            <button
              onClick={() => setShowRedeemed(!showRedeemed)}
              className="text-[#1B3A6B] hover:underline"
            >
              {showRedeemed ? 'Hide' : 'Show'}
            </button>
          </div>
          {showRedeemed && USER_STATS.redeemed.length > 0 ? (
            <div className="space-y-3">
              {USER_STATS.redeemed.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-4 bg-surface-container-lowest rounded-xl"
                >
                  <div className="w-10 h-10 rounded-full bg-[#DCFCE7] flex items-center justify-center">
                    <CheckCircle className="text-[#10B981]" size={20} />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium text-[#191c1d]">{item.name}</h4>
                    <p className="text-sm text-[#44474F]">
                      {new Date(item.date).toLocaleDateString()}
                    </p>
                  </div>
                  <span className="text-[#44474F]">-{item.xpCost} XP</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[#44474F] text-center py-4">No rewards redeemed yet</p>
          )}
        </div>
      </main>
    </div>
  );
}
