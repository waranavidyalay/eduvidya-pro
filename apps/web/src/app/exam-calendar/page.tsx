'use client';

import { useState } from 'react';
import { 
  Calendar, Clock, BookOpen, MapPin, Bell, 
  ChevronLeft, ChevronRight, Filter, Search,
  CheckCircle, AlertCircle, Download
} from 'lucide-react';

interface Exam {
  id: string;
  name: string;
  date: string;
  time: string;
  duration: number;
  subject: string;
  board: string;
  location: string;
  status: 'upcoming' | 'completed' | 'missed';
  syllabus: string;
  notes?: string;
}

const exams: Exam[] = [
  { id: '1', name: 'Mathematics Final', date: '2024-01-25', time: '10:00 AM', duration: 180, subject: 'Mathematics', board: 'Maharashtra SSC', location: 'Warana Center', status: 'upcoming', syllabus: 'Chapters 1-5', notes: 'Bring calculator' },
  { id: '2', name: 'Physics Mid-term', date: '2024-01-22', time: '2:00 PM', duration: 120, subject: 'Physics', board: 'Maharashtra SSC', location: 'Warana Center', status: 'upcoming', syllabus: 'Chapters 1-3' },
  { id: '3', name: 'Chemistry Quiz', date: '2024-01-18', time: '11:00 AM', duration: 60, subject: 'Chemistry', board: 'Maharashtra SSC', location: 'Online', status: 'upcoming', syllabus: 'Chemical Bonding' },
  { id: '4', name: 'English Grammar Test', date: '2024-01-15', time: '10:00 AM', duration: 90, subject: 'English', board: 'Maharashtra SSC', location: 'Warana Center', status: 'completed', syllabus: 'Tenses, Articles' },
  { id: '5', name: 'Biology Unit Test', date: '2024-01-12', time: '9:00 AM', duration: 60, subject: 'Biology', board: 'Maharashtra SSC', location: 'Warana Center', status: 'completed', syllabus: 'Cell Structure' },
  { id: '6', name: 'Math Quarterly', date: '2024-01-10', time: '10:00 AM', duration: 180, subject: 'Mathematics', board: 'Maharashtra SSC', location: 'Warana Center', status: 'missed', syllabus: 'Algebra, Geometry' },
];

const subjects = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'];
const boards = ['All', 'Maharashtra SSC', 'CBSE', 'ICSE'];

export default function ExamCalendarPage() {
  const [selectedMonth, setSelectedMonth] = useState(new Date(2024, 0, 1));
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedBoard, setSelectedBoard] = useState('All');
  const [showAddReminder, setShowAddReminder] = useState<Exam | null>(null);

  const daysInMonth = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1, 0).getDate();
  const firstDay = new Date(selectedMonth.getFullYear(), selectedMonth.getMonth(), 1).getDay();

  const filteredExams = exams.filter(e => {
    const matchesSubject = selectedSubject === 'All' || e.subject === selectedSubject;
    const matchesBoard = selectedBoard === 'All' || e.board === selectedBoard;
    return matchesSubject && matchesBoard;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'upcoming': return { bg: 'bg-blue-500/20', text: 'text-blue-400', label: 'Upcoming' };
      case 'completed': return { bg: 'bg-green-500/20', text: 'text-green-400', label: 'Completed' };
      case 'missed': return { bg: 'bg-red-500/20', text: 'text-red-400', label: 'Missed' };
      default: return { bg: 'bg-slate-500/20', text: 'text-slate-400', label: status };
    }
  };

  const getExamsForDay = (day: number) => {
    const dateStr = `${selectedMonth.getFullYear()}-${String(selectedMonth.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return exams.filter(e => e.date === dateStr);
  };

  const upcomingCount = exams.filter(e => e.status === 'upcoming').length;
  const completedCount = exams.filter(e => e.status === 'completed').length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Exam Calendar</h1>
          <p className="text-slate-400">Track your upcoming exams and deadlines</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{upcomingCount}</p>
                <p className="text-sm text-slate-400">Upcoming</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{completedCount}</p>
                <p className="text-sm text-slate-400">Completed</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{subjects.length - 1}</p>
                <p className="text-sm text-slate-400">Subjects</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">3</p>
                <p className="text-sm text-slate-400">This Week</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700">
              <div className="p-4 border-b border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() - 1))} className="p-2 text-slate-400 hover:text-white">
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <h2 className="text-lg font-semibold text-white">
                    {selectedMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </h2>
                  <button onClick={() => setSelectedMonth(new Date(selectedMonth.getFullYear(), selectedMonth.getMonth() + 1))} className="p-2 text-slate-400 hover:text-white">
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-4">
                <div className="grid grid-cols-7 gap-1 mb-2">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-sm font-medium text-slate-400 py-2">{day}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: firstDay }).map((_, i) => (
                    <div key={`empty-${i}`} className="h-20"></div>
                  ))}
                  {Array.from({ length: daysInMonth }).map((_, i) => {
                    const day = i + 1;
                    const dayExams = getExamsForDay(day);
                    return (
                      <div key={day} className={`h-20 p-1 rounded-lg border ${dayExams.length > 0 ? 'bg-slate-700/50 border-purple-500/30' : 'bg-slate-900/30 border-slate-700'}`}>
                        <span className="text-sm text-slate-400">{day}</span>
                        {dayExams.slice(0, 2).map(e => (
                          <div key={e.id} className="text-xs truncate text-purple-400 mt-1">{e.name}</div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700 p-4">
              <h3 className="text-lg font-semibold text-white mb-4">Filters</h3>
              <div className="space-y-3">
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                >
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <select
                  value={selectedBoard}
                  onChange={(e) => setSelectedBoard(e.target.value)}
                  className="w-full px-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                >
                  {boards.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700">
              <div className="p-4 border-b border-slate-700">
                <h3 className="text-lg font-semibold text-white">Upcoming Exams</h3>
              </div>
              <div className="divide-y divide-slate-700 max-h-96 overflow-y-auto">
                {filteredExams.filter(e => e.status === 'upcoming').map(exam => {
                  const status = getStatusBadge(exam.status);
                  return (
                    <div key={exam.id} className="p-4 hover:bg-slate-700/30">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-white">{exam.name}</h4>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${status.bg} ${status.text}`}>{status.label}</span>
                      </div>
                      <div className="space-y-1 text-sm text-slate-400">
                        <p className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {exam.date}</p>
                        <p className="flex items-center gap-2"><Clock className="w-4 h-4" /> {exam.time} ({exam.duration} min)</p>
                        <p className="flex items-center gap-2"><MapPin className="w-4 h-4" /> {exam.location}</p>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <button onClick={() => setShowAddReminder(exam)} className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-500">
                          <Bell className="w-4 h-4" /> Remind
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-1 px-3 py-1.5 bg-slate-700 text-white rounded-lg text-sm hover:bg-slate-600">
                          <Download className="w-4 h-4" /> Syllabus
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {showAddReminder && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-md p-6">
              <h3 className="text-lg font-semibold text-white mb-2">Set Reminder</h3>
              <p className="text-slate-400 mb-4">You will be notified before {showAddReminder.name}</p>
              <div className="flex gap-2">
                <button onClick={() => setShowAddReminder(null)} className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600">Cancel</button>
                <button onClick={() => setShowAddReminder(null)} className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500">Set Reminder</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
