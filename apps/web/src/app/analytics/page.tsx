'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  TrendingUp, TrendingDown, BookOpen, Clock, Target, 
  Award, Calendar, ChevronRight, BarChart3, LineChart,
  Activity, Zap, Trophy
} from 'lucide-react';

const WEEKLY_DATA = [
  { day: 'Mon', hours: 2.5, sessions: 2, xp: 150 },
  { day: 'Tue', hours: 1.8, sessions: 1, xp: 100 },
  { day: 'Wed', hours: 3.2, sessions: 3, xp: 220 },
  { day: 'Thu', hours: 2.1, sessions: 2, xp: 180 },
  { day: 'Fri', hours: 4.0, sessions: 4, xp: 350 },
  { day: 'Sat', hours: 2.5, sessions: 2, xp: 200 },
  { day: 'Sun', hours: 1.5, sessions: 1, xp: 90 },
];

const SUBJECT_PROGRESS = [
  { name: 'Mathematics', progress: 72, color: 'bg-[#904D00]', hours: 45, questions: 890, accuracy: 78 },
  { name: 'Physics', progress: 58, color: 'bg-[#1B3A6B]', hours: 32, questions: 520, accuracy: 72 },
  { name: 'Chemistry', progress: 65, color: 'bg-[#10B981]', hours: 28, questions: 450, accuracy: 75 },
  { name: 'Biology', progress: 83, color: 'bg-[#7C3AED]', hours: 38, questions: 620, accuracy: 82 },
  { name: 'English', progress: 45, color: 'bg-[#EA580C]', hours: 15, questions: 180, accuracy: 68 },
];

const ACHIEVEMENTS = [
  { name: 'Top Performer', value: '12', change: '+2', period: 'This week' },
  { name: 'Perfect Score', value: '5', change: '+1', period: 'This week' },
  { name: 'Streak Days', value: '7', change: '+3', period: 'This week' },
  { name: 'XP Earned', value: '1,290', change: '+420', period: 'This week' },
];

