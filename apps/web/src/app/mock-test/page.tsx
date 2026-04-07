'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  FileText, Clock, CheckCircle, XCircle, ArrowRight, 
  BookOpen, Target, Trophy, Filter, Search, Play,
  ChevronDown, Star, Zap
} from 'lucide-react';
import { toast } from 'sonner';

interface Test {
  id: string;
  title: string;
  subject: string;
  chapter: string;
  duration: number;
  questions: number;
  marks: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  status: 'not-started' | 'in-progress' | 'completed';
  score?: number;
  attemptedBy?: number;
  rating?: number;
}

interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  userAnswer?: number;
  isMarked?: boolean;
}

const tests: Test[] = [
  { id: '1', title: 'Quadratic Equations - Chapter Test', subject: 'Mathematics', chapter: 'Quadratic Equations', duration: 45, questions: 20, marks: 80, difficulty: 'Medium', status: 'not-started', attemptedBy: 2340, rating: 4.5 },
  { id: '2', title: 'Newton\'s Laws of Motion', subject: 'Physics', chapter: 'Laws of Motion', duration: 60, questions: 25, marks: 100, difficulty: 'Hard', status: 'completed', score: 75, attemptedBy: 1890, rating: 4.8 },
  { id: '3', title: 'Chemical Bonding Basics', subject: 'Chemistry', chapter: 'Chemical Bonding', duration: 30, questions: 15, marks: 60, difficulty: 'Easy', status: 'in-progress', attemptedBy: 3100, rating: 4.2 },
  { id: '4', title: 'Cell: The Unit of Life', subject: 'Biology', chapter: 'Cell Structure', duration: 40, questions: 20, marks: 80, difficulty: 'Medium', status: 'not-started', attemptedBy: 2150, rating: 4.6 },
  { id: '5', title: 'English Grammar: Tenses', subject: 'English', chapter: 'Tenses', duration: 25, questions: 15, marks: 50, difficulty: 'Easy', status: 'completed', score: 45, attemptedBy: 4500, rating: 4.1 },
  { id: '6', title: 'Marathi Sankya (संख्या)', subject: 'Marathi', chapter: 'Sankya', duration: 20, questions: 10, marks: 40, difficulty: 'Easy', status: 'not-started', attemptedBy: 1200, rating: 4.3 },
  { id: '7', title: 'Algebra: Linear Equations', subject: 'Mathematics', chapter: 'Linear Equations', duration: 35, questions: 15, marks: 60, difficulty: 'Easy', status: 'completed', score: 55, attemptedBy: 2800, rating: 4.4 },
  { id: '8', title: 'Wave Optics', subject: 'Physics', chapter: 'Optics', duration: 50, questions: 20, marks: 80, difficulty: 'Hard', status: 'not-started', attemptedBy: 1560, rating: 4.7 },
  { id: '9', title: 'Periodic Table', subject: 'Chemistry', chapter: 'Periodic Classification', duration: 45, questions: 20, marks: 80, difficulty: 'Medium', status: 'not-started', attemptedBy: 2200, rating: 4.5 },
  { id: '10', title: 'Human Physiology', subject: 'Biology', chapter: 'Human Body', duration: 60, questions: 25, marks: 100, difficulty: 'Hard', status: 'not-started', attemptedBy: 1800, rating: 4.9 },
];

const subjects = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Marathi', 'Hindi'];
const difficulties = ['All', 'Easy', 'Medium', 'Hard'];
const examTypes = ['All', 'Chapter Test', 'Full Syllabus', 'Mock Test', 'Previous Year'];

