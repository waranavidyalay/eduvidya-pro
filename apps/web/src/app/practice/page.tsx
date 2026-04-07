'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  BookOpen, Clock, CheckCircle, XCircle, ChevronRight, 
  Filter, Search, Target, Zap, Brain, Timer, Bookmark
} from 'lucide-react';

const SUBJECTS = [
  { id: 'math', name: 'Mathematics', icon: '🧮', questions: 2500, color: 'bg-[#904D00]' },
  { id: 'physics', name: 'Physics', icon: '⚛️', questions: 1800, color: 'bg-[#1B3A6B]' },
  { id: 'chemistry', name: 'Chemistry', icon: '🧪', questions: 1650, color: 'bg-[#10B981]' },
  { id: 'biology', name: 'Biology', icon: '🧬', questions: 1400, color: 'bg-[#7C3AED]' },
  { id: 'english', name: 'English', icon: '📖', questions: 800, color: 'bg-[#EA580C]' },
];

const QUESTION_SETS = [
  { id: '1', title: 'Algebra - Linear Equations', subject: 'Mathematics', difficulty: 'easy', questions: 20, time: 30, completed: 15 },
  { id: '2', title: 'Calculus - Differentiation', subject: 'Mathematics', difficulty: 'medium', questions: 25, time: 45, completed: 0 },
  { id: '3', title: 'Newton Laws', subject: 'Physics', difficulty: 'medium', questions: 30, time: 40, completed: 18 },
  { id: '4', title: 'Organic Chemistry Basics', subject: 'Chemistry', difficulty: 'easy', questions: 20, time: 25, completed: 20 },
  { id: '5', title: 'Cell Division', subject: 'Biology', difficulty: 'hard', questions: 25, time: 35, completed: 5 },
  { id: '6', title: 'Grammar - Tenses', subject: 'English', difficulty: 'easy', questions: 15, time: 20, completed: 0 },
];

const RECENT_ACTIVITY = [
  { id: '1', title: 'Algebra - Linear Equations', status: 'completed', score: '85%', date: '2 hours ago' },
  { id: '2', title: 'Organic Chemistry Basics', status: 'completed', score: '100%', date: 'Yesterday' },
  { id: '3', title: 'Newton Laws', status: 'in_progress', score: null, date: 'Yesterday' },
];

