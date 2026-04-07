'use client';

import { useState } from 'react';
import { 
  Play, Trophy, Timer, Users, Star, Clock, 
  ChevronRight, Zap, Target, Award, CheckCircle,
  XCircle, ArrowRight, RefreshCw
} from 'lucide-react';

interface Quiz {
  id: string;
  title: string;
  subject: string;
  questions: number;
  duration: number;
  participants: number;
  prize: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  status: 'live' | 'upcoming' | 'completed';
  startTime: string;
}

interface LeaderboardEntry {
  rank: number;
  player: string;
  score: number;
  accuracy: number;
  time: string;
}

const quizzes: Quiz[] = [
  { id: '1', title: 'Mathematics Championship', subject: 'Mathematics', questions: 20, duration: 15, participants: 234, prize: '500 XP', difficulty: 'Medium', status: 'live', startTime: 'Now' },
  { id: '2', title: 'Physics Blitz', subject: 'Physics', questions: 15, duration: 10, participants: 156, prize: '300 XP', difficulty: 'Hard', status: 'upcoming', startTime: '3:00 PM' },
  { id: '3', title: 'Chemistry Quiz', subject: 'Chemistry', questions: 25, duration: 20, participants: 189, prize: '400 XP', difficulty: 'Easy', status: 'live', startTime: 'Now' },
  { id: '4', title: 'Biology Bowl', subject: 'Biology', questions: 20, duration: 15, participants: 98, prize: '350 XP', difficulty: 'Medium', status: 'upcoming', startTime: '5:00 PM' },
  { id: '5', title: 'English Grammar Rush', subject: 'English', questions: 10, duration: 8, participants: 312, prize: '200 XP', difficulty: 'Easy', status: 'completed', startTime: '1:00 PM' },
];

const liveLeaderboard: LeaderboardEntry[] = [
  { rank: 1, player: 'Rahul S.', score: 1850, accuracy: 95, time: '12:45' },
  { rank: 2, player: 'Priya M.', score: 1720, accuracy: 92, time: '13:02' },
  { rank: 3, player: 'Amit K.', score: 1680, accuracy: 88, time: '13:15' },
  { rank: 4, player: 'Sneha J.', score: 1590, accuracy: 85, time: '13:22' },
  { rank: 5, player: 'Vikram R.', score: 1450, accuracy: 82, time: '13:30' },
];

