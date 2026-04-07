'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Users, Plus, Search, Calendar, MessageSquare, Lock, 
  Globe, Clock, BookOpen, ChevronRight, Video, Award
} from 'lucide-react';

const STUDY_GROUPS = [
  {
    id: '1',
    name: 'JEE 2026 Aspirants',
    description: 'A group for JEE Main 2026 preparation. Share notes, discuss problems, and stay motivated!',
    subject: 'JEE',
    members: 234,
    maxMembers: 300,
    isPrivate: false,
    nextSession: 'Tomorrow, 6:00 PM',
    image: '🎯',
    admin: 'Rahul Sharma',
  },
  {
    id: '2',
    name: 'Maharashtra HSC Science',
    description: 'HSC Science students from Maharashtra. Focus on Physics, Chemistry, Math, and Biology.',
    subject: 'HSC',
    members: 156,
    maxMembers: 200,
    isPrivate: false,
    nextSession: 'Today, 8:00 PM',
    image: '🔬',
    admin: 'Priya Desai',
  },
  {
    id: '3',
    name: 'SSC Class 10 Maharashtrian',
    description: 'SSC Class 10 students from Maharashtra board. Preparing for board exams.',
    subject: 'SSC',
    members: 89,
    maxMembers: 100,
    isPrivate: false,
    nextSession: 'Fri, 5:00 PM',
    image: '📚',
    admin: 'Anita Patil',
  },
  {
    id: '4',
    name: 'NEET UG 2026',
    description: 'NEET UG preparation group. Share MCQs, discuss concepts, and ace the exam!',
    subject: 'NEET',
    members: 312,
    maxMembers: 500,
    isPrivate: false,
    nextSession: 'Daily, 7:00 AM',
    image: '🏥',
    admin: 'Dr. Meera Joshi',
  },
  {
    id: '5',
    name: 'Math Masters',
    description: 'Advanced mathematics enthusiasts. Problem-solving and olympiad prep.',
    subject: 'Mathematics',
    members: 45,
    maxMembers: 50,
    isPrivate: true,
    nextSession: 'Sat, 4:00 PM',
    image: '🧮',
    admin: 'Prof. Sharma',
  },
];

const MY_GROUPS = [
  { id: '1', name: 'JEE 2026 Aspirants', role: 'Admin', unread: 5 },
  { id: '4', name: 'NEET UG 2026', role: 'Member', unread: 2 },
];

const SUBJECTS = ['All', 'JEE', 'NEET', 'HSC', 'SSC', 'Mathematics', 'Physics', 'Chemistry'];

export default function StudyGroupsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [showMyGroups, setShowMyGroups] = useState(false);

  const filteredGroups = STUDY_GROUPS.filter((group) => {
    const matchesSearch = group.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         group.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || group.subject === selectedSubject;
    return matchesSearch && matchesSubject;
  });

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
            <Link href="/community" className="text-[#44474F] hover:text-[#1B3A6B]">Community</Link>
            <Link href="/tutors" className="text-[#44474F] hover:text-[#1B3A6B]">Tutors</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">Study Groups</h1>
            <p className="text-[#44474F]">Join peers, share knowledge, and learn together</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#904D00] text-white rounded-lg hover:bg-[#6e3900] transition-colors">
            <Plus size={18} />
            Create Group
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center">
              <Users className="text-[#1B3A6B]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1B3A6B]">{STUDY_GROUPS.length}</p>
              <p className="text-sm text-[#44474F]">Total Groups</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#DCFCE7] flex items-center justify-center">
              <Users className="text-[#10B981]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#10B981]">{MY_GROUPS.length}</p>
              <p className="text-sm text-[#44474F]">My Groups</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FEF3C7] flex items-center justify-center">
              <MessageSquare className="text-[#D97706]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#D97706]">156</p>
              <p className="text-sm text-[#44474F]">Total Members</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#E9D5FF] flex items-center justify-center">
              <Video className="text-[#7C3AED]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#7C3AED]">8</p>
              <p className="text-sm text-[#44474F]">Active Sessions</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#44474F]" size={20} />
            <input
              type="text"
              placeholder="Search groups..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-[#C4C6D0]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/20"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {SUBJECTS.map((subject) => (
              <button
                key={subject}
                onClick={() => setSelectedSubject(subject)}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  selectedSubject === subject
                    ? 'bg-[#1B3A6B] text-white'
                    : 'bg-surface-container-low text-[#44474F] hover:bg-surface-container-high'
                }`}
              >
                {subject}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setShowMyGroups(false)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              !showMyGroups
                ? 'bg-[#1B3A6B] text-white'
                : 'bg-surface-container-low text-[#44474F]'
            }`}
          >
            All Groups
          </button>
          <button
            onClick={() => setShowMyGroups(true)}
            className={`px-4 py-2 rounded-lg transition-colors ${
              showMyGroups
                ? 'bg-[#1B3A6B] text-white'
                : 'bg-surface-container-low text-[#44474F]'
            }`}
          >
            My Groups ({MY_GROUPS.length})
          </button>
        </div>

        {filteredGroups.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGroups.map((group) => {
              const isMember = MY_GROUPS.some(g => g.id === group.id);
              return (
                <div
                  key={group.id}
                  className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB] hover:shadow-lg transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{group.image}</div>
                    <div className="flex items-center gap-2">
                      {group.isPrivate ? (
                        <Lock size={16} className="text-[#44474F]" />
                      ) : (
                        <Globe size={16} className="text-[#44474F]" />
                      )}
                      <span className="px-2 py-1 text-xs font-medium bg-[#D7E2FF] text-[#1B3A6B] rounded-full">
                        {group.subject}
                      </span>
                    </div>
                  </div>

                  <h3 className="font-semibold text-[#191c1d] mb-2">{group.name}</h3>
                  <p className="text-sm text-[#44474F] mb-4 line-clamp-2">{group.description}</p>

                  <div className="flex items-center gap-4 text-sm text-[#44474F] mb-4">
                    <div className="flex items-center gap-1">
                      <Users size={14} />
                      <span>{group.members}/{group.maxMembers}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{group.nextSession}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-sm text-[#44474F] mb-4">
                    <span>By {group.admin}</span>
                    {isMember && (
                      <span className="text-[#10B981] flex items-center gap-1">
                        <Award size={14} /> Member
                      </span>
                    )}
                  </div>

                  <button
                    className={`w-full py-3 rounded-xl transition-colors flex items-center justify-center gap-2 ${
                      isMember
                        ? 'bg-[#1B3A6B]/10 text-[#1B3A6B] hover:bg-[#1B3A6B]/20'
                        : 'bg-[#904D00] text-white hover:bg-[#6e3900]'
                    }`}
                  >
                    {isMember ? 'View Group' : 'Join Group'}
                    <ChevronRight size={18} />
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <Users className="mx-auto mb-4 text-[#44474F]" size={48} />
            <h3 className="text-xl font-semibold text-[#191c1d] mb-2">No groups found</h3>
            <p className="text-[#44474F] mb-6">Try adjusting your search or create a new group</p>
            <button className="inline-flex items-center gap-2 px-6 py-3 bg-[#904D00] text-white rounded-xl hover:bg-[#6e3900] transition-colors">
              <Plus size={18} />
              Create Group
            </button>
          </div>
        )}
      </main>
    </div>
  );
}
