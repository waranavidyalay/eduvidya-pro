'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  GraduationCap, BookOpen, Clock, Trophy, Target, ChevronRight,
  Play, CheckCircle, Star, Calendar, Users, FileText
} from 'lucide-react';

const EXAM_CATEGORIES = [
  { id: 'jee', name: 'JEE Main & Advanced', icon: '🎯', color: 'bg-[#904D00]', students: 45000, description: 'IIT JEE preparation with top educators' },
  { id: 'neet', name: 'NEET UG', icon: '🏥', color: 'bg-[#10B981]', students: 38000, description: 'Medical entrance exam preparation' },
  { id: 'mpsc', name: 'MPSC', icon: '🏛️', color: 'bg-[#1B3A6B]', students: 22000, description: 'Maharashtra Public Service Commission' },
  { id: 'ssc', name: 'SSC', icon: '📋', color: 'bg-[#7C3AED]', students: 35000, description: 'Staff Selection Commission exams' },
  { id: 'cbse', name: 'CBSE Board', icon: '📚', color: 'bg-[#EA580C]', students: 55000, description: 'Class 10 & 12 board preparation' },
  { id: 'upsc', name: 'UPSC', icon: '🌟', color: 'bg-[#BA1A1A]', students: 18000, description: 'Civil Services examination' },
];

const FEATURED_PREP = [
  { id: '1', title: 'JEE Main 2024 Complete Course', exam: 'JEE', rating: 4.9, students: 12500, duration: '200 hours', price: 2499 },
  { id: '2', title: 'NEET UG Biology Supercharger', exam: 'NEET', rating: 4.8, students: 8900, duration: '150 hours', price: 1999 },
  { id: '3', title: 'MPSC Rajyaseva Complete Prep', exam: 'MPSC', rating: 4.7, students: 5600, duration: '180 hours', price: 2999 },
  { id: '4', title: 'SSC CGL Tier 1 & 2', exam: 'SSC', rating: 4.9, students: 15200, duration: '120 hours', price: 1499 },
];

const QUICK_LINKS = [
  { id: '1', title: 'Previous Year Papers', icon: FileText, count: 2500 },
  { id: '2', title: 'Mock Tests', icon: Target, count: 500 },
  { id: '3', title: 'Video Lectures', icon: Play, count: 10000 },
  { id: '4', title: 'Live Sessions', icon: Calendar, count: 5000 },
];

const TOPICS = [
  { name: 'Physics', jee: 45, neet: 42, mpsc: 30, ssc: 25 },
  { name: 'Chemistry', jee: 44, neet: 45, mpsc: 35, ssc: 30 },
  { name: 'Mathematics', jee: 50, neet: 0, mpsc: 25, ssc: 20 },
  { name: 'Biology', jee: 0, neet: 50, mpsc: 20, ssc: 0 },
  { name: 'Current Affairs', jee: 10, neet: 5, mpsc: 50, ssc: 35 },
  { name: 'General Studies', jee: 15, neet: 10, mpsc: 60, ssc: 40 },
];

