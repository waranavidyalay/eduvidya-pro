'use client';

import { useState } from 'react';
import { 
  FileText, Clock, CheckCircle, AlertCircle, Upload, Download,
  Calendar, BookOpen, User, ChevronDown, Filter, Search,
  Paperclip, Send, Eye
} from 'lucide-react';

interface Assignment {
  id: string;
  title: string;
  subject: string;
  description: string;
  dueDate: string;
  dueTime: string;
  duration: number;
  totalMarks: number;
  status: 'pending' | 'submitted' | 'graded' | 'overdue';
  submittedAt?: string;
  score?: number;
  feedback?: string;
  attachments: { name: string; type: string }[];
  tutor: { name: string; avatar: string };
  allowLate: boolean;
}

const assignments: Assignment[] = [
  { id: '1', title: 'Quadratic Equations - Exercise 4.2', subject: 'Mathematics', description: 'Solve all questions from Exercise 4.2 (Page 56-58). Show all working steps.', dueDate: '2024-01-20', dueTime: '11:59 PM', duration: 60, totalMarks: 20, status: 'pending', attachments: [{ name: 'ch4-exercises.pdf', type: 'pdf' }], tutor: { name: 'Prof. Sharma', avatar: 'PS' }, allowLate: true },
  { id: '2', title: 'Newton\'s Laws Worksheet', subject: 'Physics', description: 'Complete the worksheet on Newton\'s Laws of Motion. Submit all numerical problems with proper units.', dueDate: '2024-01-18', dueTime: '11:59 PM', duration: 90, totalMarks: 30, status: 'submitted', submittedAt: '2024-01-17', attachments: [{ name: 'newtons-laws.pdf', type: 'pdf' }, { name: 'formula-sheet.pdf', type: 'pdf' }], tutor: { name: 'Dr. Patel', avatar: 'DP' }, allowLate: false },
  { id: '3', title: 'Chemical Bonding Diagram Assignment', subject: 'Chemistry', description: 'Draw and label diagrams for: Ionic Bond, Covalent Bond, and Hydrogen Bond. Submit in PDF format.', dueDate: '2024-01-15', dueTime: '11:59 PM', duration: 45, totalMarks: 15, status: 'graded', submittedAt: '2024-01-14', score: 14, feedback: 'Excellent work! Diagrams are well labeled. Keep it up!', attachments: [{ name: 'bonding-examples.pdf', type: 'pdf' }], tutor: { name: 'Ms. Deshmukh', avatar: 'MD' }, allowLate: false },
  { id: '4', title: 'Cell Structure Essay', subject: 'Biology', description: 'Write a 500-word essay on "Cell: The Basic Unit of Life". Use your own words.', dueDate: '2024-01-22', dueTime: '11:59 PM', duration: 120, totalMarks: 25, status: 'pending', attachments: [], tutor: { name: 'Dr. Kulkarni', avatar: 'DK' }, allowLate: true },
  { id: '5', title: 'English Grammar: Essay Writing', subject: 'English', description: 'Write an essay on "My Favorite Festival" (200-250 words).', dueDate: '2024-01-12', dueTime: '11:59 PM', duration: 30, totalMarks: 10, status: 'overdue', attachments: [{ name: 'essay-topics.pdf', type: 'pdf' }], tutor: { name: 'Mrs. Rao', avatar: 'MR' }, allowLate: true },
];

