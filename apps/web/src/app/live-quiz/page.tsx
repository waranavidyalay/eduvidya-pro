'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Play, Clock, Trophy, Users, Zap, ChevronRight, CheckCircle,
  XCircle, Timer, Award, Crown, Medal
} from 'lucide-react';

const QUIZ_CATEGORIES = [
  { id: 'math', name: 'Mathematics', icon: '🧮', color: 'bg-[#904D00]', quizzes: 45 },
  { id: 'physics', name: 'Physics', icon: '⚛️', color: 'bg-[#1B3A6B]', quizzes: 38 },
  { id: 'chemistry', name: 'Chemistry', icon: '🧪', color: 'bg-[#10B981]', quizzes: 32 },
  { id: 'biology', name: 'Biology', icon: '🧬', color: 'bg-[#7C3AED]', quizzes: 28 },
  { id: 'english', name: 'English', icon: '📖', color: 'bg-[#EA580C]', quizzes: 20 },
];

const LIVE_QUIZZES = [
  {
    id: '1',
    title: 'Quick Math Challenge',
    category: 'Mathematics',
    participants: 156,
    prize: '500 XP',
    duration: '5 min',
    difficulty: 'easy',
    startsIn: 'Starting now',
  },
  {
    id: '2',
    title: 'Physics Olympiad',
    category: 'Physics',
    participants: 89,
    prize: '1000 XP',
    duration: '15 min',
    difficulty: 'hard',
    startsIn: 'In 30 min',
  },
  {
    id: '3',
    title: 'Chemistry Quiz',
    category: 'Chemistry',
    participants: 234,
    prize: '750 XP',
    duration: '10 min',
    difficulty: 'medium',
    startsIn: 'In 1 hour',
  },
];

const PAST_QUIZZES = [
  { id: '1', title: 'Algebra Master', date: 'Today', score: '8/10', rank: 12, xp: 400 },
  { id: '2', title: 'Weekly Science', date: 'Yesterday', score: '9/10', rank: 5, xp: 600 },
  { id: '3', title: 'Speed Math', date: 'Mar 25', score: '7/10', rank: 28, xp: 300 },
];

