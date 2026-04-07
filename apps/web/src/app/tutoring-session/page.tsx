'use client';

import { useState } from 'react';
import { 
  Calendar, Clock, Video, Star, Filter, Search,
  ChevronLeft, ChevronRight, User, Award, Users,
  BookOpen, IndianRupee, CheckCircle, Heart
} from 'lucide-react';

interface Tutor {
  id: string;
  name: string;
  avatar: string;
  subjects: string[];
  rating: number;
  reviews: number;
  experience: string;
  price: number;
  sessions: number;
  about: string;
  availability: string[];
  badges: string[];
}

const tutors: Tutor[] = [
  { id: '1', name: 'Prof. Rajesh Sharma', avatar: 'RS', subjects: ['Mathematics'], rating: 4.9, reviews: 245, experience: '15 years', price: 500, sessions: 1200, about: 'Ex-IIT professor with expertise in JEE Mathematics', availability: ['Mon', 'Wed', 'Fri'], badges: ['⭐ Top Rated', '🎓 IIT Expert'] },
  { id: '2', name: 'Dr. Priya Patel', avatar: 'PP', subjects: ['Physics'], rating: 4.8, reviews: 189, experience: '12 years', price: 450, sessions: 890, about: 'PhD in Physics, specializing in conceptual clarity', availability: ['Tue', 'Thu', 'Sat'], badges: ['🎓 PhD', '📚 Expert'] },
  { id: '3', name: 'Mr. Amit Kumar', avatar: 'AK', subjects: ['Chemistry'], rating: 4.7, reviews: 156, experience: '10 years', price: 400, sessions: 650, about: 'Expert in Organic Chemistry with innovative teaching methods', availability: ['Mon', 'Tue', 'Wed'], badges: ['🧪 Lab Expert'] },
  { id: '4', name: 'Ms. Sneha Joshi', avatar: 'SJ', subjects: ['Biology'], rating: 4.9, reviews: 312, experience: '8 years', price: 350, sessions: 1450, about: 'Medical graduate with passion for teaching', availability: ['Wed', 'Thu', 'Fri', 'Sat'], badges: ['⭐ Top Rated', '🏥 Medical'] },
  { id: '5', name: 'Mrs. Anjali Desai', avatar: 'AD', subjects: ['English', 'Marathi'], rating: 4.6, reviews: 98, experience: '6 years', price: 300, sessions: 420, about: 'Language expert with creative writing specialization', availability: ['Mon', 'Fri', 'Sat'], badges: ['📝 Author'] },
];

const timeSlots = ['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'];

export default function TutoringSessionPage() {
  const [selectedTutor, setSelectedTutor] = useState<Tutor | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showBookingModal, setShowBookingModal] = useState(false);

  const filteredTutors = tutors.filter(t => {
    const matchesSubject = selectedSubject === 'All' || t.subjects.includes(selectedSubject);
    const matchesSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         t.subjects.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSubject && matchesSearch;
  });

  const subjects = ['All', ...new Set(tutors.flatMap(t => t.subjects))];

  const handleBookSession = (tutor: Tutor) => {
    setSelectedTutor(tutor);
    setShowBookingModal(true);
  };

  const generateCalendarDays = () => {
    const today = new Date();
    const days = [];
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    return days;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Book 1:1 Tutoring Session</h1>
          <p className="text-slate-400">Book a personalized session with expert tutors</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{tutors.length}</p>
                <p className="text-sm text-slate-400">Expert Tutors</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">4.8</p>
                <p className="text-sm text-slate-400">Avg Rating</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Video className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">500+</p>
                <p className="text-sm text-slate-400">Sessions Today</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <IndianRupee className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">₹300</p>
                <p className="text-sm text-slate-400">Starting Price</p>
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
                  placeholder="Search tutors..."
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
            </div>
          </div>

          <div className="p-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredTutors.map(tutor => (
                <div key={tutor.id} className="bg-slate-900/50 rounded-xl p-4 border border-slate-700 hover:border-purple-500/50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                      {tutor.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-semibold text-white">{tutor.name}</h3>
                        <div className="flex items-center gap-1 text-yellow-400">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="font-medium">{tutor.rating}</span>
                          <span className="text-slate-400 text-sm">({tutor.reviews})</span>
                        </div>
                      </div>
                      <p className="text-sm text-purple-400 mb-1">{tutor.subjects.join(', ')}</p>
                      <p className="text-xs text-slate-500 mb-2">{tutor.about}</p>
                      <div className="flex flex-wrap gap-1 mb-3">
                        {tutor.badges.map((badge, i) => (
                          <span key={i} className="px-2 py-0.5 bg-slate-700 text-slate-300 text-xs rounded-full">{badge}</span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-sm text-slate-400 mb-3">
                        <span className="flex items-center gap-1"><Award className="w-4 h-4" /> {tutor.experience}</span>
                        <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {tutor.sessions} sessions</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xl font-bold text-green-400">₹{tutor.price}</span>
                          <span className="text-slate-400 text-sm">/hour</span>
                        </div>
                        <button
                          onClick={() => handleBookSession(tutor)}
                          className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500 font-medium"
                        >
                          Book Session
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {showBookingModal && selectedTutor && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-lg">
              <div className="p-4 border-b border-slate-700">
                <h2 className="text-lg font-semibold text-white">Book Session with {selectedTutor.name}</h2>
              </div>
              <div className="p-4">
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-slate-400 mb-2">Select Date</h3>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {generateCalendarDays().map((date, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedDate(date)}
                        className={`flex-shrink-0 w-16 h-16 rounded-lg p-2 text-center transition-colors ${
                          selectedDate?.toDateString() === date.toDateString()
                            ? 'bg-purple-600 text-white'
                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        }`}
                      >
                        <div className="text-xs">{date.toLocaleDateString('en-US', { weekday: 'short' })}</div>
                        <div className="text-lg font-bold">{date.getDate()}</div>
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mb-4">
                  <h3 className="text-sm font-medium text-slate-400 mb-2">Select Time</h3>
                  <div className="grid grid-cols-4 gap-2">
                    {timeSlots.map(time => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2 rounded-lg text-sm transition-colors ${
                          selectedTime === time
                            ? 'bg-purple-600 text-white'
                            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="p-3 bg-slate-900/50 rounded-lg mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Session Price</span>
                    <span className="text-white font-medium">₹{selectedTutor.price}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setShowBookingModal(false)}
                    className="flex-1 px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600"
                  >
                    Cancel
                  </button>
                  <button
                    disabled={!selectedDate || !selectedTime}
                    className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Confirm Booking
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
