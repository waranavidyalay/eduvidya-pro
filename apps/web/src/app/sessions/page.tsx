'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Video, Calendar, Clock, Filter, Search, Star, 
  ChevronRight, Play, BookOpen, Users
} from 'lucide-react';

const SESSIONS_DATA = [
  {
    id: '1',
    title: 'Advanced Calculus - Integration Techniques',
    tutor: 'Prof. Priya Sharma',
    subject: 'Mathematics',
    date: 'Today',
    time: '4:00 PM',
    duration: 60,
    type: 'ONE_ON_ONE',
    status: 'SCHEDULED',
    price: 500,
    students: 1,
    maxStudents: 1,
  },
  {
    id: '2',
    title: 'Physics - Newton Laws & Applications',
    tutor: 'Rahul Verma',
    subject: 'Physics',
    date: 'Today',
    time: '6:00 PM',
    duration: 90,
    type: 'GROUP',
    status: 'SCHEDULED',
    price: 200,
    students: 12,
    maxStudents: 20,
  },
  {
    id: '3',
    title: 'Organic Chemistry - Reaction Mechanisms',
    tutor: 'Dr. Anita Desai',
    subject: 'Chemistry',
    date: 'Tomorrow',
    time: '10:00 AM',
    duration: 60,
    type: 'ONE_ON_ONE',
    status: 'SCHEDULED',
    price: 450,
    students: 1,
    maxStudents: 1,
  },
  {
    id: '4',
    title: 'Biology - Cell Structure & Functions',
    tutor: 'Dr. Meera Patel',
    subject: 'Biology',
    date: 'Tomorrow',
    time: '2:00 PM',
    duration: 60,
    type: 'GROUP',
    status: 'SCHEDULED',
    price: 180,
    students: 18,
    maxStudents: 25,
  },
  {
    id: '5',
    title: 'Mathematics - Probability & Statistics',
    tutor: 'Prof. Priya Sharma',
    subject: 'Mathematics',
    date: 'Mar 10',
    time: '11:00 AM',
    duration: 60,
    type: 'ONE_ON_ONE',
    status: 'COMPLETED',
    price: 500,
    students: 1,
    maxStudents: 1,
  },
  {
    id: '6',
    title: 'English - Essay Writing Workshop',
    tutor: 'Ms. Sarah Johnson',
    subject: 'English',
    date: 'Mar 8',
    time: '3:00 PM',
    duration: 90,
    type: 'WEBINAR',
    status: 'COMPLETED',
    price: 99,
    students: 45,
    maxStudents: 100,
  },
];

const SUBJECTS = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History', 'Geography'];
const SESSION_TYPES = ['All', 'One-on-One', 'Group', 'Webinar'];
const STATUS_FILTERS = ['All', 'Upcoming', 'Completed', 'Live'];

