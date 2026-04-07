'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Calendar, Clock, Video, Users, BookOpen, MapPin, 
  ChevronLeft, ChevronRight, Plus, Filter
} from 'lucide-react';

const SCHEDULE_DATA = [
  {
    date: '2024-03-28',
    day: 'Thursday',
    sessions: [
      {
        id: '1',
        title: 'Mathematics - Integration',
        tutor: 'Prof. Priya Sharma',
        time: '10:00 AM',
        duration: 60,
        type: 'ONE_ON_ONE',
        meetingLink: '/sessions/1/live',
      },
      {
        id: '2',
        title: 'Physics - Optics',
        tutor: 'Rahul Verma',
        time: '2:00 PM',
        duration: 90,
        type: 'GROUP',
        meetingLink: '/sessions/2/live',
      },
    ],
  },
  {
    date: '2024-03-29',
    day: 'Friday',
    sessions: [
      {
        id: '3',
        title: 'Chemistry - Organic Reactions',
        tutor: 'Dr. Anita Desai',
        time: '11:00 AM',
        duration: 60,
        type: 'ONE_ON_ONE',
        meetingLink: '/sessions/3/live',
      },
    ],
  },
  {
    date: '2024-03-30',
    day: 'Saturday',
    sessions: [
      {
        id: '4',
        title: 'Biology - Cell Division',
        tutor: 'Dr. Meera Patel',
        time: '9:00 AM',
        duration: 60,
        type: 'GROUP',
        meetingLink: '/sessions/4/live',
      },
      {
        id: '5',
        title: 'English - Essay Writing',
        tutor: 'Ms. Sarah Johnson',
        time: '3:00 PM',
        duration: 90,
        type: 'WEBINAR',
        meetingLink: '/sessions/5/live',
      },
    ],
  },
  {
    date: '2024-03-31',
    day: 'Sunday',
    sessions: [
      {
        id: '6',
        title: 'Mathematics - Differential Equations',
        tutor: 'Prof. Priya Sharma',
        time: '10:00 AM',
        duration: 60,
        type: 'ONE_ON_ONE',
        meetingLink: '/sessions/6/live',
      },
    ],
  },
];

const HOURS = Array.from({ length: 14 }, (_, i) => i + 8); // 8 AM to 9 PM

