'use client';

import { useState } from 'react';
import { 
  MessageCircle, ThumbsUp, ThumbsDown, Reply, MoreHorizontal,
  Search, Filter, Clock, User, BookOpen, ChevronDown,
  MessageSquare, Hash, Bell, Pin, Lock, Star, Send
} from 'lucide-react';

interface Post {
  id: string;
  author: { name: string; avatar: string; role: string };
  title: string;
  content: string;
  subject: string;
  tags: string[];
  likes: number;
  replies: number;
  views: number;
  isPinned: boolean;
  isSolved: boolean;
  createdAt: string;
  lastActivity: string;
}

interface Reply {
  id: string;
  author: { name: string; avatar: string; role: string };
  content: string;
  likes: number;
  isAccepted: boolean;
  createdAt: string;
}

const posts: Post[] = [
  { id: '1', author: { name: 'Rahul Sharma', avatar: 'RS', role: 'Student' }, title: 'How to solve quadratic equations easily?', content: 'I am struggling with quadratic equations. Can someone explain the factorization method with examples? I have my math exam next week.', subject: 'Mathematics', tags: ['quadratic', 'algebra', 'exam'], likes: 45, replies: 12, views: 890, isPinned: true, isSolved: true, createdAt: '2024-01-15', lastActivity: '2 hours ago' },
  { id: '2', author: { name: 'Priya Patel', avatar: 'PP', role: 'Tutor' }, title: 'Important: Chemistry Board Exam Tips', content: 'Students appearing for Board exams next month - here are the most important chapters and topics to focus on based on previous year patterns.', subject: 'Chemistry', tags: ['tips', 'board-exam', 'important'], likes: 128, replies: 34, views: 2340, isPinned: true, isSolved: false, createdAt: '2024-01-14', lastActivity: '1 hour ago' },
  { id: '3', author: { name: 'Amit Kumar', avatar: 'AK', role: 'Student' }, title: 'Need help with Newton\'s Laws', content: 'Can someone explain the difference between Newton\'s 2nd and 3rd law? I am confused about action-reaction pairs.', subject: 'Physics', tags: ['newton', 'mechanics', 'confused'], likes: 23, replies: 8, views: 456, isPinned: false, isSolved: false, createdAt: '2024-01-15', lastActivity: '5 hours ago' },
  { id: '4', author: { name: 'Sneha Joshi', avatar: 'SJ', role: 'Student' }, title: 'Best books for JEE preparation?', content: 'I am starting my JEE preparation from Class 11. Which books should I refer to for Physics, Chemistry, and Math? Please recommend.', subject: 'General', tags: ['jee', 'books', 'preparation'], likes: 67, replies: 21, views: 1560, isPinned: false, isSolved: true, createdAt: '2024-01-14', lastActivity: '1 day ago' },
  { id: '5', author: { name: 'Dr. Sharma', avatar: 'DS', role: 'Tutor' }, title: 'Weekly Doubt Clearing Session - Sunday 4PM', content: 'Join our weekly doubt clearing session this Sunday. Bring your doubts from any subject. Link will be shared 30 min before.', subject: 'Announcements', tags: ['doubt-clearing', 'live-session'], likes: 89, replies: 45, views: 3200, isPinned: false, isSolved: false, createdAt: '2024-01-13', lastActivity: '3 hours ago' },
  { id: '6', author: { name: 'Vikram Singh', avatar: 'VS', role: 'Student' }, title: 'Marathi Vyakaran question', content: 'सुधा मैदानात खेळते. या वाक्यातील क्रियापद ओळखा आणि त्याचा काळ लिहा.', subject: 'Marathi', tags: ['vyakaran', 'kriya'], likes: 15, replies: 6, views: 234, isPinned: false, isSolved: false, createdAt: '2024-01-12', lastActivity: '6 hours ago' },
];

const subjects = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Marathi', 'Hindi', 'General', 'Announcements'];