export default function SessionsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const filteredSessions = SESSIONS_DATA.filter((session) => {
    const matchesSearch = session.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         session.tutor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || session.subject === selectedSubject;
    const matchesType = selectedType === 'All' || 
                       (selectedType === 'One-on-One' && session.type === 'ONE_ON_ONE') ||
                       (selectedType === 'Group' && session.type === 'GROUP') ||
                       (selectedType === 'Webinar' && session.type === 'WEBINAR');
    const matchesStatus = selectedStatus === 'All' ||
                         (selectedStatus === 'Upcoming' && session.status === 'SCHEDULED') ||
                         (selectedStatus === 'Completed' && session.status === 'COMPLETED') ||
                         (selectedStatus === 'Live' && session.status === 'LIVE');
    return matchesSearch && matchesSubject && matchesType && matchesStatus;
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
            <Link href="/tutors" className="text-[#44474F] hover:text-[#1B3A6B]">Tutors</Link>
            <Link href="/courses" className="text-[#44474F] hover:text-[#1B3A6B]">Courses</Link>
            <Link href="/vidyabot" className="text-[#44474F] hover:text-[#1B3A6B]">VidyaBot</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">My Sessions</h1>
          <p className="text-[#44474F]">View and manage your tutoring sessions</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#44474F]" size={20} />
            <input
              type="text"
              placeholder="Search sessions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-[#C4C6D0]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/20"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-4 py-2 border border-[#C4C6D0]/30 rounded-lg focus:outline-none"
            >
              {SUBJECTS.map((subject) => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border border-[#C4C6D0]/30 rounded-lg focus:outline-none"
            >
              {SESSION_TYPES.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="px-4 py-2 border border-[#C4C6D0]/30 rounded-lg focus:outline-none"
            >
              {STATUS_FILTERS.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center">
              <Video className="text-[#1B3A6B]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1B3A6B]">3</p>
              <p className="text-sm text-[#44474F]">Upcoming</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#DCFCE7] flex items-center justify-center">
              <Calendar className="text-[#10B981]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#10B981]">12</p>
              <p className="text-sm text-[#44474F]">Completed</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FEF3C7] flex items-center justify-center">
              <Clock className="text-[#D97706]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#D97706]">₹2,450</p>
              <p className="text-sm text-[#44474F]">Total Spent</p>
            </div>
          </div>
        </div>

        {filteredSessions.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredSessions.map((session) => (
              <div
                key={session.id}
                className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-[#E5E7EB]"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      session.type === 'ONE_ON_ONE' ? 'bg-[#D7E2FF] text-[#1B3A6B]' :
                      session.type === 'GROUP' ? 'bg-[#FEF3C7] text-[#D97706]' :
                      'bg-[#E9D5FF] text-[#7C3AED]'
                    }`}>
                      {session.type === 'ONE_ON_ONE' ? '1:1' : session.type === 'GROUP' ? 'Group' : 'Webinar'}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      session.status === 'SCHEDULED' ? 'bg-[#D7E2FF] text-[#1B3A6B]' :
                      session.status === 'COMPLETED' ? 'bg-[#DCFCE7] text-[#10B981]' :
                      'bg-[#FEE2E2] text-[#BA1A1A]'
                    }`}>
                      {session.status === 'SCHEDULED' ? 'Upcoming' : session.status === 'COMPLETED' ? 'Completed' : 'Live'}
                    </span>
                  </div>
                  <p className="text-lg font-bold text-[#1B3A6B]">₹{session.price}</p>
                </div>

                <h3 className="font-semibold text-[#191c1d] mb-2">{session.title}</h3>
                <p className="text-sm text-[#44474F] mb-4">{session.tutor} • {session.subject}</p>

                <div className="flex items-center gap-4 text-sm text-[#44474F] mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{session.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={16} />
                    <span>{session.time} ({session.duration} min)</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={16} />
                    <span>{session.students}/{session.maxStudents}</span>
                  </div>
                </div>

                {session.status === 'SCHEDULED' && (
                  <Link
                    href={`/sessions/${session.id}/live`}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#904D00] text-white rounded-xl hover:bg-[#6e3900] transition-colors"
                  >
                    <Play size={18} />
                    Join Session
                  </Link>
                )}
                {session.status === 'COMPLETED' && (
                  <Link
                    href={`/sessions/${session.id}`}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-[#1B3A6B]/10 text-[#1B3A6B] rounded-xl hover:bg-[#1B3A6B]/20 transition-colors"
                  >
                    <Play size={18} />
                    Watch Recording
                  </Link>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Video className="mx-auto mb-4 text-[#44474F]" size={48} />
            <h3 className="text-xl font-semibold text-[#191c1d] mb-2">No sessions found</h3>
            <p className="text-[#44474F] mb-6">Try adjusting your filters or book a new session</p>
            <Link
              href="/tutors"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#904D00] text-white rounded-xl hover:bg-[#6e3900] transition-colors"
            >
              Find a Tutor
              <ChevronRight size={18} />
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