export default function SchedulePage() {
  const [currentWeek, setCurrentWeek] = useState(0);
  const [view, setView] = useState<'week' | 'list'>('week');

  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() + currentWeek * 7);
  
  const getDaysOfWeek = () => {
    const days = [];
    for (let i = 0; i < 7; i++) {
      const day = new Date(weekStart);
      day.setDate(day.getDate() + i);
      days.push(day);
    }
    return days;
  };

  const daysOfWeek = getDaysOfWeek();

  const getSessionsForDay = (date: Date) => {
    const dateStr = date.toISOString().split('T')[0];
    const scheduleDay = SCHEDULE_DATA.find(s => s.date === dateStr);
    return scheduleDay?.sessions || [];
  };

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
            <Link href="/sessions" className="text-[#44474F] hover:text-[#1B3A6B]">Sessions</Link>
            <Link href="/tutors" className="text-[#44474F] hover:text-[#1B3A6B]">Tutors</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">Schedule</h1>
            <p className="text-[#44474F]">View your upcoming sessions</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-surface-container-low rounded-lg p-1">
              <button
                onClick={() => setView('week')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  view === 'week' ? 'bg-[#1B3A6B] text-white' : 'text-[#44474F]'
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setView('list')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  view === 'list' ? 'bg-[#1B3A6B] text-white' : 'text-[#44474F]'
                }`}
              >
                List
              </button>
            </div>
            <Link
              href="/tutors"
              className="flex items-center gap-2 px-4 py-2 bg-[#904D00] text-white rounded-lg hover:bg-[#6e3900] transition-colors"
            >
              <Plus size={18} />
              Book Session
            </Link>
          </div>
        </div>

        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setCurrentWeek(currentWeek - 1)}
            className="p-2 rounded-lg hover:bg-surface-container-low"
          >
            <ChevronLeft size={20} />
          </button>
          <h2 className="text-lg font-semibold">
            {daysOfWeek[0].toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </h2>
          <button
            onClick={() => setCurrentWeek(currentWeek + 1)}
            className="p-2 rounded-lg hover:bg-surface-container-low"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {view === 'week' ? (
          <div className="bg-surface-container-lowest rounded-2xl border border-[#E5E7EB] overflow-hidden">
            <div className="grid grid-cols-7 border-b border-[#E5E7EB]">
              {daysOfWeek.map((day, index) => (
                <div
                  key={index}
                  className="p-4 text-center border-r border-[#E5E7EB] last:border-r-0"
                >
                  <p className="text-sm text-[#44474F]">
                    {day.toLocaleDateString('en-US', { weekday: 'short' })}
                  </p>
                  <p className="text-xl font-semibold text-[#191c1d]">{day.getDate()}</p>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7 min-h-[600px]">
              {daysOfWeek.map((day, index) => {
                const sessions = getSessionsForDay(day);
                return (
                  <div
                    key={index}
                    className="border-r border-[#E5E7EB] last:border-r-0 p-2"
                  >
                    {sessions.map((session) => (
                      <div
                        key={session.id}
                        className="mb-2 p-2 bg-[#1B3A6B] text-white rounded-lg text-xs cursor-pointer hover:bg-[#002452] transition-colors"
                      >
                        <p className="font-medium truncate">{session.time}</p>
                        <p className="truncate">{session.title}</p>
                        <p className="opacity-75 truncate">{session.tutor}</p>
                      </div>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {SCHEDULE_DATA.map((day) => (
              <div key={day.date} className="bg-surface-container-lowest rounded-2xl p-6 border border-[#E5E7EB]">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="text-[#1B3A6B]" size={20} />
                  <h3 className="text-lg font-semibold text-[#191c1d]">
                    {day.day}, {new Date(day.date).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </h3>
                </div>
                {day.sessions.length > 0 ? (
                  <div className="space-y-3">
                    {day.sessions.map((session) => (
                      <div
                        key={session.id}
                        className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl"
                      >
                        <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center flex-shrink-0">
                          <Video className="text-[#1B3A6B]" size={20} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-[#191c1d]">{session.title}</h4>
                          <p className="text-sm text-[#44474F]">{session.tutor}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-2 text-sm text-[#44474F] mb-1">
                            <Clock size={14} />
                            <span>{session.time} ({session.duration} min)</span>
                          </div>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            session.type === 'ONE_ON_ONE' ? 'bg-[#D7E2FF] text-[#1B3A6B]' :
                            session.type === 'GROUP' ? 'bg-[#FEF3C7] text-[#D97706]' :
                            'bg-[#E9D5FF] text-[#7C3AED]'
                          }`}>
                            {session.type === 'ONE_ON_ONE' ? '1:1' : session.type === 'GROUP' ? 'Group' : 'Webinar'}
                          </span>
                        </div>
                        <Link
                          href={session.meetingLink}
                          className="px-4 py-2 bg-[#904D00] text-white rounded-lg hover:bg-[#6e3900] transition-colors"
                        >
                          Join
                        </Link>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[#44474F] text-center py-4">No sessions scheduled</p>
                )}
              </div>
            ))}
          </div>
        )}

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#D7E2FF] flex items-center justify-center">
              <Video className="text-[#1B3A6B]" size={20} />
            </div>
            <div>
              <p className="text-lg font-bold text-[#1B3A6B]">4</p>
              <p className="text-sm text-[#44474F]">Sessions this week</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#FEF3C7] flex items-center justify-center">
              <Clock className="text-[#D97706]" size={20} />
            </div>
            <div>
              <p className="text-lg font-bold text-[#D97706]">5h 30m</p>
              <p className="text-sm text-[#44474F]">Total time</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#DCFCE7] flex items-center justify-center">
              <BookOpen className="text-[#10B981]" size={20} />
            </div>
            <div>
              <p className="text-lg font-bold text-[#10B981]">3</p>
              <p className="text-sm text-[#44474F]">Subjects covered</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