export default function ExamPrepPage() {
  const [selectedExam, setSelectedExam] = useState('all');

  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-white border-b border-[#C4C6D0]/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-[#1B3A6B]" />
              <span className="text-xl font-bold text-[#1B3A6B]">EduVidya Pro</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/courses" className="text-[#44474F] hover:text-[#1B3A6B]">Courses</Link>
              <Link href="/tests" className="text-[#44474F] hover:text-[#1B3A6B]">Tests</Link>
              <Link href="/exam-prep" className="text-[#1B3A6B] font-medium">Exam Prep</Link>
              <Link href="/tutors" className="text-[#44474F] hover:text-[#1B3A6B]">Tutors</Link>
            </nav>
            <Link href="/auth/login" className="px-4 py-2 bg-[#904D00] text-white rounded-lg hover:bg-[#6e3900] transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-[#1B3A6B] mb-4">
            Exam Preparation
          </h1>
          <p className="text-xl text-[#44474F] max-w-2xl mx-auto">
            Comprehensive preparation for JEE, NEET, MPSC, SSC, CBSE, and more
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.id}
              href={`/tests`}
              className="bg-surface-container-low rounded-xl p-4 text-center hover:shadow-md transition-shadow"
            >
              <link.icon className="w-8 h-8 mx-auto mb-2 text-[#1B3A6B]" />
              <p className="font-medium text-[#191c1d]">{link.title}</p>
              <p className="text-sm text-[#44474F]">{link.count}+</p>
            </Link>
          ))}
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-[#1B3A6B] mb-6">Choose Your Exam</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EXAM_CATEGORIES.map((exam) => (
              <button
                key={exam.id}
                onClick={() => setSelectedExam(exam.id)}
                className={`p-6 rounded-2xl border-2 text-left transition-all ${
                  selectedExam === exam.id
                    ? 'border-[#1B3A6B] bg-[#1B3A6B]/5'
                    : 'border-[#E5E7EB] hover:border-[#1B3A6B]'
                }`}
              >
                <div className="text-4xl mb-4">{exam.icon}</div>
                <h3 className="text-xl font-semibold text-[#191c1d] mb-2">{exam.name}</h3>
                <p className="text-sm text-[#44474F] mb-3">{exam.description}</p>
                <div className="flex items-center gap-2 text-sm text-[#44474F]">
                  <Users size={16} />
                  <span>{exam.students.toLocaleString()} students</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-[#1B3A6B] mb-6">Featured Courses</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_PREP.map((course) => (
              <div
                key={course.id}
                className="bg-surface-container-lowest rounded-xl border border-[#E5E7EB] overflow-hidden hover:shadow-lg transition-all"
              >
                <div className={`h-24 ${course.exam === 'JEE' ? 'bg-[#904D00]' : course.exam === 'NEET' ? 'bg-[#10B981]' : course.exam === 'MPSC' ? 'bg-[#1B3A6B]' : 'bg-[#7C3AED]'} flex items-center justify-center`}>
                  <Play className="text-white/80" size={32} />
                </div>
                <div className="p-4">
                  <span className="text-xs font-medium text-[#904D00]">{course.exam}</span>
                  <h3 className="font-semibold text-[#191c1d] mt-1 mb-2">{course.title}</h3>
                  <div className="flex items-center gap-3 text-sm text-[#44474F] mb-3">
                    <div className="flex items-center gap-1">
                      <Star className="text-amber-500" size={14} />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Users size={14} />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{course.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-[#1B3A6B]">₹{course.price}</span>
                    <Link
                      href={`/courses/${course.id}`}
                      className="px-3 py-1.5 bg-[#904D00] text-white text-sm rounded-lg hover:bg-[#6e3900] transition-colors"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-low rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-[#1B3A6B] mb-6">Syllabus Coverage</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[#E5E7EB]">
                  <th className="text-left py-3 px-4 text-sm font-medium text-[#44474F]">Subject</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#44474F]">JEE</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#44474F]">NEET</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#44474F]">MPSC</th>
                  <th className="text-right py-3 px-4 text-sm font-medium text-[#44474F]">SSC</th>
                </tr>
              </thead>
              <tbody>
                {TOPICS.map((topic, index) => (
                  <tr key={index} className="border-b border-[#E5E7EB] last:border-0">
                    <td className="py-3 px-4 font-medium text-[#191c1d]">{topic.name}</td>
                    <td className="text-right py-3 px-4 text-[#191c1d]">{topic.jee > 0 ? `${topic.jee}%` : '-'}</td>
                    <td className="text-right py-3 px-4 text-[#191c1d]">{topic.neet > 0 ? `${topic.neet}%` : '-'}</td>
                    <td className="text-right py-3 px-4 text-[#191c1d]">{topic.mpsc > 0 ? `${topic.mpsc}%` : '-'}</td>
                    <td className="text-right py-3 px-4 text-[#191c1d]">{topic.ssc > 0 ? `${topic.ssc}%` : '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-[#1B3A6B] to-[#002452] rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Start Your Preparation?</h2>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Join thousands of students who cleared their exams with EduVidya Pro
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/auth/register"
              className="px-8 py-3 bg-[#904D00] text-white font-semibold rounded-xl hover:bg-[#6e3900] transition-colors"
            >
              Get Started Free
            </Link>
            <Link
              href="/tests"
              className="px-8 py-3 bg-white/10 text-white font-semibold rounded-xl hover:bg-white/20 transition-colors"
            >
              View Test Series
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