export default function LiveQuizPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showLive, setShowLive] = useState(false);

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
            <Link href="/tests" className="text-[#44474F] hover:text-[#1B3A6B]">Test Series</Link>
            <Link href="/leaderboard" className="text-[#44474F] hover:text-[#1B3A6B]">Leaderboard</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">Live Quiz Arena</h1>
            <p className="text-[#44474F]">Compete with other students in real-time quizzes</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowLive(!showLive)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                showLive ? 'bg-[#BA1A1A] text-white' : 'bg-surface-container-low text-[#44474F]'
              }`}
            >
              <span className="w-2 h-2 bg-[#BA1A1A] rounded-full animate-pulse"></span>
              Live Only
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-gradient-to-br from-[#904D00] to-[#6e3900] rounded-2xl p-6 text-white">
            <Trophy size={24} className="mb-2" />
            <p className="text-4xl font-bold mb-1">12</p>
            <p className="text-white/80">Quizzes Won</p>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Medal className="text-amber-500" size={24} />
              <span className="text-[#191c1d] font-semibold">Best Rank</span>
            </div>
            <p className="text-3xl font-bold text-[#1B3A6B]">#5</p>
            <p className="text-sm text-[#44474F]">Weekly Science Quiz</p>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="text-amber-500" size={24} />
              <span className="text-[#191c1d] font-semibold">XP Earned</span>
            </div>
            <p className="text-3xl font-bold text-amber-500">4,250</p>
            <p className="text-sm text-[#44474F]">This month</p>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Crown className="text-amber-500" size={24} />
              <span className="text-[#191c1d] font-semibold">Current Streak</span>
            </div>
            <p className="text-3xl font-bold text-[#1B3A6B]">5 days</p>
            <p className="text-sm text-[#44474F]">Keep it going!</p>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-[#191c1d] mb-4">Live Now</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {LIVE_QUIZZES.map((quiz) => (
              <div
                key={quiz.id}
                className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB] hover:shadow-lg transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2 py-1 text-xs font-medium bg-[#FEE2E2] text-[#BA1A1A] rounded-full flex items-center gap-1">
                    <span className="w-2 h-2 bg-[#BA1A1A] rounded-full animate-pulse"></span>
                    LIVE
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    quiz.difficulty === 'easy' ? 'bg-[#DCFCE7] text-[#10B981]' :
                    quiz.difficulty === 'medium' ? 'bg-[#FEF3C7] text-[#D97706]' :
                    'bg-[#FEE2E2] text-[#BA1A1A]'
                  }`}>
                    {quiz.difficulty}
                  </span>
                </div>
                <h3 className="font-semibold text-[#191c1d] mb-2">{quiz.title}</h3>
                <div className="flex items-center gap-4 text-sm text-[#44474F] mb-4">
                  <div className="flex items-center gap-1">
                    <Users size={14} />
                    <span>{quiz.participants}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{quiz.duration}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-[#44474F]">{quiz.startsIn}</span>
                  <span className="font-bold text-[#904D00]">{quiz.prize}</span>
                </div>
                <button className="w-full py-3 bg-[#904D00] text-white rounded-xl hover:bg-[#6e3900] transition-colors flex items-center justify-center gap-2">
                  <Play size={18} />
                  Join Now
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-[#191c1d] mb-4">Quiz Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {QUIZ_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-4 rounded-xl border transition-all ${
                  selectedCategory === category.id
                    ? 'border-[#1B3A6B] bg-[#1B3A6B]/5'
                    : 'border-[#E5E7EB] hover:border-[#1B3A6B]'
                }`}
              >
                <span className="text-3xl mb-2 block">{category.icon}</span>
                <p className="font-medium text-[#191c1d]">{category.name}</p>
                <p className="text-sm text-[#44474F]">{category.quizzes} quizzes</p>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-[#191c1d] mb-4">Your Past Results</h2>
          <div className="bg-surface-container-lowest rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <table className="w-full">
              <thead>
                <tr className="bg-surface-container-low">
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Quiz</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Date</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Score</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Rank</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">XP</th>
                </tr>
              </thead>
              <tbody>
                {PAST_QUIZZES.map((quiz) => (
                  <tr key={quiz.id} className="border-t border-[#E5E7EB]">
                    <td className="py-3 px-4 font-medium text-[#191c1d]">{quiz.title}</td>
                    <td className="py-3 px-4 text-[#44474F]">{quiz.date}</td>
                    <td className="py-3 px-4">
                      <span className="text-[#10B981] font-medium">{quiz.score}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-[#1B3A6B] font-medium">#{quiz.rank}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-amber-500 font-medium">+{quiz.xp}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-surface-container-low rounded-2xl p-6">
          <h2 className="text-xl font-semibold text-[#191c1d] mb-4">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-[#1B3A6B]">1</span>
              </div>
              <h3 className="font-medium text-[#191c1d] mb-1">Join a Quiz</h3>
              <p className="text-sm text-[#44474F]">Find a live quiz and click Join</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-[#1B3A6B]">2</span>
              </div>
              <h3 className="font-medium text-[#191c1d] mb-1">Answer Questions</h3>
              <p className="text-sm text-[#44474F]">Race against time to answer correctly</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-[#1B3A6B]">3</span>
              </div>
              <h3 className="font-medium text-[#191c1d] mb-1">Compete</h3>
              <p className="text-sm text-[#44474F]">See your rank update in real-time</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center mx-auto mb-3">
                <span className="text-xl font-bold text-[#1B3A6B]">4</span>
              </div>
              <h3 className="font-medium text-[#191c1d] mb-1">Win XP</h3>
              <p className="text-sm text-[#44474F]">Earn XP and climb the leaderboard</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