export default function QuizArenaPage() {
  const [activeQuiz, setActiveQuiz] = useState<Quiz | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [showResults, setShowResults] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const questions = [
    { q: 'What is the value of x in 2x + 5 = 15?', options: ['5', '10', '7', '4'], correct: 0 },
    { q: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correct: 1 },
    { q: 'What is the chemical formula for water?', options: ['H2O', 'CO2', 'NaCl', 'O2'], correct: 0 },
    { q: 'Who wrote "Romeo and Juliet"?', options: ['Shakespeare', 'Dickens', 'Hemingway', 'Austen'], correct: 0 },
    { q: 'What is the square root of 144?', options: ['10', '11', '12', '13'], correct: 2 },
  ];

  const handleStartQuiz = (quiz: Quiz) => {
    setActiveQuiz(quiz);
    setCurrentQuestion(0);
    setScore(0);
    setTimeLeft(quiz.duration * 60);
    setShowResults(false);
    setSelectedAnswer(null);
  };

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    if (index === questions[currentQuestion].correct) {
      setScore(score + 100);
    }
    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
      } else {
        setShowResults(true);
      }
    }, 1000);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500/20 text-green-400';
      case 'Medium': return 'bg-yellow-500/20 text-yellow-400';
      case 'Hard': return 'bg-red-500/20 text-red-400';
      default: return 'bg-slate-500/20 text-slate-400';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'live': return { bg: 'bg-red-500/20 text-red-400', label: '● LIVE', pulse: true };
      case 'upcoming': return { bg: 'bg-blue-500/20 text-blue-400', label: 'Upcoming' };
      case 'completed': return { bg: 'bg-slate-500/20 text-slate-400', label: 'Completed' };
      default: return { bg: 'bg-slate-500/20 text-slate-400', label: status };
    }
  };

  if (activeQuiz) {
    if (showResults) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
          <div className="bg-slate-800 rounded-xl border border-slate-700 p-8 max-w-md w-full text-center">
            <Trophy className="w-16 h-16 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Quiz Complete!</h2>
            <p className="text-slate-400 mb-6">{activeQuiz.title}</p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-slate-900/50 rounded-lg p-4">
                <p className="text-3xl font-bold text-purple-400">{score}</p>
                <p className="text-sm text-slate-400">Points</p>
              </div>
              <div className="bg-slate-900/50 rounded-lg p-4">
                <p className="text-3xl font-bold text-green-400">{Math.round((score / (questions.length * 100)) * 100)}%</p>
                <p className="text-sm text-slate-400">Accuracy</p>
              </div>
            </div>
            <button
              onClick={() => setActiveQuiz(null)}
              className="w-full px-4 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-500 font-medium"
            >
              Back to Arena
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="max-w-2xl mx-auto px-4 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-white">{activeQuiz.title}</h2>
              <p className="text-sm text-slate-400">Question {currentQuestion + 1} of {questions.length}</p>
            </div>
            <div className="flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-lg">
              <Timer className="w-5 h-5 text-red-400" />
              <span className="text-xl font-bold text-white">{Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}</span>
            </div>
          </div>

          <div className="h-2 bg-slate-700 rounded-full mb-6">
            <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}></div>
          </div>

          <div className="bg-slate-800 rounded-xl border border-slate-700 p-6 mb-6">
            <h3 className="text-lg font-medium text-white mb-6">{questions[currentQuestion].q}</h3>
            <div className="space-y-3">
              {questions[currentQuestion].options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  disabled={selectedAnswer !== null}
                  className={`w-full p-4 rounded-lg text-left transition-colors ${
                    selectedAnswer === i
                      ? i === questions[currentQuestion].correct
                        ? 'bg-green-500/20 border-2 border-green-500 text-white'
                        : 'bg-red-500/20 border-2 border-red-500 text-white'
                      : selectedAnswer !== null && i === questions[currentQuestion].correct
                        ? 'bg-green-500/20 border-2 border-green-500 text-white'
                        : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                  }`}
                >
                  <span className="font-medium">{option}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Quiz Arena</h1>
          <p className="text-slate-400">Compete in live quiz tournaments and win XP!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">3</p>
                <p className="text-sm text-slate-400">Live Now</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Trophy className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">12,450</p>
                <p className="text-sm text-slate-400">XP Prizes</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">890</p>
                <p className="text-sm text-slate-400">Players</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">85%</p>
                <p className="text-sm text-slate-400">Avg Accuracy</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700">
              <div className="p-4 border-b border-slate-700">
                <h2 className="text-lg font-semibold text-white">Upcoming Quizzes</h2>
              </div>
              <div className="divide-y divide-slate-700">
                {quizzes.map(quiz => {
                  const status = getStatusBadge(quiz.status);
                  return (
                    <div key={quiz.id} className="p-4 hover:bg-slate-700/30">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-white">{quiz.title}</h3>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${status.bg} flex items-center gap-1`}>
                            {status.pulse && <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></span>}
                            {status.label}
                          </span>
                        </div>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${getDifficultyColor(quiz.difficulty)}`}>
                          {quiz.difficulty}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-400 mb-3">
                        <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {quiz.duration} min</span>
                        <span className="flex items-center gap-1"><Target className="w-4 h-4" /> {quiz.questions} Q</span>
                        <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {quiz.participants}</span>
                        <span className="flex items-center gap-1"><Trophy className="w-4 h-4" /> {quiz.prize}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-purple-400">{quiz.subject}</span>
                        <button
                          onClick={() => handleStartQuiz(quiz)}
                          disabled={quiz.status === 'completed'}
                          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
                        >
                          {quiz.status === 'live' ? <><Play className="w-4 h-4" /> Play Now</> : quiz.status === 'upcoming' ? <><Clock className="w-4 h-4" /> {quiz.startTime}</> : 'Ended'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700">
              <div className="p-4 border-b border-slate-700 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">Live Leaderboard</h2>
                <span className="flex items-center gap-1 text-xs text-red-400"><span className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></span> Live</span>
              </div>
              <div className="p-4">
                <div className="space-y-3">
                  {liveLeaderboard.map(entry => (
                    <div key={entry.rank} className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                        entry.rank === 1 ? 'bg-yellow-400 text-black' :
                        entry.rank === 2 ? 'bg-gray-300 text-black' :
                        entry.rank === 3 ? 'bg-amber-600 text-white' : 'bg-slate-700 text-slate-400'
                      }`}>
                        {entry.rank}
                      </span>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-white">{entry.player}</p>
                        <p className="text-xs text-slate-400">{entry.accuracy}% accuracy</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-purple-400">{entry.score}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