export default function DiscussionPage() {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [replyText, setReplyText] = useState('');

  const filteredPosts = posts.filter(post => {
    const matchesSubject = selectedSubject === 'All' || post.subject === selectedSubject;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  }).sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Discussion Forum</h1>
            <p className="text-slate-400">Ask doubts, share knowledge, and connect with peers</p>
          </div>
          <button
            onClick={() => setShowNewPostModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500"
          >
            <MessageSquare className="w-4 h-4" /> New Post
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">1,240</p>
                <p className="text-sm text-slate-400">Discussions</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <ThumbsUp className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">8,500+</p>
                <p className="text-sm text-slate-400">Helpful Answers</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">450</p>
                <p className="text-sm text-slate-400">Tutors Active</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/20 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">89%</p>
                <p className="text-sm text-slate-400">Solved</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700">
              <div className="p-4 border-b border-slate-700">
                <div className="flex flex-wrap gap-4 items-center">
                  <div className="flex-1 min-w-[200px] relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search discussions..."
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

              <div className="divide-y divide-slate-700">
                {filteredPosts.map(post => (
                  <div
                    key={post.id}
                    onClick={() => setSelectedPost(post)}
                    className="p-4 hover:bg-slate-700/30 cursor-pointer transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {post.author.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {post.isPinned && <Pin className="w-4 h-4 text-yellow-400" />}
                          <h3 className="font-semibold text-white truncate">{post.title}</h3>
                          {post.isSolved && <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded-full">Solved</span>}
                        </div>
                        <p className="text-sm text-slate-400 line-clamp-2 mb-2">{post.content}</p>
                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" /> {post.author.name}
                          </span>
                          <span className="px-2 py-0.5 bg-slate-700 rounded">{post.subject}</span>
                          <span className="flex items-center gap-1">
                            <ThumbsUp className="w-3 h-3" /> {post.likes}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle className="w-3 h-3" /> {post.replies}
                          </span>
                          <span>{post.lastActivity}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700 p-4">
              <h3 className="text-lg font-semibold text-white mb-3">Popular Tags</h3>
              <div className="flex flex-wrap gap-2">
                {['jee', 'neet', 'board-exam', 'tips', 'doubt', 'important', 'homework', 'formulas'].map(tag => (
                  <button key={tag} className="px-3 py-1 bg-slate-700 text-slate-300 text-sm rounded-full hover:bg-purple-600 hover:text-white transition-colors">
                    #{tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700 p-4">
              <h3 className="text-lg font-semibold text-white mb-3">Top Contributors</h3>
              <div className="space-y-3">
                {[
                  { name: 'Dr. Sharma', role: 'Tutor', points: 2450 },
                  { name: 'Priya Patel', role: 'Tutor', points: 1890 },
                  { name: 'Rahul Sharma', role: 'Student', points: 1240 },
                ].map((user, i) => (
                  <div key={user.name} className="flex items-center gap-3">
                    <span className="text-lg font-bold text-slate-500">#{i + 1}</span>
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-white">{user.name}</p>
                      <p className="text-xs text-slate-400">{user.role}</p>
                    </div>
                    <span className="text-sm text-purple-400">{user.points} XP</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {selectedPost && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-3xl max-h-[80vh] overflow-hidden">
              <div className="p-4 border-b border-slate-700 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {selectedPost.isPinned && <Pin className="w-4 h-4 text-yellow-400" />}
                  <h2 className="text-lg font-semibold text-white">{selectedPost.title}</h2>
                </div>
                <button onClick={() => setSelectedPost(null)} className="text-slate-400 hover:text-white">✕</button>
              </div>
              <div className="p-4 overflow-y-auto max-h-[60vh]">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
                    {selectedPost.author.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{selectedPost.author.name}</p>
                    <p className="text-sm text-slate-400">{selectedPost.author.role} • {selectedPost.createdAt}</p>
                  </div>
                </div>
                <p className="text-slate-300 mb-4">{selectedPost.content}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedPost.tags.map(tag => (
                    <span key={tag} className="px-2 py-1 bg-slate-700 text-slate-300 text-xs rounded-full">#{tag}</span>
                  ))}
                </div>
                <div className="flex items-center gap-4 pt-4 border-t border-slate-700">
                  <button className="flex items-center gap-1 text-slate-400 hover:text-green-400">
                    <ThumbsUp className="w-4 h-4" /> {selectedPost.likes}
                  </button>
                  <button className="flex items-center gap-1 text-slate-400 hover:text-red-400">
                    <ThumbsDown className="w-4 h-4" />
                  </button>
                  <button className="flex items-center gap-1 text-slate-400 hover:text-blue-400">
                    <Reply className="w-4 h-4" /> Reply
                  </button>
                </div>
              </div>
              <div className="p-4 border-t border-slate-700">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Write a reply..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="flex-1 px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                  />
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500">
                    <Send className="w-4 h-4" />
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
