'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Trophy, Star, Lock, CheckCircle, Flame, Zap, Target, 
  Award, Crown, Medal, Shield, Gift, ChevronRight, Sparkles
} from 'lucide-react';

const ACHIEVEMENTS = [
  {
    id: 'first-session',
    name: 'First Session',
    description: 'Complete your first tutoring session',
    icon: '🎓',
    category: 'sessions',
    xp: 100,
    earned: true,
    earnedDate: '2024-01-15',
  },
  {
    id: 'week-streak',
    name: '7-Day Streak',
    description: 'Learn for 7 days in a row',
    icon: '🔥',
    category: 'streak',
    xp: 200,
    earned: true,
    earnedDate: '2024-01-22',
  },
  {
    id: 'fast-learner',
    name: 'Fast Learner',
    description: 'Complete 5 lessons in a single day',
    icon: '⚡',
    category: 'learning',
    xp: 150,
    earned: true,
    earnedDate: '2024-01-20',
  },
  {
    id: 'quiz-master',
    name: 'Quiz Master',
    description: 'Score 100% on 10 quizzes',
    icon: '🏆',
    category: 'quiz',
    xp: 300,
    earned: true,
    earnedDate: '2024-02-01',
  },
  {
    id: 'math-wizard',
    name: 'Math Wizard',
    description: 'Complete all Math lessons in a chapter',
    icon: '🔢',
    category: 'subject',
    xp: 250,
    earned: true,
    earnedDate: '2024-02-10',
  },
  {
    id: 'perfect-month',
    name: 'Perfect Month',
    description: 'Maintain 30-day learning streak',
    icon: '👑',
    category: 'streak',
    xp: 500,
    earned: true,
    earnedDate: '2024-02-15',
  },
  {
    id: 'top-student',
    name: 'Top Student',
    description: 'Reach #1 on the weekly leaderboard',
    icon: '🥇',
    category: 'ranking',
    xp: 1000,
    earned: false,
  },
  {
    id: 'helpful-hand',
    name: 'Helpful Hand',
    description: 'Answer 10 questions in the community',
    icon: '💬',
    category: 'community',
    xp: 200,
    earned: false,
  },
  {
    id: 'early-bird',
    name: 'Early Bird',
    description: 'Join 5 sessions before 8 AM',
    icon: '🌅',
    category: 'sessions',
    xp: 150,
    earned: false,
  },
  {
    id: 'night-owl',
    name: 'Night Owl',
    description: 'Study for 2 hours after midnight',
    icon: '🦉',
    category: 'sessions',
    xp: 150,
    earned: false,
  },
  {
    id: 'homework-hero',
    name: 'Homework Hero',
    description: 'Complete all assignments in a week',
    icon: '📚',
    category: 'learning',
    xp: 250,
    earned: false,
  },
  {
    id: 'social-butterfly',
    name: 'Social Butterfly',
    description: 'Attend 10 group sessions',
    icon: '🦋',
    category: 'sessions',
    xp: 200,
    earned: false,
  },
];

const CATEGORIES = [
  { id: 'all', name: 'All', icon: Trophy },
  { id: 'sessions', name: 'Sessions', icon: Star },
  { id: 'streak', name: 'Streaks', icon: Flame },
  { id: 'learning', name: 'Learning', icon: Zap },
  { id: 'quiz', name: 'Quizzes', icon: Target },
  { id: 'ranking', name: 'Ranking', icon: Crown },
  { id: 'community', name: 'Community', icon: Award },
  { id: 'subject', name: 'Subjects', icon: Shield },
];

