'use client';

import { useState } from 'react';
import { 
  Trophy, Medal, Crown, Search, Filter, ChevronDown,
  TrendingUp, Flame, Star, Users, Calendar, Award
} from 'lucide-react';

interface LeaderboardEntry {
  rank: number;
  user: { id: string; name: string; avatar: string; school?: string };
  xp: number;
  level: number;
  badges: number;
  streak: number;
  testsCompleted: number;
  rankChange: number;
}

const leaderboardData: LeaderboardEntry[] = [
  { rank: 1, user: { id: '1', name: 'Aditya Sharma', avatar: 'AS', school: 'St. Xavier\'s' }, xp: 24500, level: 18, badges: 42, streak: 45, testsCompleted: 156, rankChange: 0 },
  { rank: 2, user: { id: '2', name: 'Priya Patel', avatar: 'PP', school: 'DPS' }, xp: 23200, level: 17, badges: 38, streak: 32, testsCompleted: 142, rankChange: 1 },
  { rank: 3, user: { id: '3', name: 'Rahul Kumar', avatar: 'RK', school: 'Ryan International' }, xp: 21800, level: 16, badges: 35, streak: 28, testsCompleted: 138, rankChange: -1 },
  { rank: 4, user: { id: '4', name: 'Sneha Joshi', avatar: 'SJ', school: 'Kendriya Vidyalaya' }, xp: 20500, level: 15, badges: 31, streak: 21, testsCompleted: 125, rankChange: 2 },
  { rank: 5, user: { id: '5', name: 'Vikram Singh', avatar: 'VS', school: 'Maharaja\'s College' }, xp: 19200, level: 14, badges: 28, streak: 18, testsCompleted: 118, rankChange: 0 },
  { rank: 6, user: { id: '6', name: 'Anjali Desai', avatar: 'AD', school: 'St. Mary\'s' }, xp: 18500, level: 14, badges: 26, streak: 15, testsCompleted: 112, rankChange: 1 },
  { rank: 7, user: { id: '7', name: 'Raj Malhotra', avatar: 'RM', school: 'Delhi Public' }, xp: 17800, level: 13, badges: 24, streak: 12, testsCompleted: 108, rankChange: -2 },
  { rank: 8, user: { id: '8', name: 'Meera Nair', avatar: 'MN', school: 'Little Flower' }, xp: 16500, level: 12, badges: 22, streak: 10, testsCompleted: 98, rankChange: 3 },
  { rank: 9, user: { id: '9', name: 'Amit Khanna', avatar: 'AK', school: 'Sacred Heart' }, xp: 15200, level: 11, badges: 19, streak: 8, testsCompleted: 92, rankChange: 0 },
  { rank: 10, user: { id: '10', name: 'Kavya Reddy', avatar: 'KR', school: 'Oak Grove' }, xp: 14800, level: 11, badges: 18, streak: 7, testsCompleted: 88, rankChange: 1 },
];

const classRankings = [
  { class: 'Class 10', top3: ['Aditya S.', 'Priya P.', 'Rahul K.'] },
  { class: 'Class 9', top3: ['Sneha J.', 'Vikram S.', 'Anjali D.'] },
  { class: 'Class 11 (Science)', top3: ['Raj M.', 'Meera N.', 'Amit K.'] },
  { class: 'Class 11 (Commerce)', top3: ['Kavya R.', 'Arjun T.', 'Shweta M.'] },
];

const weeklyChampions = [
  { name: 'Aditya Sharma', xp: 2500, prize: '500 XP Bonus' },
  { name: 'Priya Patel', xp: 2200, prize: '300 XP Bonus' },
  { name: 'Rahul Kumar', xp: 1950, prize: '200 XP Bonus' },
];

