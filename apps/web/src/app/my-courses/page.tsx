'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  BookOpen, Clock, Play, CheckCircle, Lock, ChevronRight,
  Star, Users, Award, GraduationCap, Search, Filter
} from 'lucide-react';

const MY_COURSES = [
  {
    id: '1',
    title: 'Mathematics - Class 10 Complete',
    instructor: 'Prof. Priya Sharma',
    thumbnail: '/math-course.jpg',
    progress: 72,
    totalLessons: 45,
    completedLessons: 32,
    duration: '30 hours',
    rating: 4.9,
    students: 5230,
    lastAccessed: '2 hours ago',
    status: 'in_progress',
    nextLesson: 'Quadratic Equations - Word Problems',
  },
  {
    id: '2',
    title: 'Physics - Class 10 Complete',
    instructor: 'Rahul Verma',
    thumbnail: '/physics-course.jpg',
    progress: 45,
    totalLessons: 40,
    completedLessons: 18,
    duration: '25 hours',
    rating: 4.8,
    students: 4120,
    lastAccessed: 'Yesterday',
    status: 'in_progress',
    nextLesson: 'Light - Refraction',
  },
  {
    id: '3',
    title: 'Chemistry - Class 10 Complete',
    instructor: 'Dr. Anita Desai',
    thumbnail: '/chem-course.jpg',
    progress: 100,
    totalLessons: 35,
    completedLessons: 35,
    duration: '20 hours',
    rating: 4.7,
    students: 3890,
    lastAccessed: '1 week ago',
    status: 'completed',
    nextLesson: null,
  },
  {
    id: '4',
    title: 'Biology - Class 10 Complete',
    instructor: 'Dr. Meera Patel',
    thumbnail: '/bio-course.jpg',
    progress: 28,
    totalLessons: 38,
    completedLessons: 10,
    duration: '22 hours',
    rating: 4.9,
    students: 4560,
    lastAccessed: '3 days ago',
    status: 'in_progress',
    nextLesson: 'Cell Division - Mitosis',
  },
];

const COURSE_FILTERS = ['All', 'In Progress', 'Completed', 'Not Started'];