const subjects = ['All', 'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'Marathi', 'Hindi'];

export default function AssignmentsPage() {
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showSubmitModal, setShowSubmitModal] = useState<Assignment | null>(null);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);

  const filteredAssignments = assignments.filter(a => {
    const matchesSubject = selectedSubject === 'All' || a.subject === selectedSubject;
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         a.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSubject && matchesSearch;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending': return { bg: 'bg-blue-500/20', text: 'text-blue-400', label: 'Pending' };
      case 'submitted': return { bg: 'bg-yellow-500/20', text: 'text-yellow-400', label: 'Submitted' };
      case 'graded': return { bg: 'bg-green-500/20', text: 'text-green-400', label: 'Graded' };
      case 'overdue': return { bg: 'bg-red-500/20', text: 'text-red-400', label: 'Overdue' };
      default: return { bg: 'bg-slate-500/20', text: 'text-slate-400', label: status };
    }
  };

  const isDueSoon = (dueDate: string) => {
    const due = new Date(dueDate);
    const now = new Date();
    const diff = due.getTime() - now.getTime();
    return diff > 0 && diff < 2 * 24 * 60 * 60 * 1000;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Assignments</h1>
          <p className="text-slate-400">Complete and submit your homework assignments</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{assignments.filter(a => a.status === 'pending').length}</p>
                <p className="text-sm text-slate-400">Pending</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                <Upload className="w-5 h-5 text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{assignments.filter(a => a.status === 'submitted').length}</p>
                <p className="text-sm text-slate-400">Submitted</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{assignments.filter(a => a.status === 'graded').length}</p>
                <p className="text-sm text-slate-400">Graded</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-5 h-5 text-red-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{assignments.filter(a => a.status === 'overdue').length}</p>
                <p className="text-sm text-slate-400">Overdue</p>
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
                  placeholder="Search assignments..."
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
            {filteredAssignments.map(assignment => {
              const status = getStatusBadge(assignment.status);
              const dueSoon = assignment.status === 'pending' && isDueSoon(assignment.dueDate);

              return (
                <div
                  key={assignment.id}
                  className="p-4 hover:bg-slate-700/30 cursor-pointer transition-colors"
                  onClick={() => setSelectedAssignment(assignment)}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${status.bg} ${status.text}`}>
                          {status.label}
                        </span>
                        {dueSoon && (
                          <span className="px-2 py-0.5 bg-orange-500/20 text-orange-400 text-xs rounded-full flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Due Soon
                          </span>
                        )}
                        <span className="text-xs text-slate-400">{assignment.subject}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-1">{assignment.title}</h3>
                      <p className="text-sm text-slate-400 line-clamp-2 mb-2">{assignment.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-slate-500">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" /> {assignment.dueDate} {assignment.dueTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" /> {assignment.duration} min
                        </span>
                        <span className="flex items-center gap-1">
                          <FileText className="w-4 h-4" /> {assignment.totalMarks} marks
                        </span>
                        {assignment.attachments.length > 0 && (
                          <span className="flex items-center gap-1">
                            <Paperclip className="w-4 h-4" /> {assignment.attachments.length} files
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs">
                          {assignment.tutor.avatar}
                        </div>
                        <span className="text-sm text-slate-400">{assignment.tutor.name}</span>
                      </div>
                      {assignment.status === 'graded' && assignment.score !== undefined && (
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-400">{assignment.score}/{assignment.totalMarks}</p>
                        </div>
                      )}
                      {assignment.status === 'pending' && (
                        <button
                          onClick={(e) => { e.stopPropagation(); setShowSubmitModal(assignment); }}
                          className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500"
                        >
                          <Upload className="w-4 h-4" /> Submit
                        </button>
                      )}
                      {assignment.status === 'submitted' && (
                        <button className="flex items-center gap-2 px-4 py-2 bg-slate-700 text-white rounded-lg">
                          <Eye className="w-4 h-4" /> View
                        </button>
                      )}
                    </div>
                  </div>
                  {assignment.feedback && (
                    <div className="mt-3 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                      <p className="text-sm text-green-400">Feedback: {assignment.feedback}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {selectedAssignment && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-2xl max-h-[80vh] overflow-hidden">
              <div className="p-4 border-b border-slate-700 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-white">{selectedAssignment.title}</h2>
                <button onClick={() => setSelectedAssignment(null)} className="text-slate-400 hover:text-white">✕</button>
              </div>
              <div className="p-4 overflow-y-auto max-h-[60vh]">
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-2 py-0.5 bg-slate-700 text-slate-300 text-xs rounded-full">{selectedAssignment.subject}</span>
                  {(() => { const s = getStatusBadge(selectedAssignment.status); return <span className={`px-2 py-0.5 rounded text-xs font-medium ${s.bg} ${s.text}`}>{s.label}</span>; })()}
                </div>
                <p className="text-slate-300 mb-4">{selectedAssignment.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-slate-900/50 rounded-lg p-3">
                    <p className="text-xs text-slate-400 mb-1">Due Date</p>
                    <p className="text-white font-medium">{selectedAssignment.dueDate} {selectedAssignment.dueTime}</p>
                  </div>
                  <div className="bg-slate-900/50 rounded-lg p-3">
                    <p className="text-xs text-slate-400 mb-1">Total Marks</p>
                    <p className="text-white font-medium">{selectedAssignment.totalMarks}</p>
                  </div>
                </div>

                {selectedAssignment.attachments.length > 0 && (
                  <div className="mb-4">
                    <p className="text-sm text-slate-400 mb-2">Attachments</p>
                    <div className="space-y-2">
                      {selectedAssignment.attachments.map((att, i) => (
                        <div key={i} className="flex items-center justify-between p-2 bg-slate-900/50 rounded-lg">
                          <span className="text-white text-sm">{att.name}</span>
                          <button className="p-1 text-slate-400 hover:text-white">
                            <Download className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {selectedAssignment.feedback && (
                  <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                    <p className="text-sm text-green-400 font-medium mb-1">Tutor Feedback:</p>
                    <p className="text-slate-300">{selectedAssignment.feedback}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {showSubmitModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-slate-800 rounded-xl border border-slate-700 w-full max-w-md">
              <div className="p-4 border-b border-slate-700">
                <h2 className="text-lg font-semibold text-white">Submit Assignment</h2>
                <p className="text-sm text-slate-400">{showSubmitModal.title}</p>
              </div>
              <div className="p-4">
                <div className="border-2 border-dashed border-slate-600 rounded-lg p-8 text-center mb-4">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-slate-400 mb-1">Drag & drop files here</p>
                  <p className="text-xs text-slate-500">or</p>
                  <button className="mt-2 px-4 py-2 bg-slate-700 text-white rounded-lg text-sm">Browse Files</button>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add notes (optional)"
                    className="flex-1 px-4 py-2 bg-slate-900 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
                  />
                  <button
                    onClick={() => setShowSubmitModal(null)}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500"
                  >
                    Submit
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
