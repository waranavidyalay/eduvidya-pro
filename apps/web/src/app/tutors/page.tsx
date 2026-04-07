'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, Filter, Star, Clock, Award, ChevronDown, MapPin } from 'lucide-react';

const mockTutors = [
  {
    id: '1',
    name: 'Priya Sharma',
    avatar: null,
    subjects: ['Mathematics', 'Physics'],
    boards: ['CBSE', 'ICSE'],
    languages: ['English', 'Hindi'],
    rating: 4.9,
    reviews: 234,
    experience: 8,
    hourlyRate: 500,
    location: 'Mumbai, Maharashtra',
    isVerified: true,
    aiMatch: 95,
    bio: 'Expert in Mathematics and Physics with 8+ years of teaching experience. Specializes in JEE and NEET preparation.',
  },
  {
    id: '2',
    name: 'Rahul Verma',
    avatar: null,
    subjects: ['Physics', 'Chemistry'],
    boards: ['CBSE', 'SSC'],
    languages: ['Hindi', 'English'],
    rating: 4.8,
    reviews: 189,
    experience: 5,
    hourlyRate: 450,
    location: 'Pune, Maharashtra',
    isVerified: true,
    aiMatch: 88,
    bio: 'Physics and Chemistry expert focusing on conceptual clarity. Former IITian with passion for teaching.',
  },
  {
    id: '3',
    name: 'Anita Desai',
    avatar: null,
    subjects: ['Biology', 'Zoology'],
    boards: ['CBSE', 'HSC'],
    languages: ['English', 'Marathi'],
    rating: 4.7,
    reviews: 156,
    experience: 6,
    hourlyRate: 400,
    location: 'Nagpur, Maharashtra',
    isVerified: true,
    aiMatch: 82,
    bio: 'Biology teacher with expertise in NEET preparation. Known for interactive teaching methods.',
  },
  {
    id: '4',
    name: 'Vikram Singh',
    avatar: null,
    subjects: ['Mathematics'],
    boards: ['CBSE', 'ICSE', 'SSC'],
    languages: ['English', 'Hindi'],
    rating: 4.6,
    reviews: 98,
    experience: 10,
    hourlyRate: 600,
    location: 'Nashik, Maharashtra',
    isVerified: false,
    aiMatch: 78,
    bio: 'Master Mathematics teacher with 10 years experience. Makes complex concepts simple and fun.',
  },
  {
    id: '5',
    name: 'Sunita Patil',
    avatar: null,
    subjects: ['Marathi', 'English'],
    boards: ['SSC', 'HSC'],
    languages: ['Marathi', 'English'],
    rating: 4.9,
    reviews: 312,
    experience: 12,
    hourlyRate: 350,
    location: 'Kolhapur, Maharashtra',
    isVerified: true,
    aiMatch: 91,
    bio: 'Language expert specializing in Marathi and English literature. PhD holder with innovative teaching style.',
  },
  {
    id: '6',
    name: 'Arun Joshi',
    avatar: null,
    subjects: ['History', 'Geography'],
    boards: ['SSC', 'HSC'],
    languages: ['Marathi', 'Hindi', 'English'],
    rating: 4.5,
    reviews: 78,
    experience: 7,
    hourlyRate: 300,
    location: 'Satara, Maharashtra',
    isVerified: true,
    aiMatch: 85,
    bio: 'Social Science expert with deep knowledge of Indian history and geography. Makes learning fun through storytelling.',
  },
];