const MONTHLY_COMPARISON = [
  { metric: 'Study Hours', current: 85, previous: 72, change: '+18%' },
  { metric: 'Sessions Attended', current: 24, previous: 18, change: '+33%' },
  { metric: 'Questions Solved', current: 1250, previous: 980, change: '+28%' },
  { metric: 'Test Accuracy', current: 76, previous: 71, change: '+7%' },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('week');

  const maxHours = Math.max(...WEEKLY_DATA.map(d => d.hours));
  const totalHours = WEEKLY_DATA.reduce((sum, d) => sum + d.hours, 0);
  const totalSessions = WEEKLY_DATA.reduce((sum, d) => sum + d.sessions, 0);
  const totalXP = WEEKLY_DATA.reduce((sum, d) => sum + d.xp, 0);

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
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">Progress Analytics</h1>
            <p className="text-[#44474F]">Track your learning journey and performance</p>
          </div>
          <div className="flex items-center bg-surface-container-low rounded-lg p-1">
            {['week', 'month', 'year'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 rounded-lg capitalize transition-colors ${
                  timeRange === range
                    ? 'bg-[#1B3A6B] text-white'
                    : 'text-[#44474F] hover:bg-surface-container-high'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface-container-low rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="text-[#1B3A6B]" size={20} />
              <span className="text-sm text-[#44474F]">Study Time</span>
            </div>
            <p className="text-2xl font-bold text-[#1B3A6B]">{totalHours.toFixed(1)}h</p>
            <p className="text-xs text-[#10B981] flex items-center gap-1">
              <TrendingUp size={12} /> +12% vs last week
            </p>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <BookOpen className="text-[#904D00]" size={20} />
              <span className="text-sm text-[#44474F]">Sessions</span>
            </div>
            <p className="text-2xl font-bold text-[#904D00]">{totalSessions}</p>
            <p className="text-xs text-[#10B981] flex items-center gap-1">
              <TrendingUp size={12} /> +5 vs last week
            </p>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Zap className="text-amber-500" size={20} />
              <span className="text-sm text-[#44474F]">XP Earned</span>
            </div>
            <p className="text-2xl font-bold text-amber-500">{totalXP.toLocaleString()}</p>
            <p className="text-xs text-[#10B981] flex items-center gap-1">
              <TrendingUp size={12} /> +18% vs last week
            </p>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4">
            <div className="flex items-center gap-3 mb-2">
              <Target className="text-[#10B981]" size={20} />
              <span className="text-sm text-[#44474F]">Accuracy</span>
            </div>
            <p className="text-2xl font-bold text-[#10B981]">76%</p>
            <p className="text-xs text-[#10B981] flex items-center gap-1">
              <TrendingUp size={12} /> +5% vs last week
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
            <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Weekly Activity</h2>
            <div className="flex items-end gap-2 h-40">
              {WEEKLY_DATA.map((day, index) => (
                <div key={index} className="flex-1 flex flex-col items-center gap-2">
                  <div
                    className="w-full bg-[#1B3A6B] rounded-t-md transition-all hover:bg-[#002452]"
                    style={{ height: `${(day.hours / maxHours) * 100}%` }}
                    title={`${day.hours} hours, ${day.xp} XP`}
                  />
                  <span className="text-xs text-[#44474F]">{day.day}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-sm">
              <span className="text-[#44474F]">Total: {totalHours.toFixed(1)} hours</span>
              <span className="text-[#44474F]">{totalXP.toLocaleString()} XP earned</span>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
            <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Subject Performance</h2>
            <div className="space-y-4">
              {SUBJECT_PROGRESS.map((subject) => (
                <div key={subject.name}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-[#191c1d]">{subject.name}</span>
                    <span className="text-[#44474F]">{subject.progress}%</span>
                  </div>
                  <div className="h-3 bg-surface-container-high rounded-full overflow-hidden">
                    <div
                      className={`h-full ${subject.color} rounded-full`}
                      style={{ width: `${subject.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {ACHIEVEMENTS.map((achievement) => (
            <div key={achievement.name} className="bg-surface-container-lowest rounded-xl p-4 border border-[#E5E7EB]">
              <p className="text-sm text-[#44474F] mb-1">{achievement.name}</p>
              <p className="text-2xl font-bold text-[#1B3A6B]">{achievement.value}</p>
              <p className="text-xs text-[#10B981] flex items-center gap-1">
                <TrendingUp size={12} /> {achievement.change} {achievement.period}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB] mb-8">
          <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Monthly Comparison</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E5E7EB]">
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Metric</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#44474F]">This Month</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#44474F]">Last Month</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#44474F]">Change</th>
                </tr>
              </thead>
              <tbody>
                {MONTHLY_COMPARISON.map((row, index) => (
                  <tr key={index} className="border-b border-[#E5E7EB] last:border-0">
                    <td className="py-3 px-4 text-[#191c1d]">{row.metric}</td>
                    <td className="text-right py-3 px-4 text-[#191c1d] font-medium">{row.current.toLocaleString()}</td>
                    <td className="text-right py-3 px-4 text-[#44474F]">{row.previous.toLocaleString()}</td>
                    <td className="text-right py-3 px-4 text-[#10B981] font-medium">{row.change}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <Link href="/achievements" className="bg-surface-container-lowest rounded-xl p-4 border border-[#E5E7EB] hover:border-[#1B3A6B] transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FEF3C7] flex items-center justify-center">
                <Trophy className="text-[#D97706]" size={20} />
              </div>
              <div>
                <p className="font-medium text-[#191c1d]">View Achievements</p>
                <p className="text-sm text-[#44474F]">12 badges earned</p>
              </div>
            </div>
          </Link>
          <Link href="/leaderboard" className="bg-surface-container-lowest rounded-xl p-4 border border-[#E5E7EB] hover:border-[#1B3A6B] transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#D7E2FF] flex items-center justify-center">
                <BarChart3 className="text-[#1B3A6B]" size={20} />
              </div>
              <div>
                <p className="font-medium text-[#191c1d]">Leaderboard</p>
                <p className="text-sm text-[#44474F]">Rank #15 in class</p>
              </div>
            </div>
          </Link>
          <Link href="/tests" className="bg-surface-container-lowest rounded-xl p-4 border border-[#E5E7EB] hover:border-[#1B3A6B] transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#DCFCE7] flex items-center justify-center">
                <Target className="text-[#10B981]" size={20} />
              </div>
              <div>
                <p className="font-medium text-[#191c1d]">Take a Test</p>
                <p className="text-sm text-[#44474F]">25 test series available</p>
              </div>
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
