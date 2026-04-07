'use client';

import { useState } from 'react';
import { 
  TrendingUp, BookOpen, Target, Clock, Calendar, 
  ChevronRight, BarChart3, Award, Flame, CheckCircle,
  Circle, Play, Pause, RotateCcw
} from 'lucide-react';

interface SubjectProgress {
  subject: string;
  color: string;
  completed: number;
  total: number;
  lastStudy: string;
}

interface DailyProgress {
  date: string;
  hours: number;
  tests: number;
  xp: number;
}

const subjects: SubjectProgress[] = [
  { subject: 'Mathematics', color: 'bg-blue-500', completed: 45, total: 60, lastStudy: '2 hours ago' },
  { subject: 'Physics', color: 'bg-purple-500', completed: 32, total: 50, lastStudy: '1 day ago' },
  { subject: 'Chemistry', color: 'bg-green-500', completed: 28, total: 45, lastStudy: '3 hours ago' },
  { subject: 'Biology', color: 'bg-orange-500', completed: 35, total: 55, lastStudy: '5 hours ago' },
  { subject: 'English', color: 'bg-pink-500', completed: 20, total: 30, lastStudy: '1 day ago' },
];

const weeklyData: DailyProgress[] = [
  { date: 'Mon', hours: 2.5, tests: 3, xp: 450 },
  { date: 'Tue', hours: 3.0, tests: 4, xp: 520 },
  { date: 'Wed', hours: 1.5, tests: 2, xp: 280 },
  { date: 'Thu', hours: 4.0, tests: 5, xp: 680 },
  { date: 'Fri', hours: 2.0, tests: 3, xp: 390 },
  { date: 'Sat', hours: 5.0, tests: 6, xp: 850 },
  { date: 'Sun', hours: 3.5, tests: 4, xp: 620 },
];

const goals = [
  { id: '1', title: 'Complete Math Chapter 5', target: '2 hours', progress: 75, xp: 200 },
  { id: '2', title: 'Take Physics Mock Test', target: '1 test', progress: 100, xp: 150 },
  { id: '3', title: 'Solve 50 Questions', target: '50 questions', progress: 40, xp: 100 },
  { id: '4', title: 'Daily Streak', target: '7 days', progress: 85, xp: 300 },
];

const achievements = [
  { id: '1', title: 'Quick Learner', description: 'Complete 10 lessons in a day', earned: true, icon: '⚡' },
  { id: '2', title: 'Perfect Score', description: 'Score 100% in any test', earned: true, icon: '🎯' },
  { id: '3', title: 'Week Warrior', description: 'Study 7 days consecutively', earned: false, icon: '🔥' },
  { id: '4', title: 'Math Master', description: 'Complete all Math lessons', earned: false, icon: '📐' },
];

export default function ProgressTrackerPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<'week' | 'month' | 'year'>('week');
  const [activeTab, setActiveTab] = useState<'overview' | 'subjects' | 'goals'>('overview');

  const totalHoursThisWeek = weeklyData.reduce((acc, d) => acc + d.hours, 0);
  const totalTestsThisWeek = weeklyData.reduce((acc, d) => acc + d.tests, 0);
  const totalXpThisWeek = weeklyData.reduce((acc, d) => acc + d.xp, 0);
  const avgDaily = totalHoursThisWeek / 7;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Progress Tracker</h1>
          <p className="text-slate-400">Track your learning journey and achievements</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{totalHoursThisWeek.toFixed(1)}h</p>
                <p className="text-sm text-slate-400">This Week</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{totalTestsThisWeek}</p>
                <p className="text-sm text-slate-400">Tests Taken</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{totalXpThisWeek.toLocaleString()}</p>
                <p className="text-sm text-slate-400">XP Earned</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <Flame className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">12</p>
                <p className="text-sm text-slate-400">Day Streak</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700 mb-6">
          <div className="p-4 border-b border-slate-700 flex items-center justify-between">
            <div className="flex gap-2">
              {(['week', 'month', 'year'] as const).map(period => (
                <button
                  key={period}
                  onClick={() => setSelectedPeriod(period)}
                  className={`px-4 py-2 rounded-lg text-sm capitalize ${
                    selectedPeriod === period
                      ? 'bg-purple-600 text-white'
                      : 'text-slate-400 hover:bg-slate-700'
                  }`}
                >
                  {period}
                </button>
              ))}
            </div>
          </div>

          <div className="flex border-b border-slate-700">
            {(['overview', 'subjects', 'goals'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-purple-400 border-b-2 border-purple-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Weekly Activity</h3>
                  <div className="flex items-end gap-2 h-40">
                    {weeklyData.map((day, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <div className="w-full bg-slate-700 rounded-t-lg relative" style={{ height: `${(day.hours / 5) * 100}%` }}>
                          <div className="absolute inset-0 bg-gradient-to-t from-purple-500 to-pink-500 rounded-t-lg"></div>
                        </div>
                        <span className="text-xs text-slate-400">{day.date}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-4">Recent Achievements</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {achievements.map(a => (
                      <div key={a.id} className={`p-4 rounded-lg ${a.earned ? 'bg-yellow-500/20 border border-yellow-500/30' : 'bg-slate-900/50 border border-slate-700'}`}>
                        <span className="text-2xl">{a.icon}</span>
                        <h4 className="font-medium text-white text-sm mt-2">{a.title}</h4>
                        <p className="text-xs text-slate-400 mt-1">{a.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'subjects' && (
              <div className="space-y-4">
                {subjects.map(subject => (
                  <div key={subject.subject} className="bg-slate-900/50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded-full ${subject.color}`}></div>
                        <span className="font-medium text-white">{subject.subject}</span>
                      </div>
                      <span className="text-sm text-slate-400">Last: {subject.lastStudy}</span>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className={`h-full ${subject.color} rounded-full`} style={{ width: `${(subject.completed / subject.total) * 100}%` }}></div>
                      </div>
                      <span className="text-sm text-slate-400">{subject.completed}/{subject.total}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'goals' && (
              <div className="space-y-4">
                {goals.map(goal => (
                  <div key={goal.id} className="bg-slate-900/50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-medium text-white">{goal.title}</h4>
                        <p className="text-sm text-slate-400">{goal.target}</p>
                      </div>
                      <span className="text-sm text-purple-400">+{goal.xp} XP</span>
                    </div>
                    <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${goal.progress}%` }}></div>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">{goal.progress}% complete</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