export default function LeaderboardPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<'all' | 'weekly' | 'monthly'>('all');
  const [selectedBoard, setSelectedBoard] = useState('All');
  const [selectedClass, setSelectedClass] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'global' | 'class' | 'friends'>('global');

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-300" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
    return <span className="text-slate-400 font-bold">#{rank}</span>;
  };

  const getRankChangeIcon = (change: number) => {
    if (change > 0) return <TrendingUp className="w-4 h-4 text-green-400" />;
    if (change < 0) return <TrendingUp className="w-4 h-4 text-red-400 rotate-180" />;
    return <span className="text-slate-500">-</span>;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Leaderboard</h1>
          <p className="text-slate-400">Compete with peers and climb the ranks</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Crown className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">#4</p>
                <p className="text-sm text-slate-400">Your Rank</p>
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
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">Level 8</p>
                <p className="text-sm text-slate-400">Your Level</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Trophy className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">8,450</p>
                <p className="text-sm text-slate-400">Total XP</p>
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
                  placeholder="Search students..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                />
              </div>
              <div className="flex border border-slate-600 rounded-lg overflow-hidden">
                {(['all', 'weekly', 'monthly'] as const).map(period => (
                  <button
                    key={period}
                    onClick={() => setSelectedPeriod(period)}
                    className={`px-4 py-2 text-sm capitalize ${
                      selectedPeriod === period
                        ? 'bg-purple-600 text-white'
                        : 'text-slate-400 hover:bg-slate-700'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
              <select
                value={selectedBoard}
                onChange={(e) => setSelectedBoard(e.target.value)}
                className="px-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
              >
                <option value="All">All Boards</option>
                <option value="CBSE">CBSE</option>
                <option value="SSC">Maharashtra SSC</option>
                <option value="HSC">Maharashtra HSC</option>
                <option value="ICSE">ICSE</option>
              </select>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="px-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
              >
                <option value="All">All Classes</option>
                <option value="6">Class 6</option>
                <option value="7">Class 7</option>
                <option value="8">Class 8</option>
                <option value="9">Class 9</option>
                <option value="10">Class 10</option>
                <option value="11">Class 11</option>
                <option value="12">Class 12</option>
              </select>
            </div>
          </div>

          <div className="flex border-b border-slate-700">
            {(['global', 'class', 'friends'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-purple-400 border-b-2 border-purple-400'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {tab} {tab === 'global' ? 'Ranking' : tab === 'class' ? 'Topper' : ''}
              </button>
            ))}
          </div>

          <div className="p-4">
            {activeTab === 'global' && (
              <div className="space-y-2">
                {leaderboardData.map(entry => (
                  <div
                    key={entry.user.id}
                    className={`flex items-center gap-4 p-3 rounded-lg ${
                      entry.rank <= 3 ? 'bg-gradient-to-r from-yellow-500/10 to-transparent' : 'bg-slate-900/50'
                    }`}
                  >
                    <div className="w-8 text-center">{getRankIcon(entry.rank)}</div>
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                      {entry.user.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-white">{entry.user.name}</p>
                      <p className="text-xs text-slate-400">{entry.user.school}</p>
                    </div>
                    <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
                      <div className="text-center">
                        <p className="text-white font-medium">{entry.level}</p>
                        <p className="text-xs">Level</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white font-medium">{entry.badges}</p>
                        <p className="text-xs">Badges</p>
                      </div>
                      <div className="text-center">
                        <p className="text-orange-400 font-medium flex items-center gap-1">
                          <Flame className="w-3 h-3" /> {entry.streak}
                        </p>
                        <p className="text-xs">Streak</p>
                      </div>
                      <div className="text-center">
                        <p className="text-white font-medium">{entry.testsCompleted}</p>
                        <p className="text-xs">Tests</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-purple-400">{entry.xp.toLocaleString()}</p>
                      <p className="text-xs text-slate-400">XP</p>
                    </div>
                    <div className="w-8">{getRankChangeIcon(entry.rankChange)}</div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'class' && (
              <div className="space-y-4">
                {classRankings.map(cr => (
                  <div key={cr.class} className="bg-slate-900/50 rounded-lg p-4">
                    <h3 className="text-lg font-semibold text-white mb-3">{cr.class}</h3>
                    <div className="flex items-center gap-4">
                      {cr.top3.map((name, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            i === 0 ? 'bg-yellow-400 text-black' : i === 1 ? 'bg-gray-300 text-black' : 'bg-amber-600 text-white'
                          } font-bold`}>
                            {i + 1}
                          </div>
                          <span className="text-white">{name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'friends' && (
              <div className="text-center py-12">
                <Users className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                <p className="text-slate-400">Connect with friends to see their rankings</p>
                <button className="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500">
                  Invite Friends
                </button>
              </div>
            )}
          </div>
        </div>

        {selectedPeriod === 'weekly' && (
          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700 p-6">
            <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-400" /> Weekly Champions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {weeklyChampions.map((champion, i) => (
                <div key={i} className={`bg-slate-900/50 rounded-lg p-4 text-center ${i === 0 ? 'ring-2 ring-yellow-400' : ''}`}>
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-2">
                    {i + 1}
                  </div>
                  <h3 className="font-semibold text-white">{champion.name}</h3>
                  <p className="text-sm text-purple-400">{champion.xp} XP</p>
                  <p className="text-xs text-green-400 mt-1">{champion.prize}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
