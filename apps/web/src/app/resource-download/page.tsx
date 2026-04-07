'use client';

import { useState } from 'react';
import { 
  Download, Folder, File, Video, Music, FileText,
  Search, Filter, HardDrive, Clock, Star, CheckCircle,
  Wifi, WifiOff, Cloud, CloudDownload, Trash2
} from 'lucide-react';

interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'video' | 'audio' | 'note';
  size: string;
  downloaded: boolean;
  downloadDate?: string;
  offlineAvailable: boolean;
  subject: string;
  chapter: string;
  rating: number;
}

const resources: Resource[] = [
  { id: '1', title: 'Quadratic Equations Complete Notes', type: 'pdf', size: '2.4 MB', downloaded: true, downloadDate: '2024-01-15', offlineAvailable: true, subject: 'Mathematics', chapter: 'Quadratic Equations', rating: 4.8 },
  { id: '2', title: 'Newton\'s Laws Video Lecture', type: 'video', size: '156 MB', downloaded: true, downloadDate: '2024-01-14', offlineAvailable: true, subject: 'Physics', chapter: 'Laws of Motion', rating: 4.9 },
  { id: '3', title: 'Chemical Bonding Mind Map', type: 'note', size: '1.2 MB', downloaded: false, offlineAvailable: false, subject: 'Chemistry', chapter: 'Chemical Bonding', rating: 4.6 },
  { id: '4', title: 'Periodic Table Audio', type: 'audio', size: '28 MB', downloaded: true, downloadDate: '2024-01-13', offlineAvailable: true, subject: 'Chemistry', chapter: 'Periodic Classification', rating: 4.3 },
  { id: '5', title: 'Cell Structure Diagrams', type: 'pdf', size: '5.8 MB', downloaded: false, offlineAvailable: false, subject: 'Biology', chapter: 'Cell Structure', rating: 4.7 },
  { id: '6', title: 'Algebra Formulas Sheet', type: 'note', size: '450 KB', downloaded: true, downloadDate: '2024-01-12', offlineAvailable: true, subject: 'Mathematics', chapter: 'Algebra', rating: 4.9 },
  { id: '7', title: 'Wave Optics Video', type: 'video', size: '245 MB', downloaded: false, offlineAvailable: false, subject: 'Physics', chapter: 'Optics', rating: 4.8 },
  { id: '8', title: 'English Grammar Guide', type: 'pdf', size: '890 KB', downloaded: false, offlineAvailable: false, subject: 'English', chapter: 'Grammar', rating: 4.5 },
];

const subjects = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English'];
const types = ['All', 'PDF', 'Video', 'Audio', 'Notes'];

export default function ResourceDownloadPage() {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedType, setSelectedType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'all' | 'downloaded'>('all');
  const [isOfflineMode, setIsOfflineMode] = useState(false);

  const filteredResources = resources.filter(r => {
    const matchesSubject = selectedSubject === 'All' || r.subject === selectedSubject;
    const matchesType = selectedType === 'All' || r.type.toUpperCase() === selectedType;
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesView = viewMode === 'all' || r.downloaded;
    return matchesSubject && matchesType && matchesSearch && matchesView;
  });

  const downloadedResources = resources.filter(r => r.downloaded);
  const totalSize = downloadedResources.reduce((acc, r) => {
    const size = parseFloat(r.size);
    const unit = r.size.replace(/[0-9.]/g, '');
    return acc + (unit === 'MB' ? size * 1024 : size);
  }, 0);

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'pdf': return <FileText className="w-5 h-5 text-red-400" />;
      case 'video': return <Video className="w-5 h-5 text-purple-400" />;
      case 'audio': return <Music className="w-5 h-5 text-green-400" />;
      case 'note': return <File className="w-5 h-5 text-blue-400" />;
      default: return <File className="w-5 h-5 text-slate-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Downloads & Offline</h1>
            <p className="text-slate-400">Download content for offline access</p>
          </div>
          <button
            onClick={() => setIsOfflineMode(!isOfflineMode)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              isOfflineMode ? 'bg-green-600 text-white' : 'bg-slate-700 text-slate-400'
            }`}
          >
            {isOfflineMode ? <WifiOff className="w-4 h-4" /> : <Wifi className="w-4 h-4" />}
            {isOfflineMode ? 'Offline Mode On' : 'Offline Mode'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <HardDrive className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{Math.round(totalSize / 1024)} MB</p>
                <p className="text-sm text-slate-400">Used Storage</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <Download className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{downloadedResources.length}</p>
                <p className="text-sm text-slate-400">Downloaded</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Cloud className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{resources.length}</p>
                <p className="text-sm text-slate-400">Available</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <CloudDownload className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">2.1 GB</p>
                <p className="text-sm text-slate-400">Storage Left</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700">
          <div className="p-4 border-b border-slate-700">
            <div className="flex flex-wrap gap-4 items-center">
              <div className="flex-1 min-w-[200px] relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search resources..."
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
              <div className="flex border border-slate-600 rounded-lg overflow-hidden">
                <button
                  onClick={() => setViewMode('all')}
                  className={`px-4 py-2 text-sm ${viewMode === 'all' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}
                >
                  All
                </button>
                <button
                  onClick={() => setViewMode('downloaded')}
                  className={`px-4 py-2 text-sm ${viewMode === 'downloaded' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:bg-slate-700'}`}
                >
                  Downloaded
                </button>
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-700">
            {filteredResources.map(resource => (
              <div key={resource.id} className="p-4 hover:bg-slate-700/30">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-700 rounded-lg flex items-center justify-center">
                    {getTypeIcon(resource.type)}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-medium text-white">{resource.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                      <span>{resource.subject}</span>
                      <span>•</span>
                      <span>{resource.chapter}</span>
                      <span>•</span>
                      <span>{resource.size}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm">{resource.rating}</span>
                  </div>
                  {resource.downloaded ? (
                    <div className="flex items-center gap-2">
                      {resource.offlineAvailable && (
                        <span className="flex items-center gap-1 text-xs text-green-400">
                          <CheckCircle className="w-3 h-3" /> Offline
                        </span>
                      )}
                      <button className="p-2 text-slate-400 hover:text-red-400">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500">
                      <Download className="w-4 h-4" /> Download
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
