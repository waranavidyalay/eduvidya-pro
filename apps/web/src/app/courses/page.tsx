'use client';

import Link from 'next/link';
import { Search, Filter, BookOpen, Clock, Users, Star, Play, GraduationCap } from 'lucide-react';

const COURSES = [
  { id: '1', title: 'Complete Mathematics for Class 10', tutor: 'Prof. Anjali Desai', subject: 'Mathematics', board: 'CBSE', rating: 4.9, students: 5234, duration: '24 hours', price: 2499, image: '📐' },
  { id: '2', title: 'Physics Fundamentals - Complete Course', tutor: 'Dr. Raj Sharma', subject: 'Physics', board: 'CBSE', rating: 4.8, students: 3892, duration: '32 hours', price: 2999, image: '⚡' },
  { id: '3', title: 'Chemistry Mastery for Class 12', tutor: 'Ms. Priya Singh', subject: 'Chemistry', board: 'CBSE', rating: 4.7, students: 2456, duration: '28 hours', price: 2799, image: '🧪' },
  { id: '4', title: 'Biology for NEET Preparation', tutor: 'Dr. Kavita Joshi', subject: 'Biology', board: 'NEET', rating: 4.9, students: 6123, duration: '45 hours', price: 4999, image: '🔬' },
  { id: '5', title: 'Marathi Grammar & Literature', tutor: 'Mr. Santosh More', subject: 'Marathi', board: 'SSC', rating: 4.6, students: 1890, duration: '18 hours', price: 1499, image: '📖' },
  { id: '6', title: 'History & Geography for SSC', tutor: 'Ms. Sunita Desai', subject: 'History', board: 'SSC', rating: 4.7, students: 2100, duration: '20 hours', price: 1799, image: '🌍' },
];

const SUBJECTS = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Marathi', 'History', 'Geography', 'English'];
const BOARDS = ['All Boards', 'CBSE', 'SSC', 'HSC', 'NEET', 'JEE'];

export default function CoursesPage() {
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
              <Link href="/tutors" className="text-[#44474F] hover:text-[#1B3A6B]">Find Tutors</Link>
              <Link href="/courses" className="text-[#1B3A6B] font-medium">Courses</Link>
              <Link href="/vidyabot" className="text-[#44474F] hover:text-[#1B3A6B]">VidyaBot</Link>
              <Link href="/tests" className="text-[#44474F] hover:text-[#1B3A6B]">Test Series</Link>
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
          <h1 className="text-3xl font-bold mb-2">Explore Our Courses</h1>
          <p className="text-white/80 mb-6">Learn from expert tutors with comprehensive video courses</p>
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#44474F]" />
              <input 
                type="text" 
                placeholder="Search courses..."
                className="w-full pl-12 pr-4 py-3 rounded-lg text-[#191c1d] placeholder:text-[#44474F]"
              />
            </div>
            <button className="bg-[#904D00] hover:bg-[#6e3900] px-6 py-3 rounded-lg font-semibold">
              Search
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-8">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-[#44474F]" />
            <span className="font-medium text-[#191c1d]">Filters:</span>
          </div>
          <select className="px-4 py-2 rounded-lg border border-[#C4C6D0]/20 bg-white">
            {BOARDS.map((board) => (
              <option key={board}>{board}</option>
            ))}
          </select>
          <select className="px-4 py-2 rounded-lg border border-[#C4C6D0]/20 bg-white">
            {SUBJECTS.map((subject) => (
              <option key={subject}>{subject}</option>
            ))}
          </select>
          <select className="px-4 py-2 rounded-lg border border-[#C4C6D0]/20 bg-white">
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Highest Rated</option>
            <option>Most Popular</option>
          </select>
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSES.map((course) => (
            <div key={course.id} className="bg-white rounded-xl border border-[#C4C6D0]/20 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-40 bg-gradient-to-br from-[#E8F4FD] to-[#d4ebfd] flex items-center justify-center text-6xl">
                {course.image}
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-1 bg-[#E8F4FD] text-[#1B3A6B] text-xs rounded-full">{course.board}</span>
                  <span className="px-2 py-1 bg-[#FFF4E6] text-[#904D00] text-xs rounded-full">{course.subject}</span>
                </div>
                <h3 className="font-semibold text-[#1B3A6B] mb-2 line-clamp-2">{course.title}</h3>
                <p className="text-sm text-[#44474F] mb-3">By {course.tutor}</p>
                <div className="flex items-center justify-between text-sm text-[#44474F] mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-[#904D00] text-[#904D00]" />
                    <span className="font-medium text-[#191c1d]">{course.rating}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{course.students.toLocaleString()} students</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.duration}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-[#C4C6D0]/20">
                  <span className="text-xl font-bold text-[#1B3A6B]">₹{course.price}</span>
                  <button className="px-4 py-2 bg-[#904D00] hover:bg-[#6e3900] text-white rounded-lg font-medium">
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="px-8 py-3 border-2 border-[#1B3A6B] text-[#1B3A6B] rounded-lg font-semibold hover:bg-[#1B3A6B] hover:text-white transition-colors">
            Load More Courses
          </button>
        </div>
      </div>
    </div>
  );
}