const subjects = ['All Subjects', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Hindi', 'Marathi', 'History', 'Geography'];
const boards = ['All Boards', 'CBSE', 'ICSE', 'SSC', 'HSC'];
const sortOptions = [
  { value: 'relevance', label: 'Relevance' },
  { value: 'rating', label: 'Rating: High to Low' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
  { value: 'experience', label: 'Experience' },
];

export default function TutorsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All Subjects');
  const [selectedBoard, setSelectedBoard] = useState('All Boards');
  const [sortBy, setSortBy] = useState('relevance');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredTutors = mockTutors
    .filter((tutor) => {
      if (selectedSubject !== 'All Subjects' && !tutor.subjects.includes(selectedSubject)) return false;
      if (selectedBoard !== 'All Boards' && !tutor.boards.includes(selectedBoard)) return false;
      if (tutor.hourlyRate < priceRange[0] || tutor.hourlyRate > priceRange[1]) return false;
      if (searchQuery && !tutor.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      return true;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating - a.rating;
        case 'price_low': return a.hourlyRate - b.hourlyRate;
        case 'price_high': return b.hourlyRate - a.hourlyRate;
        case 'experience': return b.experience - a.experience;
        default: return b.aiMatch - a.aiMatch;
      }
    });

  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-surface-container-lowest border-b border-[#E5E7EB] px-6 py-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold text-[#1B3A6B]">Find Your Expert Tutor</h1>
            <span className="text-sm text-[#44474F]">{filteredTutors.length} tutors found</span>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#44474F]" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by name or subject..."
                className="w-full pl-10 pr-4 py-2.5 bg-surface-container-low border border-[#C4C6D0]/20 rounded-lg focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/20 outline-none"
              />
            </div>

            <div className="flex gap-3">
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="px-4 py-2.5 bg-surface-container-low border border-[#C4C6D0]/20 rounded-lg focus:border-[#1B3A6B] outline-none"
              >
                {subjects.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>

              <select
                value={selectedBoard}
                onChange={(e) => setSelectedBoard(e.target.value)}
                className="px-4 py-2.5 bg-surface-container-low border border-[#C4C6D0]/20 rounded-lg focus:border-[#1B3A6B] outline-none"
              >
                {boards.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`px-4 py-2.5 border rounded-lg flex items-center gap-2 transition-colors ${
                  showFilters ? 'bg-[#1B3A6B] text-white border-[#1B3A6B]' : 'border-[#C4C6D0]/20'
                }`}
              >
                <Filter size={18} />
                Filters
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2.5 bg-surface-container-low border border-[#C4C6D0]/20 rounded-lg focus:border-[#1B3A6B] outline-none"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {showFilters && (
          <div className="bg-surface-container-lowest rounded-xl p-6 mb-6 border border-[#E5E7EB]">
            <h3 className="font-semibold text-[#191c1d] mb-4">Price Range (₹/hour)</h3>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min={0}
                max={1000}
                step={50}
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="flex-1"
              />
              <span className="text-sm font-medium">₹{priceRange[0]} - ₹{priceRange[1]}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTutors.map((tutor) => (
            <div
              key={tutor.id}
              className="bg-surface-container-lowest rounded-2xl overflow-hidden border border-[#E5E7EB] hover:shadow-lg transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <div className="w-16 h-16 rounded-full bg-[#D7E2FF] flex items-center justify-center">
                      <span className="text-2xl font-bold text-[#1B3A6B]">{tutor.name[0]}</span>
                    </div>
                    {tutor.isVerified && (
                      <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#10B981] rounded-full flex items-center justify-center">
                        <Award className="text-white" size={14} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#191c1d]">{tutor.name}</h3>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {tutor.subjects.map((s) => (
                        <span key={s} className="px-2 py-0.5 bg-[#D7E2FF] text-[#1B3A6B] text-xs rounded-full">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  {tutor.aiMatch >= 90 && (
                    <div className="bg-[#FEE2E2] text-[#DC2626] text-xs font-medium px-2 py-1 rounded-full">
                      {tutor.aiMatch}% Match
                    </div>
                  )}
                </div>

                <p className="text-sm text-[#44474F] mb-4 line-clamp-2">{tutor.bio}</p>

                <div className="flex items-center gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Star className="text-yellow-400 fill-yellow-400" size={16} />
                    <span className="font-medium">{tutor.rating}</span>
                    <span className="text-[#44474F]">({tutor.reviews})</span>
                  </div>
                  <div className="flex items-center gap-1 text-[#44474F]">
                    <Clock size={16} />
                    <span>{tutor.experience}y exp</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-[#44474F] mb-4">
                  <MapPin size={14} />
                  <span>{tutor.location}</span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  {tutor.languages.map((lang) => (
                    <span key={lang} className="px-2 py-0.5 bg-surface-container-low text-xs rounded">
                      {lang}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#E5E7EB]">
                  <div>
                    <span className="text-2xl font-bold text-[#059669]">₹{tutor.hourlyRate}</span>
                    <span className="text-sm text-[#44474F]">/hour</span>
                  </div>
                  <Link
                    href={`/tutors/${tutor.id}`}
                    className="px-4 py-2 bg-[#904D00] text-white rounded-lg hover:bg-[#6e3900] transition-colors"
                  >
                    View Profile
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredTutors.length === 0 && (
          <div className="text-center py-12">
            <Search className="mx-auto mb-4 text-[#44474F]" size={48} />
            <h3 className="text-lg font-semibold text-[#191c1d] mb-2">No tutors found</h3>
            <p className="text-[#44474F]">Try adjusting your filters or search query</p>
          </div>
        )}
      </main>
    </div>
  );
}
