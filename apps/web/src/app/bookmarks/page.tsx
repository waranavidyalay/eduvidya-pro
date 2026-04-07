'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Bookmark, Search, Clock, BookOpen, Video, Play, 
  Trash2, ChevronRight, Filter, Star
} from 'lucide-react';

const BOOKMARKS = [
  {
    id: '1',
    type: 'video',
    title: 'Integration Techniques - Complete Guide',
    tutor: 'Prof. Priya Sharma',
    subject: 'Mathematics',
    duration: '45 min',
    thumbnail: '/math-video.jpg',
    savedDate: '2 hours ago',
  },
  {
    id: '2',
    type: 'course',
    title: 'Physics Class 10 - Complete Syllabus',
    tutor: 'Rahul Verma',
    lessons: 40,
    progress: 35,
    savedDate: 'Yesterday',
  },
  {
    id: '3',
    type: 'question',
    title: 'Quadratic Equations - Important Questions',
    subject: 'Mathematics',
    questions: 25,
    savedDate: '3 days ago',
  },
  {
    id: '4',
    type: 'video',
    title: 'Light - Reflection and Refraction',
    tutor: 'Rahul Verma',
    subject: 'Physics',
    duration: '30 min',
    thumbnail: '/physics-video.jpg',
    savedDate: '1 week ago',
  },
  {
    id: '5',
    type: 'test',
    title: 'JEE Main Mock Test - Set 1',
    questions: 90,
    time: '180 min',
    savedDate: '1 week ago',
  },
  {
    id: '6',
    type: 'session',
    title: 'Organic Chemistry - Reaction Mechanisms',
    tutor: 'Dr. Anita Desai',
    date: 'Mar 15, 2024',
    savedDate: '2 weeks ago',
  },
];

const FILTER_TYPES = ['All', 'Videos', 'Courses', 'Questions', 'Tests', 'Sessions'];

export default function BookmarksPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [sortBy, setSortBy] = useState('recent');

  const filteredBookmarks = BOOKMARKS.filter((bookmark) => {
    const matchesSearch = bookmark.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'All' || 
                       (selectedType === 'Videos' && bookmark.type === 'video') ||
                       (selectedType === 'Courses' && bookmark.type === 'course') ||
                       (selectedType === 'Questions' && bookmark.type === 'question') ||
                       (selectedType === 'Tests' && bookmark.type === 'test') ||
                       (selectedType === 'Sessions' && bookmark.type === 'session');
    return matchesSearch && matchesType;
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
            <Link href="/my-courses" className="text-[#44474F] hover:text-[#1B3A6B]">My Courses</Link>
            <Link href="/schedule" className="text-[#44474F] hover:text-[#1B3A6B]">Schedule</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center gap-3 mb-8">
          <Bookmark className="text-[#1B3A6B]" size={32} />
          <div>
            <h1 className="text-3xl font-bold text-[#1B3A6B]">Bookmarks</h1>
            <p className="text-[#44474F]">{BOOKMARKS.length} saved items</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#44474F]" size={20} />
            <input
              type="text"
              placeholder="Search bookmarks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-[#C4C6D0]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/20"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-3 border border-[#C4C6D0]/30 rounded-xl focus:outline-none"
          >
            <option value="recent">Most Recent</option>
            <option value="oldest">Oldest First</option>
            <option value="title">By Title</option>
          </select>
        </div>

        <div className="flex gap-2 flex-wrap mb-6">
          {FILTER_TYPES.map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                selectedType === type
                  ? 'bg-[#1B3A6B] text-white'
                  : 'bg-surface-container-low text-[#44474F] hover:bg-surface-container-high'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        {filteredBookmarks.length > 0 ? (
          <div className="space-y-3">
            {filteredBookmarks.map((bookmark) => (
              <div
                key={bookmark.id}
                className="bg-surface-container-lowest rounded-xl p-4 border border-[#E5E7EB] hover:shadow-sm transition-all flex items-center gap-4"
              >
                <div className={`w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  bookmark.type === 'video' ? 'bg-[#D7E2FF]' :
                  bookmark.type === 'course' ? 'bg-[#FEF3C7]' :
                  bookmark.type === 'question' ? 'bg-[#DCFCE7]' :
                  bookmark.type === 'test' ? 'bg-[#E9D5FF]' :
                  'bg-[#FED7AA]'
                }`}>
                  {bookmark.type === 'video' && <Video className="text-[#1B3A6B]" size={24} />}
                  {bookmark.type === 'course' && <BookOpen className="text-[#D97706]" size={24} />}
                  {bookmark.type === 'question' && <Star className="text-[#10B981]" size={24} />}
                  {bookmark.type === 'test' && <Play className="text-[#7C3AED]" size={24} />}
                  {bookmark.type === 'session' && <Video className="text-[#EA580C]" size={24} />}
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-[#191c1d] truncate">{bookmark.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-[#44474F] mt-1">
                    {'tutor' in bookmark && <span>{bookmark.tutor}</span>}
                    {'subject' in bookmark && <span>{bookmark.subject}</span>}
                    {'duration' in bookmark && <span>{bookmark.duration}</span>}
                    {'lessons' in bookmark && <span>{bookmark.lessons} lessons</span>}
                    {'questions' in bookmark && <span>{bookmark.questions} questions</span>}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-sm text-[#44474F]">{bookmark.savedDate}</span>
                  <button className="p-2 text-[#44474F] hover:text-[#BA1A1A] hover:bg-[#FEE2E2] rounded-lg transition-colors">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Bookmark className="mx-auto mb-4 text-[#44474F]" size={48} />
            <h3 className="text-xl font-semibold text-[#191c1d] mb-2">No bookmarks found</h3>
            <p className="text-[#44474F]">Save content to access it quickly later</p>
          </div>
        )}
      </main>
    </div>
  );
}