export default function PracticeQuestionsPage() {
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');
  const [showSolved, setShowSolved] = useState(true);

  const filteredSets = QUESTION_SETS.filter((set) => {
    const matchesSubject = selectedSubject === 'all' || set.subject === selectedSubject;
    const matchesDifficulty = selectedDifficulty === 'all' || set.difficulty === selectedDifficulty;
    return matchesSubject && matchesDifficulty;
  });

  const totalSolved = 58;
  const accuracy = 78;
  const streak = 5;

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
            <Link href="/tests" className="text-[#44474F] hover:text-[#1B3A6B]">Tests</Link>
            <Link href="/live-quiz" className="text-[#44474F] hover:text-[#1B3A6B]">Live Quiz</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">Practice Questions</h1>
          <p className="text-[#44474F]">Master concepts with targeted practice</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center">
              <CheckCircle className="text-[#1B3A6B]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1B3A6B]">{totalSolved}</p>
              <p className="text-sm text-[#44474F]">Questions Solved</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#DCFCE7] flex items-center justify-center">
              <Target className="text-[#10B981]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#10B981]">{accuracy}%</p>
              <p className="text-sm text-[#44474F]">Accuracy</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FEF3C7] flex items-center justify-center">
              <Brain className="text-[#D97706]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#D97706]">{QUESTION_SETS.length}</p>
              <p className="text-sm text-[#44474F]">Question Sets</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#E9D5FF] flex items-center justify-center">
              <Zap className="text-[#7C3AED]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#7C3AED]">{streak} days</p>
              <p className="text-sm text-[#44474F]">Practice Streak</p>
            </div>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Subjects</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <button
              onClick={() => setSelectedSubject('all')}
              className={`p-4 rounded-xl border transition-all ${
                selectedSubject === 'all'
                  ? 'border-[#1B3A6B] bg-[#1B3A6B]/5'
                  : 'border-[#E5E7EB] hover:border-[#1B3A6B]'
              }`}
            >
              <span className="text-2xl mb-2 block">📚</span>
              <p className="font-medium text-[#191c1d]">All</p>
              <p className="text-sm text-[#44474F]">8,150 questions</p>
            </button>
            {SUBJECTS.map((subject) => (
              <button
                key={subject.id}
                onClick={() => setSelectedSubject(subject.id)}
                className={`p-4 rounded-xl border transition-all ${
                  selectedSubject === subject.id
                    ? 'border-[#1B3A6B] bg-[#1B3A6B]/5'
                    : 'border-[#E5E7EB] hover:border-[#1B3A6B]'
                }`}
              >
                <span className="text-2xl mb-2 block">{subject.icon}</span>
                <p className="font-medium text-[#191c1d]">{subject.name}</p>
                <p className="text-sm text-[#44474F]">{subject.questions} questions</p>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex gap-2 flex-wrap">
            {['all', 'easy', 'medium', 'hard'].map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-4 py-2 rounded-lg capitalize transition-colors ${
                  selectedDifficulty === diff
                    ? 'bg-[#1B3A6B] text-white'
                    : 'bg-surface-container-low text-[#44474F] hover:bg-surface-container-high'
                }`}
              >
                {diff === 'all' ? 'All Levels' : diff}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <input
              type="checkbox"
              checked={showSolved}
              onChange={(e) => setShowSolved(e.target.checked)}
              className="w-4 h-4 rounded border-[#C4C6D0] text-[#1B3A6B]"
            />
            <label className="text-[#44474F]">Show solved</label>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Question Sets</h2>
          <div className="space-y-4">
            {filteredSets.map((set) => (
              <div
                key={set.id}
                className="bg-surface-container-lowest rounded-xl p-4 border border-[#E5E7EB] flex items-center gap-4 hover:shadow-sm transition-all"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  set.subject === 'Mathematics' ? 'bg-[#904D00]/10' :
                  set.subject === 'Physics' ? 'bg-[#1B3A6B]/10' :
                  set.subject === 'Chemistry' ? 'bg-[#10B981]/10' :
                  set.subject === 'Biology' ? 'bg-[#7C3AED]/10' :
                  'bg-[#EA580C]/10'
                }`}>
                  <span className="text-xl">
                    {set.subject === 'Mathematics' ? '🧮' :
                     set.subject === 'Physics' ? '⚛️' :
                     set.subject === 'Chemistry' ? '🧪' :
                     set.subject === 'Biology' ? '🧬' : '📖'}
                  </span>
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-[#191c1d]">{set.title}</h3>
                  <div className="flex items-center gap-4 text-sm text-[#44474F] mt-1">
                    <span>{set.questions} questions</span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {set.time} min
                    </span>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                      set.difficulty === 'easy' ? 'bg-[#DCFCE7] text-[#10B981]' :
                      set.difficulty === 'medium' ? 'bg-[#FEF3C7] text-[#D97706]' :
                      'bg-[#FEE2E2] text-[#BA1A1A]'
                    }`}>
                      {set.difficulty}
                    </span>
                  </div>
                </div>
                {set.completed > 0 && (
                  <div className="text-center px-4">
                    <p className="text-lg font-bold text-[#10B981]">{set.completed}/{set.questions}</p>
                    <p className="text-xs text-[#44474F]">solved</p>
                  </div>
                )}
                <button className="px-4 py-2 bg-[#904D00] text-white rounded-lg hover:bg-[#6e3900] transition-colors">
                  {set.completed > 0 ? 'Continue' : 'Start'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
            <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Recent Activity</h2>
            <div className="space-y-3">
              {RECENT_ACTIVITY.map((activity) => (
                <div key={activity.id} className="flex items-center gap-4 p-3 bg-surface-container-low rounded-xl">
                  {activity.status === 'completed' ? (
                    <CheckCircle className="text-[#10B981]" size={20} />
                  ) : (
                    <Timer className="text-[#D97706]" size={20} />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-[#191c1d]">{activity.title}</p>
                    <p className="text-sm text-[#44474F]">{activity.date}</p>
                  </div>
                  {activity.score && (
                    <span className="text-[#10B981] font-medium">{activity.score}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
            <h2 className="text-lg font-semibold text-[#191c1d] mb-4">Quick Tips</h2>
            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3 bg-surface-container-low rounded-xl">
                <div className="w-8 h-8 rounded-full bg-[#D7E2FF] flex items-center justify-center flex-shrink-0">
                  <Brain size={16} className="text-[#1B3A6B]" />
                </div>
                <div>
                  <p className="font-medium text-[#191c1d]">Practice Daily</p>
                  <p className="text-sm text-[#44474F]">Solve at least 10 questions every day to build consistency</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-surface-container-low rounded-xl">
                <div className="w-8 h-8 rounded-full bg-[#DCFCE7] flex items-center justify-center flex-shrink-0">
                  <Target size={16} className="text-[#10B981]" />
                </div>
                <div>
                  <p className="font-medium text-[#191c1d]">Focus on Weak Areas</p>
                  <p className="text-sm text-[#44474F]">Review questions you got wrong to improve accuracy</p>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3 bg-surface-container-low rounded-xl">
                <div className="w-8 h-8 rounded-full bg-[#FEF3C7] flex items-center justify-center flex-shrink-0">
                  <Timer size={16} className="text-[#D97706]" />
                </div>
                <div>
                  <p className="font-medium text-[#191c1d]">Timed Practice</p>
                  <p className="text-sm text-[#44474F]">Always practice with time limits to improve speed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
