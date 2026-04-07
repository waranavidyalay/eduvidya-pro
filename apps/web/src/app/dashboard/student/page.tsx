'use client';

import { useAuthStore } from '@/store';
import Link from 'next/link';
import { BookOpen, GraduationCap, MessageCircle, Trophy, Clock, ChevronRight, Star, Flame } from 'lucide-react';

const upcomingSessions = [
  { id: '1', tutor: 'Priya Sharma', subject: 'Mathematics', date: 'Today', time: '4:00 PM', status: 'upcoming' },
  { id: '2', tutor: 'Rahul Verma', subject: 'Physics', date: 'Tomorrow', time: '10:00 AM', status: 'upcoming' },
  { id: '3', tutor: 'Anita Desai', subject: 'Chemistry', date: 'Mar 29', time: '2:00 PM', status: 'upcoming' },
];

const subjectProgress = [
  { name: 'Mathematics', progress: 72, color: 'bg-[#904D00]' },
  { name: 'Physics', progress: 58, color: 'bg-[#1B3A6B]' },
  { name: 'Chemistry', progress: 45, color: 'bg-[#10B981]' },
  { name: 'Biology', progress: 83, color: 'bg-[#7C3AED]' },
];

const achievements = [
  { name: 'First Session', icon: '🎓', earned: true },
  { name: '7-Day Streak', icon: '🔥', earned: true },
  { name: 'Fast Learner', icon: '⚡', earned: true },
  { name: 'Quiz Master', icon: '🏆', earned: false },
];

const recommendedTutors = [
  { id: '1', name: 'Priya Sharma', subjects: ['Math', 'Physics'], rating: 4.9, reviews: 234, hourlyRate: 500, image: '/tutor1.jpg' },
  { id: '2', name: 'Rahul Verma', subjects: ['Physics', 'Chemistry'], rating: 4.8, reviews: 189, hourlyRate: 450, image: '/tutor2.jpg' },
  { id: '3', name: 'Anita Desai', subjects: ['Biology', 'Chemistry'], rating: 4.7, reviews: 156, hourlyRate: 400, image: '/tutor3.jpg' },
];

