'use client';

import { useState } from 'react';
import { 
  Download, FileText, Video, BookOpen, Search, 
  Folder, File, Eye, Clock, Star, ChevronRight,
  Grid, List, Filter, HardDrive, Image, FileAudio
} from 'lucide-react';

interface Material {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'note' | 'audio';
  subject: string;
  chapter: string;
  size: string;
  duration?: string;
  downloads: number;
  rating: number;
  uploadedBy: string;
  date: string;
  thumbnail?: string;
}

const materials: Material[] = [
  { id: '1', title: 'Quadratic Equations Complete Notes', type: 'pdf', subject: 'Mathematics', chapter: 'Quadratic Equations', size: '2.4 MB', downloads: 4520, rating: 4.8, uploadedBy: 'Prof. Sharma', date: '2024-01-15' },
  { id: '2', title: 'Newton\'s Laws Video Lecture', type: 'video', subject: 'Physics', chapter: 'Laws of Motion', size: '156 MB', duration: '45:20', downloads: 2890, rating: 4.9, uploadedBy: 'Dr. Patel', date: '2024-01-14' },
  { id: '3', title: 'Chemical Bonding Mind Map', type: 'note', subject: 'Chemistry', chapter: 'Chemical Bonding', size: '1.2 MB', downloads: 3200, rating: 4.6, uploadedBy: 'Ms. Deshmukh', date: '2024-01-13' },
  { id: '4', title: 'Cell Structure Diagrams', type: 'pdf', subject: 'Biology', chapter: 'Cell Structure', size: '5.8 MB', downloads: 2100, rating: 4.7, uploadedBy: 'Dr. Kulkarni', date: '2024-01-12' },
  { id: '5', title: 'English Grammar Tenses Guide', type: 'pdf', subject: 'English', chapter: 'Tenses', size: '890 KB', downloads: 5600, rating: 4.5, uploadedBy: 'Mrs. Rao', date: '2024-01-11' },
  { id: '6', title: 'Marathi Vyakaran (व्याकरण)', type: 'pdf', subject: 'Marathi', chapter: 'Vyakaran', size: '1.5 MB', downloads: 1800, rating: 4.4, uploadedBy: 'श्री. जोशी', date: '2024-01-10' },
  { id: '7', title: 'Wave Optics Detailed Notes', type: 'pdf', subject: 'Physics', chapter: 'Optics', size: '3.2 MB', downloads: 1650, rating: 4.8, uploadedBy: 'Dr. Patel', date: '2024-01-09' },
  { id: '8', title: 'Periodic Table Audio Lecture', type: 'audio', subject: 'Chemistry', chapter: 'Periodic Classification', size: '28 MB', duration: '32:15', downloads: 980, rating: 4.3, uploadedBy: 'Prof. Mehta', date: '2024-01-08' },
  { id: '9', title: 'Algebra Formulas Sheet', type: 'note', subject: 'Mathematics', chapter: 'Algebra', size: '450 KB', downloads: 6200, rating: 4.9, uploadedBy: 'Prof. Sharma', date: '2024-01-07' },
  { id: '10', title: 'Human Heart Diagram', type: 'pdf', subject: 'Biology', chapter: 'Human Body', size: '1.8 MB', downloads: 2400, rating: 4.6, uploadedBy: 'Dr. Kulkarni', date: '2024-01-06' },
];

const folders = [
  { id: '1', name: 'Mathematics', count: 145, icon: '📐' },
  { id: '2', name: 'Physics', count: 132, icon: '⚛️' },
  { id: '3', name: 'Chemistry', count: 128, icon: '🧪' },
  { id: '4', name: 'Biology', count: 112, icon: '🧬' },
  { id: '5', name: 'English', count: 89, icon: '📚' },
  { id: '6', name: 'Marathi', count: 76, icon: 'मराठी' },
  { id: '7', name: 'Hindi', count: 68, icon: 'हिंदी' },
];

const subjects = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Marathi', 'Hindi'];
const types = ['All', 'PDF', 'Video', 'Notes', 'Audio'];

