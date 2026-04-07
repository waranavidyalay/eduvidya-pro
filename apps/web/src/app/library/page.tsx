'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Search, Filter, Play, Clock, Users, BookOpen, Download,
  Star, GraduationCap, Lock, CheckCircle
} from 'lucide-react';

const VIDEOS = [
  { id: '1', title: 'Introduction to Quadratic Equations', subject: 'Mathematics', class: 'Class 10', board: 'CBSE', duration: '18:45', views: 12500, rating: 4.8, isPremium: false, thumbnail: '📐' },
  { id: '2', title: 'Newton\'s Laws of Motion - Complete Chapter', subject: 'Physics', class: 'Class 11', board: 'CBSE', duration: '42:30', views: 8900, rating: 4.9, isPremium: true, thumbnail: '⚡' },
  { id: '3', title: 'Chemical Bonding and Molecular Structure', subject: 'Chemistry', class: 'Class 11', board: 'CBSE', duration: '35:15', views: 7200, rating: 4.7, isPremium: true, thumbnail: '🧪' },
  { id: '4', title: 'Cell: The Basic Unit of Life', subject: 'Biology', class: 'Class 9', board: 'CBSE', duration: '28:00', views: 15000, rating: 4.9, isPremium: false, thumbnail: '🔬' },
  { id: '5', title: 'Maharashtra State History - SSC', subject: 'History', class: 'Class 10', board: 'SSC', duration: '25:30', views: 5600, rating: 4.6, isPremium: false, thumbnail: '🏛️' },
  { id: '6', title: 'Integration - Advanced Mathematics', subject: 'Mathematics', class: 'Class 12', board: 'HSC', duration: '55:00', views: 4200, rating: 4.8, isPremium: true, thumbnail: '∫' },
];

const SUBJECTS = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'History', 'Geography', 'Marathi', 'English'];
const CLASSES = ['All', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
const BOARDS = ['All Boards', 'CBSE', 'SSC', 'HSC', 'ICSE'];

export default function LibraryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedClass, setSelectedClass] = useState('All');

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-white border-b border-[#C4C6D0]/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-[#1B3A6B]" />
              <span className="text-xl font-bold text-[#1B3A6B]">EduVidya Pro</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/courses" className="text-[#44474F] hover:text-[#1B3A6B]">Courses</Link>
              <Link href="/library" className="text-[#1B3A6B] font-medium">Library</Link>
              <Link href="/tests" className="text-[#44474F] hover:text-[#1B3A6B]">Tests</Link>
              <Link href="/community" className="text-[#44474F] hover:text-[#1B3A6B]">Community</Link>
            </nav>
            <Link href="/auth/login" className="text-[#1B3A6B] font-medium hover:underline">
              Login
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero */}
        <div className="bg-gradient-to-r from-[#10B981] to-[#059669] rounded-2xl p-8 mb-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Video Content Library</h1>
          <p className="text-white/80 mb-6">10,000+ video lessons covering all subjects and boards</p>
          
          <div className="max-w-2xl relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#44474F]" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search for topics, chapters, concepts..."
              className="w-full pl-12 pr-4 py-3 rounded-lg text-[#191c1d] placeholder:text-[#44474F]"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-[#44474F]" />
            <span className="font-medium text-[#191c1d]">Filters:</span>
          </div>
          <select 
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-4 py-2 rounded-lg border border-[#C4C6D0]/20 bg-white"
          >
            {SUBJECTS.map(s => <option key={s}>{s}</option>)}
          </select>
          <select 
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="px-4 py-2 rounded-lg border border-[#C4C6D0]/20 bg-white"
          >
            {CLASSES.map(c => <option key={c}>{c}</option>)}
          </select>
          <select className="px-4 py-2 rounded-lg border border-[#C4C6D0]/20 bg-white">
            {BOARDS.map(b => <option key={b}>{b}</option>)}
          </select>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-4 rounded-xl border border-[#C4C6D0]/20 text-center">
            <p className="text-2xl font-bold text-[#1B3A6B]">10,000+</p>
            <p className="text-sm text-[#44474F]">Video Lessons</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#C4C6D0]/20 text-center">
            <p className="text-2xl font-bold text-[#1B3A6B]">1,00,000+</p>
            <p className="text-sm text-[#44474F]">Practice Questions</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#C4C6D0]/20 text-center">
            <p className="text-2xl font-bold text-[#1B3A6B]">500+</p>
            <p className="text-sm text-[#44474F]">Expert Tutors</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-[#C4C6D0]/20 text-center">
            <p className="text-2xl font-bold text-[#1B3A6B]">12</p>
            <p className="text-sm text-[#44474F]">Languages</p>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {VIDEOS.map((video) => (
            <div key={video.id} className="bg-white rounded-xl border border-[#C4C6D0]/20 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="relative h-40 bg-gradient-to-br from-[#E8F4FD] to-[#d4ebfd] flex items-center justify-center">
                <span className="text-5xl">{video.thumbnail}</span>
                {video.isPremium && (
                  <div className="absolute top-3 right-3 px-2 py-1 bg-[#904D00] text-white text-xs rounded-full flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Premium
                  </div>
                )}
                <button className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors">
                  <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 text-[#904D00] ml-1" />
                  </div>
                </button>
                <span className="absolute bottom-3 right-3 px-2 py-1 bg-black/70 text-white text-xs rounded">
                  {video.duration}
                </span>
              </div>
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 bg-[#E8F4FD] text-[#1B3A6B] text-xs rounded-full">{video.board}</span>
                  <span className="text-xs text-[#44474F]">{video.class}</span>
                </div>
                <h3 className="font-semibold text-[#1B3A6B] mb-2 line-clamp-2">{video.title}</h3>
                <p className="text-sm text-[#44474F] mb-3">{video.subject}</p>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-[#44474F]">
                    <Users className="w-4 h-4" />
                    <span>{video.views.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#904D00]">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-medium">{video.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="px-8 py-3 border-2 border-[#1B3A6B] text-[#1B3A6B] rounded-lg font-semibold hover:bg-[#1B3A6B] hover:text-white transition-colors">
            Load More Videos
          </button>
        </div>
      </div>
    </div>
  );
}