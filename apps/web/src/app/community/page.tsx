'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  MessageSquare, ThumbsUp, MessageCircle, Search, Filter,
  Plus, GraduationCap, Clock, User, BookOpen
} from 'lucide-react';

const FORUM_POSTS = [
  { id: '1', title: 'How to prepare for JEE Main 2026?', author: 'Rahul Sharma', avatar: 'RS', topic: 'JEE', replies: 24, likes: 45, time: '2 hours ago', preview: 'I need help creating a study plan for JEE Main. Any tips?' },
  { id: '2', title: 'Best books for Maharashtra HSC Physics', author: 'Priya Desai', avatar: 'PD', topic: 'HSC', replies: 18, likes: 32, time: '5 hours ago', preview: 'Which books are best for HSC Physics? NCERT or standard reference books?' },
  { id: '3', title: 'Mathematics doubt: Quadratic Equations', author: 'Amit Kumar', avatar: 'AK', topic: 'Mathematics', replies: 12, likes: 18, time: '1 day ago', preview: 'Can someone explain the discriminant formula?' },
  { id: '4', title: 'Study group for Class 10 SSC', author: 'Sneha Joshi', avatar: 'SJ', topic: 'SSC', replies: 56, likes: 89, time: '2 days ago', preview: 'Anyone interested in forming a study group for SSC preparation?' },
  { id: '5', title: 'NEET 2026: Biology important topics', author: 'Raj Patel', avatar: 'RP', topic: 'NEET', replies: 34, likes: 67, time: '3 days ago', preview: 'Which chapters have highest weightage in NEET Biology?' },
];

const TOPICS = ['All', 'JEE', 'NEET', 'SSC', 'HSC', 'Mathematics', 'Physics', 'Chemistry', 'Biology'];

export default function CommunityPage() {
  const [activeTopic, setActiveTopic] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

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
              <Link href="/dashboard/student" className="text-[#44474F] hover:text-[#1B3A6B]">Dashboard</Link>
              <Link href="/courses" className="text-[#44474F] hover:text-[#1B3A6B]">Courses</Link>
              <Link href="/tests" className="text-[#44474F] hover:text-[#1B3A6B]">Tests</Link>
              <Link href="/community" className="text-[#1B3A6B] font-medium">Community</Link>
            </nav>
            <Link href="/auth/login" className="text-[#1B3A6B] font-medium hover:underline">
              Login
            </Link>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero */}
        <div className="bg-gradient-to-r from-[#1B3A6B] to-[#002452] rounded-2xl p-8 mb-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Student Community</h1>
          <p className="text-white/80 mb-6">Connect with fellow students, ask questions, and share knowledge</p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#44474F]" />
              <input 
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search discussions..."
                className="w-full pl-12 pr-4 py-3 rounded-lg text-[#191c1d] placeholder:text-[#44474F]"
              />
            </div>
            <button className="px-6 py-3 bg-[#904D00] hover:bg-[#6e3900] rounded-lg font-semibold flex items-center gap-2">
              <Plus className="w-5 h-5" /> New Post
            </button>
          </div>
        </div>

        {/* Topics */}
        <div className="flex flex-wrap gap-2 mb-6">
          {TOPICS.map((topic) => (
            <button
              key={topic}
              onClick={() => setActiveTopic(topic)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activeTopic === topic 
                  ? 'bg-[#1B3A6B] text-white' 
                  : 'bg-white border border-[#C4C6D0]/20 text-[#44474F] hover:border-[#1B3A6B]'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Posts */}
          <div className="lg:col-span-3 space-y-4">
            {FORUM_POSTS.map((post) => (
              <div key={post.id} className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#1B3A6B] rounded-full flex items-center justify-center text-white font-semibold">
                    {post.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-2 py-1 bg-[#E8F4FD] text-[#1B3A6B] text-xs rounded-full">{post.topic}</span>
                      <span className="text-sm text-[#44474F] flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.time}
                      </span>
                    </div>
                    <h3 className="text-lg font-semibold text-[#1B3A6B] mb-2">{post.title}</h3>
                    <p className="text-[#44474F] mb-4">{post.preview}</p>
                    <div className="flex items-center gap-4 text-sm text-[#44474F]">
                      <span className="flex items-center gap-1">
                        <ThumbsUp className="w-4 h-4" /> {post.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageCircle className="w-4 h-4" /> {post.replies} replies
                      </span>
                      <span className="flex items-center gap-1">
                        <User className="w-4 h-4" /> {post.author}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h3 className="font-semibold text-[#1B3A6B] mb-4">Popular Topics</h3>
              <div className="space-y-2">
                {TOPICS.slice(1, 6).map((topic) => (
                  <div key={topic} className="flex items-center justify-between text-sm">
                    <span className="text-[#44474F]">{topic}</span>
                    <span className="text-[#904D00] font-medium">{Math.floor(Math.random() * 50) + 10} posts</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h3 className="font-semibold text-[#1B3A6B] mb-4">Community Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-[#44474F]">Total Members</span>
                  <span className="font-medium text-[#191c1d]">15,234</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#44474F]">Active Discussions</span>
                  <span className="font-medium text-[#191c1d]">1,245</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#44474F]">Questions Answered</span>
                  <span className="font-medium text-[#191c1d]">8,921</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}