export default function StudyMaterialsPage() {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedFolder, setSelectedFolder] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<'downloads' | 'rating' | 'date'>('downloads');

  const filteredMaterials = materials.filter(mat => {
    const matchesSubject = selectedSubject === 'All' || mat.subject === selectedSubject;
    const matchesType = selectedType === 'All' || mat.type.toUpperCase() === selectedType;
    const matchesSearch = mat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         mat.chapter.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFolder = !selectedFolder || 
      folders.find(f => f.id === selectedFolder)?.name === mat.subject;
    return matchesSubject && matchesType && matchesSearch && matchesFolder;
  }).sort((a, b) => {
    if (sortBy === 'downloads') return b.downloads - a.downloads;
    if (sortBy === 'rating') return b.rating - a.rating;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="w-5 h-5 text-red-400" />;
      case 'video': return <Video className="w-5 h-5 text-purple-400" />;
      case 'note': return <BookOpen className="w-5 h-5 text-blue-400" />;
      case 'audio': return <FileAudio className="w-5 h-5 text-green-400" />;
      default: return <File className="w-5 h-5 text-slate-400" />;
    }
  };

  const getTypeBg = (type: string) => {
    switch (type) {
      case 'pdf': return 'bg-red-500/20';
      case 'video': return 'bg-purple-500/20';
      case 'note': return 'bg-blue-500/20';
      case 'audio': return 'bg-green-500/20';
      default: return 'bg-slate-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Study Materials</h1>
          <p className="text-slate-400">Download PDF notes, video lectures, and practice resources</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <HardDrive className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">850+</p>
                <p className="text-sm text-slate-400">Resources</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Download className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">45K+</p>
                <p className="text-sm text-slate-400">Downloads</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Video className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">120+</p>
                <p className="text-sm text-slate-400">Video Lectures</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">4.7</p>
                <p className="text-sm text-slate-400">Avg Rating</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="lg:w-64">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700 p-4">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <Folder className="w-5 h-5" /> Folders
              </h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedFolder(null)}
                  className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                    !selectedFolder ? 'bg-purple-600 text-white' : 'text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  All Materials
                </button>
                {folders.map(folder => (
                  <button
                    key={folder.id}
                    onClick={() => setSelectedFolder(folder.id)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-center justify-between ${
                      selectedFolder === folder.id ? 'bg-purple-600 text-white' : 'text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    <span>{folder.icon} {folder.name}</span>
                    <span className="text-xs bg-slate-600 px-2 py-0.5 rounded-full">{folder.count}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700">
              <div className="p-4 border-b border-slate-700">
                <div className="flex flex-wrap gap-4 items-center">
                  <div className="flex-1 min-w-[200px] relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search materials..."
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
                  <select
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                    className="px-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  >
                    {types.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="px-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
                  >
                    <option value="downloads">Most Popular</option>
                    <option value="rating">Top Rated</option>
                    <option value="date">Recent</option>
                  </select>
                  <div className="flex border border-slate-600 rounded-lg overflow-hidden">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 ${viewMode === 'grid' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}
                    >
                      <Grid className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 ${viewMode === 'list' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}
                    >
                      <List className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-4">
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredMaterials.map(material => (
                      <div
                        key={material.id}
                        className="bg-slate-900/50 rounded-lg p-4 border border-slate-700 hover:border-purple-500/50 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${getTypeBg(material.type)}`}>
                            {getTypeIcon(material.type)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-white truncate mb-1">{material.title}</h3>
                            <p className="text-sm text-slate-400 mb-2">{material.subject} • {material.chapter}</p>
                            <div className="flex flex-wrap gap-2 text-xs text-slate-500 mb-3">
                              <span>{material.size}</span>
                              {material.duration && <span>• {material.duration}</span>}
                              <span>• {material.downloads.toLocaleString()} downloads</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1 text-yellow-400">
                                <Star className="w-3 h-3 fill-current" />
                                <span className="text-xs font-medium">{material.rating}</span>
                              </div>
                              <div className="flex gap-2">
                                <button className="p-1.5 text-slate-400 hover:text-white transition-colors">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button className="p-1.5 text-slate-400 hover:text-green-400 transition-colors">
                                  <Download className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredMaterials.map(material => (
                      <div
                        key={material.id}
                        className="bg-slate-900/50 rounded-lg p-3 border border-slate-700 hover:border-purple-500/50 transition-colors flex items-center gap-4"
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${getTypeBg(material.type)}`}>
                          {getTypeIcon(material.type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-white truncate">{material.title}</h3>
                          <p className="text-xs text-slate-400">{material.subject} • {material.chapter}</p>
                        </div>
                        <div className="text-xs text-slate-500">{material.size}</div>
                        <div className="flex items-center gap-1 text-yellow-400">
                          <Star className="w-3 h-3 fill-current" />
                          <span className="text-xs">{material.rating}</span>
                        </div>
                        <button className="p-2 text-slate-400 hover:text-green-400 transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {filteredMaterials.length === 0 && (
                  <div className="text-center py-12">
                    <Folder className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400">No materials found</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