export default function MockTestPage() {
  const router = useRouter();
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState('All');
  const [selectedExamType, setSelectedExamType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'available' | 'completed'>('available');
  const [showTestModal, setShowTestModal] = useState<Test | null>(null);

  const filteredTests = tests.filter(test => {
    const matchesSubject = selectedSubject === 'All' || test.subject === selectedSubject;
    const matchesDifficulty = selectedDifficulty === 'All' || test.difficulty === selectedDifficulty;
    const matchesSearch = test.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         test.chapter.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = activeTab === 'available' 
      ? test.status !== 'completed'
      : test.status === 'completed';
    return matchesSubject && matchesDifficulty && matchesSearch && matchesStatus;
  });

  const handleStartTest = (test: Test) => {
    if (test.status === 'completed') {
      router.push(`/mock-test/${test.id}/review`);
    } else {
      router.push(`/mock-test/${test.id}`);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-700';
      case 'Medium': return 'bg-yellow-100 text-yellow-700';
      case 'Hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-500';
      case 'in-progress': return 'bg-orange-500';
      default: return 'bg-blue-500';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Mock Tests & Test Series</h1>
          <p className="text-slate-400">Practice with chapter tests, mock exams, and previous year papers</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{tests.filter(t => t.status === 'completed').length}</p>
                <p className="text-sm text-slate-400">Completed</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  {tests.filter(t => t.status === 'completed').reduce((acc, t) => acc + (t.score || 0), 0)}
                </p>
                <p className="text-sm text-slate-400">Total Marks</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Trophy className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">12</p>
                <p className="text-sm text-slate-400">Streak Days</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">320</p>
                <p className="text-sm text-slate-400">XP Earned</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700 mb-6">
          <div className="p-4 border-b border-slate-700">
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex-1 min-w-[200px] relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search tests..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                />
              </div>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="px-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
              >
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
              >
                {difficulties.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
              <select
                value={selectedExamType}
                onChange={(e) => setSelectedExamType(e.target.value)}
                className="px-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
              >
                {examTypes.map(e => <option key={e} value={e}>{e}</option>)}
              </select>
            </div>
          </div>

          <div className="flex border-b border-slate-700">
            <button
              onClick={() => setActiveTab('available')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'available'
                  ? 'text-purple-400 border-b-2 border-purple-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Available Tests
            </button>
            <button
              onClick={() => setActiveTab('completed')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'completed'
                  ? 'text-purple-400 border-b-2 border-purple-400'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Completed
            </button>
          </div>

          <div className="p-4">
            <div className="grid gap-4">
              {filteredTests.map(test => (
                <div
                  key={test.id}
                  className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 hover:border-purple-500/50 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getDifficultyColor(test.difficulty)}`}>
                          {test.difficulty}
                        </span>
                        <span className={`w-2 h-2 rounded-full ${getStatusColor(test.status)}`}></span>
                        <span className="text-xs text-slate-400">{test.subject}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-1">{test.title}</h3>
                      <p className="text-sm text-slate-400 mb-3">{test.chapter}</p>
                      <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" /> {test.duration} min
                        </span>
                        <span className="flex items-center gap-1">
                          <FileText className="w-4 h-4" /> {test.questions} Q
                        </span>
                        <span className="flex items-center gap-1">
                          <Target className="w-4 h-4" /> {test.marks} marks
                        </span>
                        <span className="flex items-center gap-1">
                          <CheckCircle className="w-4 h-4" /> {test.attemptedBy?.toLocaleString()} attempted
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      {test.rating && (
                        <div className="flex items-center gap-1 text-yellow-400">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm font-medium">{test.rating}</span>
                        </div>
                      )}
                      {test.status === 'completed' && test.score !== undefined && (
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-400">{test.score}</p>
                          <p className="text-xs text-slate-400">Score</p>
                        </div>
                      )}
                      <button
                        onClick={() => handleStartTest(test)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
                          test.status === 'completed'
                            ? 'bg-slate-700 text-white hover:bg-slate-600'
                            : 'bg-purple-600 text-white hover:bg-purple-500'
                        }`}
                      >
                        {test.status === 'completed' ? (
                          <>Review <ArrowRight className="w-4 h-4" /></>
                        ) : test.status === 'in-progress' ? (
                          <>Continue <Play className="w-4 h-4" /></>
                        ) : (
                          <>Start Test <ArrowRight className="w-4 h-4" /></>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {filteredTests.length === 0 && (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">No tests found matching your criteria</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