export default function MyCoursesPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredCourses = MY_COURSES.filter((course) => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'All' ||
                         (selectedFilter === 'In Progress' && course.status === 'in_progress') ||
                         (selectedFilter === 'Completed' && course.status === 'completed') ||
                         (selectedFilter === 'Not Started' && course.status === 'not_started');
    return matchesSearch && matchesFilter;
  });

  const inProgressCount = MY_COURSES.filter(c => c.status === 'in_progress').length;
  const completedCount = MY_COURSES.filter(c => c.status === 'completed').length;
  const totalHoursCompleted = 42;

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
            <Link href="/courses" className="text-[#44474F] hover:text-[#1B3A6B]">Explore Courses</Link>
            <Link href="/vidyabot" className="text-[#44474F] hover:text-[#1B3A6B]">VidyaBot</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">My Courses</h1>
          <p className="text-[#44474F]">Continue learning where you left off</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#D7E2FF] flex items-center justify-center">
              <BookOpen className="text-[#1B3A6B]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#1B3A6B]">{MY_COURSES.length}</p>
              <p className="text-sm text-[#44474F]">Enrolled</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#FEF3C7] flex items-center justify-center">
              <Clock className="text-[#D97706]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#D97706]">{inProgressCount}</p>
              <p className="text-sm text-[#44474F]">In Progress</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#DCFCE7] flex items-center justify-center">
              <CheckCircle className="text-[#10B981]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#10B981]">{completedCount}</p>
              <p className="text-sm text-[#44474F]">Completed</p>
            </div>
          </div>
          <div className="bg-surface-container-low rounded-xl p-4 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#E9D5FF] flex items-center justify-center">
              <Award className="text-[#7C3AED]" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-[#7C3AED]">{totalHoursCompleted}h</p>
              <p className="text-sm text-[#44474F]">Learning Time</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#44474F]" size={20} />
            <input
              type="text"
              placeholder="Search my courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-[#C4C6D0]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/20"
            />
          </div>
          <div className="flex gap-2">
            <div className="flex items-center bg-surface-container-low rounded-lg p-1">
              {COURSE_FILTERS.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setSelectedFilter(filter)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedFilter === filter
                      ? 'bg-[#1B3A6B] text-white'
                      : 'text-[#44474F] hover:bg-surface-container-high'
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
            <div className="flex items-center bg-surface-container-low rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'grid' ? 'bg-[#1B3A6B] text-white' : 'text-[#44474F]'
                }`}
              >
                <BookOpen size={18} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'bg-[#1B3A6B] text-white' : 'text-[#44474F]'
                }`}
              >
                <Filter size={18} />
              </button>
            </div>
          </div>
        </div>

        {filteredCourses.length > 0 ? (
          viewMode === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-[#E5E7EB]"
                >
                  <div className="h-32 bg-gradient-to-br from-[#1B3A6B] to-[#002452] relative">
                    {course.status === 'completed' && (
                      <div className="absolute top-3 right-3 bg-[#10B981] text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                        <CheckCircle size={14} /> Completed
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                        <BookOpen className="text-white" size={32} />
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-[#191c1d] mb-1 line-clamp-2">{course.title}</h3>
                    <p className="text-sm text-[#44474F] mb-3">{course.instructor}</p>
                    
                    <div className="flex items-center gap-2 text-sm text-[#44474F] mb-3">
                      <div className="flex items-center gap-1">
                        <Star size={14} className="text-amber-500" />
                        <span>{course.rating}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Users size={14} />
                        <span>{course.students.toLocaleString()}</span>
                      </div>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{course.duration}</span>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-[#44474F]">{course.completedLessons}/{course.totalLessons} lessons</span>
                        <span className="text-[#1B3A6B] font-medium">{course.progress}%</span>
                      </div>
                      <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            course.status === 'completed' ? 'bg-[#10B981]' : 'bg-[#1B3A6B]'
                          }`}
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                    </div>

                    {course.status === 'in_progress' && course.nextLesson && (
                      <div className="bg-surface-container-low rounded-lg p-3 mb-3">
                        <p className="text-xs text-[#44474F] mb-1">Next Lesson</p>
                        <p className="text-sm font-medium text-[#191c1d]">{course.nextLesson}</p>
                      </div>
                    )}

                    <Link
                      href={`/courses/${course.id}`}
                      className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl transition-colors ${
                        course.status === 'completed'
                          ? 'bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981]/20'
                          : 'bg-[#904D00] text-white hover:bg-[#6e3900]'
                      }`}
                    >
                      {course.status === 'completed' ? 'Review Course' : 'Continue Learning'}
                      <ChevronRight size={18} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {filteredCourses.map((course) => (
                <div
                  key={course.id}
                  className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-[#E5E7EB] flex gap-6"
                >
                  <div className="w-40 h-28 bg-gradient-to-br from-[#1B3A6B] to-[#002452] rounded-xl flex items-center justify-center flex-shrink-0">
                    <BookOpen className="text-white" size={32} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-[#191c1d] mb-1">{course.title}</h3>
                        <p className="text-sm text-[#44474F]">{course.instructor}</p>
                      </div>
                      {course.status === 'completed' && (
                        <span className="bg-[#10B981]/10 text-[#10B981] px-3 py-1 rounded-full text-sm font-medium">
                          Completed
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-4 text-sm text-[#44474F] mb-3">
                      <div className="flex items-center gap-1">
                        <Star size={14} className="text-amber-500" />
                        <span>{course.rating}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{course.duration}</span>
                      </div>
                      <span className="text-[#44474F]">Last accessed {course.lastAccessed}</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="flex-1">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-[#44474F]">Progress</span>
                          <span className="text-[#1B3A6B] font-medium">{course.progress}%</span>
                        </div>
                        <div className="h-2 bg-surface-container-high rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              course.status === 'completed' ? 'bg-[#10B981]' : 'bg-[#1B3A6B]'
                            }`}
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                      </div>
                      <Link
                        href={`/courses/${course.id}`}
                        className={`px-6 py-2 rounded-xl transition-colors ${
                          course.status === 'completed'
                            ? 'bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981]/20'
                            : 'bg-[#904D00] text-white hover:bg-[#6e3900]'
                        }`}
                      >
                        {course.status === 'completed' ? 'Review' : 'Continue'}
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="text-center py-16">
            <BookOpen className="mx-auto mb-4 text-[#44474F]" size={48} />
            <h3 className="text-xl font-semibold text-[#191c1d] mb-2">No courses found</h3>
            <p className="text-[#44474F] mb-6">Start learning by enrolling in a course</p>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#904D00] text-white rounded-xl hover:bg-[#6e3900] transition-colors"
            >
              Explore Courses
              <ChevronRight size={18} />
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}