export default function AchievementsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showEarned, setShowEarned] = useState(true);

  const filteredAchievements = ACHIEVEMENTS.filter((achievement) => {
    const matchesCategory = selectedCategory === 'all' || achievement.category === selectedCategory;
    const matchesEarned = showEarned || !achievement.earned;
    return matchesCategory && matchesEarned;
  });

  const earnedCount = ACHIEVEMENTS.filter((a) => a.earned).length;
  const totalXp = ACHIEVEMENTS.filter((a) => a.earned).reduce((sum, a) => sum + a.xp, 0);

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
            <Link href="/leaderboard" className="text-[#44474F] hover:text-[#1B3A6B]">Leaderboard</Link>
            <Link href="/vidyabot" className="text-[#44474F] hover:text-[#1B3A6B]">VidyaBot</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">Achievements</h1>
          <p className="text-[#44474F]">Earn badges and XP by completing challenges</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-[#904D00] to-[#6e3900] rounded-2xl p-6 text-white">
            <div className="flex items-center gap-3 mb-2">
              <Trophy size={24} />
              <span className="text-lg font-semibold">Earned</span>
            </div>
            <p className="text-4xl font-bold">{earnedCount}/{ACHIEVEMENTS.length}</p>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles className="text-[#904D00]" size={24} />
              <span className="text-lg font-semibold text-[#191c1d]">Total XP</span>
            </div>
            <p className="text-4xl font-bold text-[#904D00]">{totalXp.toLocaleString()}</p>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Flame className="text-orange-500" size={24} />
              <span className="text-lg font-semibold text-[#191c1d]">Current Streak</span>
            </div>
            <p className="text-4xl font-bold text-orange-500">7 days</p>
          </div>
          <div className="bg-surface-container-low rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <Medal className="text-amber-500" size={24} />
              <span className="text-lg font-semibold text-[#191c1d]">Next Badge</span>
            </div>
            <p className="text-xl font-bold text-[#191c1d]">Top Student</p>
            <p className="text-sm text-[#44474F]">500 XP to go</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex gap-2 flex-wrap">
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
          <div className="flex items-center gap-2 ml-auto">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showEarned}
                onChange={(e) => setShowEarned(e.target.checked)}
                className="w-4 h-4 rounded border-[#C4C6D0] text-[#1B3A6B] focus:ring-[#1B3A6B]"
              />
              <span className="text-[#44474F]">Show earned only</span>
            </label>
          </div>
        </div>

        {filteredAchievements.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAchievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`relative rounded-2xl p-6 border transition-all ${
                  achievement.earned
                    ? 'bg-surface-container-lowest border-[#10B981]/30 shadow-sm'
                    : 'bg-surface-container-low border-[#C4C6D0]/30 opacity-75'
                }`}
              >
                {achievement.earned && (
                  <div className="absolute top-3 right-3 w-6 h-6 bg-[#10B981] rounded-full flex items-center justify-center">
                    <CheckCircle size={14} className="text-white" />
                  </div>
                )}
                {!achievement.earned && (
                  <div className="absolute top-3 right-3">
                    <Lock size={16} className="text-[#44474F]" />
                  </div>
                )}

                <div className="text-5xl mb-4">{achievement.icon}</div>
                <h3 className="font-semibold text-[#191c1d] mb-1">{achievement.name}</h3>
                <p className="text-sm text-[#44474F] mb-3">{achievement.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    achievement.earned ? 'bg-[#10B981]/10 text-[#10B981]' : 'bg-[#C4C6D0]/20 text-[#44474F]'
                  }`}>
                    +{achievement.xp} XP
                  </span>
                  {achievement.earned && achievement.earnedDate && (
                    <span className="text-xs text-[#44474F]">
                      {new Date(achievement.earnedDate).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Trophy className="mx-auto mb-4 text-[#44474F]" size={48} />
            <h3 className="text-xl font-semibold text-[#191c1d] mb-2">No achievements found</h3>
            <p className="text-[#44474F]">Try adjusting your filters</p>
          </div>
        )}

        <div className="mt-12 bg-surface-container-low rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-[#191c1d] mb-4">How to Earn More</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-start gap-3 p-4 bg-surface-container-lowest rounded-xl">
              <div className="w-10 h-10 rounded-full bg-[#D7E2FF] flex items-center justify-center flex-shrink-0">
                <Star className="text-[#1B3A6B]" size={20} />
              </div>
              <div>
                <h4 className="font-medium text-[#191c1d]">Complete Sessions</h4>
                <p className="text-sm text-[#44474F]">Earn XP for every tutoring session you attend</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-surface-container-lowest rounded-xl">
              <div className="w-10 h-10 rounded-full bg-[#FEF3C7] flex items-center justify-center flex-shrink-0">
                <Flame className="text-[#D97706]" size={20} />
              </div>
              <div>
                <h4 className="font-medium text-[#191c1d]">Keep Your Streak</h4>
                <p className="text-sm text-[#44474F]">Learn every day to build and maintain streaks</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-surface-container-lowest rounded-xl">
              <div className="w-10 h-10 rounded-full bg-[#DCFCE7] flex items-center justify-center flex-shrink-0">
                <Target className="text-[#10B981]" size={20} />
              </div>
              <div>
                <h4 className="font-medium text-[#191c1d]">Ace Your Tests</h4>
                <p className="text-sm text-[#44474F]">High scores on quizzes earn bonus XP</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