export default function StudentDashboard() {
  const { user } = useAuthStore();
  const firstName = user?.name?.split(' ')[0] || 'Student';

  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-surface-container-lowest border-b border-[#E5E7EB] px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
              <span className="text-white font-bold">EV</span>
            </div>
            <span className="font-bold text-[#1B3A6B]">EduVidya Pro</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/dashboard/student" className="text-[#1B3A6B] font-medium">Home</Link>
            <Link href="/tutors" className="text-[#44474F] hover:text-[#1B3A6B]">Tutors</Link>
            <Link href="/courses" className="text-[#44474F] hover:text-[#1B3A6B]">Courses</Link>
            <Link href="/vidyabot" className="text-[#44474F] hover:text-[#1B3A6B]">VidyaBot</Link>
          </nav>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#D7E2FF] flex items-center justify-center text-[#1B3A6B] font-semibold">
              {firstName[0]}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <div className="vidyabot-gradient rounded-2xl p-6 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[#89A5DD] mb-1">Welcome back,</p>
                  <h1 className="text-3xl font-bold mb-4">{firstName}! 👋</h1>
                  <p className="text-white/80 mb-4">Continue your learning journey</p>
                </div>
                <div className="flex gap-4">
                  <div className="bg-white/10 rounded-xl px-4 py-2 text-center">
                    <p className="text-2xl font-bold">1,250</p>
                    <p className="text-xs text-white/70">XP</p>
                  </div>
                  <div className="bg-white/10 rounded-xl px-4 py-2 text-center">
                    <div className="flex items-center justify-center gap-1">
                      <Flame className="text-orange-400" size={20} />
                      <p className="text-2xl font-bold">7</p>
                    </div>
                    <p className="text-xs text-white/70">Day Streak</p>
                  </div>
                  <div className="bg-white/10 rounded-xl px-4 py-2 text-center">
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-xs text-white/70">Level</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm">
            <h3 className="font-semibold text-[#191c1d] mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/tutors"
                className="flex flex-col items-center gap-2 p-4 bg-[#D7E2FF] rounded-xl hover:bg-[#C5D5F0] transition-colors"
              >
                <BookOpen className="text-[#1B3A6B]" size={28} />
                <span className="text-sm font-medium text-[#1B3A6B]">Book Tutor</span>
              </Link>
              <Link
                href="/vidyabot"
                className="flex flex-col items-center gap-2 p-4 bg-[#FEE2E2] rounded-xl hover:bg-[#FECACA] transition-colors"
              >
                <MessageCircle className="text-[#DC2626]" size={28} />
                <span className="text-sm font-medium text-[#DC2626]">Ask VidyaBot</span>
              </Link>
              <Link
                href="/tests"
                className="flex flex-col items-center gap-2 p-4 bg-[#D1FAE5] rounded-xl hover:bg-[#A7F3D0] transition-colors"
              >
                <Trophy className="text-[#059669]" size={28} />
                <span className="text-sm font-medium text-[#059669]">Take Test</span>
              </Link>
              <Link
                href="/courses"
                className="flex flex-col items-center gap-2 p-4 bg-[#FEF3C7] rounded-xl hover:bg-[#FDE68A] transition-colors"
              >
                <GraduationCap className="text-[#D97706]" size={28} />
                <span className="text-sm font-medium text-[#D97706]">Browse Courses</span>
              </Link>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2">
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-[#191c1d]">Upcoming Sessions</h2>
                <Link href="/sessions" className="text-sm text-[#1B3A6B] hover:underline flex items-center gap-1">
                  View All <ChevronRight size={16} />
                </Link>
              </div>
              {upcomingSessions.length > 0 ? (
                <div className="space-y-3">
                  {upcomingSessions.map((session) => (
                    <div
                      key={session.id}
                      className="flex items-center gap-4 p-4 bg-surface-container-low rounded-xl"
                    >
                      <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center">
                        <BookOpen className="text-[#1B3A6B]" size={24} />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-[#191c1d]">{session.tutor}</h4>
                        <p className="text-sm text-[#44474F]">{session.subject}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-[#191c1d]">{session.date}</p>
                        <p className="text-sm text-[#44474F]">{session.time}</p>
                      </div>
                      <Link
                        href={`/sessions/${session.id}/live`}
                        className="px-4 py-2 bg-[#904D00] text-white rounded-lg hover:bg-[#6e3900] transition-colors"
                      >
                        Join
                      </Link>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-[#44474F]">
                  <Clock className="mx-auto mb-2" size={32} />
                  <p>No upcoming sessions</p>
                  <Link href="/tutors" className="text-[#1B3A6B] hover:underline">
                    Book a session
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm mb-6">
              <h2 className="font-semibold text-[#191c1d] mb-4">Subject Progress</h2>
              <div className="space-y-4">
                {subjectProgress.map((subject) => (
                  <div key={subject.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-sm text-[#191c1d]">{subject.name}</span>
                      <span className="text-sm text-[#44474F]">{subject.progress}%</span>
                    </div>
                    <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
                      <div
                        className={`h-full ${subject.color} rounded-full`}
                        style={{ width: `${subject.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-[#191c1d]">Achievements</h2>
                <Link href="/achievements" className="text-sm text-[#1B3A6B] hover:underline">View All</Link>
              </div>
              <Link href="/achievements">
                <div className="grid grid-cols-4 gap-3">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.name}
                      className={`text-center p-2 rounded-lg cursor-pointer hover:scale-105 transition-transform ${
                        achievement.earned
                          ? 'bg-[#D1FAE5]'
                          : 'bg-surface-container-low opacity-50'
                      }`}
                      title={achievement.name}
                    >
                      <span className="text-2xl">{achievement.icon}</span>
                    </div>
                  ))}
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-[#191c1d]">Recommended Tutors</h2>
            <Link href="/tutors" className="text-sm text-[#1B3A6B] hover:underline flex items-center gap-1">
              View All <ChevronRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendedTutors.map((tutor) => (
              <div key={tutor.id} className="p-4 border border-[#E5E7EB] rounded-xl hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center">
                    <span className="text-[#1B3A6B] font-semibold">{tutor.name[0]}</span>
                  </div>
                  <div>
                    <h4 className="font-medium text-[#191c1d]">{tutor.name}</h4>
                    <p className="text-sm text-[#44474F]">{tutor.subjects.join(', ')}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1">
                    <Star className="text-yellow-400 fill-yellow-400" size={16} />
                    <span className="text-sm font-medium">{tutor.rating}</span>
                    <span className="text-sm text-[#44474F]">({tutor.reviews})</span>
                  </div>
                  <span className="text-sm font-semibold text-[#059669]">₹{tutor.hourlyRate}/hr</span>
                </div>
                <Link
                  href={`/tutors/${tutor.id}`}
                  className="block w-full py-2 text-center bg-[#1B3A6B] text-white rounded-lg hover:bg-[#002452] transition-colors"
                >
                  View Profile
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
