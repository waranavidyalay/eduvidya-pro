'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  MessageSquare, Search, Send, Paperclip, MoreVertical,
  Check, CheckCheck, Phone, Video, Info, User, Clock
} from 'lucide-react';

const CONTACTS = [
  { id: '1', name: 'Prof. Priya Sharma', avatar: 'PS', role: 'Mathematics Tutor', lastMessage: 'See you in the next session!', time: '2 min ago', unread: 2, online: true },
  { id: '2', name: 'Rahul Verma', avatar: 'RV', role: 'Physics Tutor', lastMessage: 'The recording is now available', time: '1 hour ago', unread: 0, online: false },
  { id: '3', name: 'Anita Desai', avatar: 'AD', role: 'Chemistry Tutor', lastMessage: 'Great progress in organic chemistry!', time: 'Yesterday', unread: 0, online: true },
  { id: '4', name: 'Meera Patel', avatar: 'MP', role: 'Biology Tutor', lastMessage: 'Keep up the good work', time: '2 days ago', unread: 0, online: false },
  { id: '5', name: 'Support Team', avatar: 'ST', role: 'Customer Support', lastMessage: 'Your ticket has been resolved', time: '3 days ago', unread: 1, online: true },
];

const MESSAGES = [
  { id: '1', sender: 'tutor', text: 'Hello! How can I help you with today\'s session?', time: '10:30 AM' },
  { id: '2', sender: 'me', text: 'Hi ma\'am! I have a doubt about integration by parts', time: '10:31 AM' },
  { id: '3', sender: 'tutor', text: 'Sure! Let me explain the concept. Integration by parts is used when you have the product of two functions.', time: '10:32 AM' },
  { id: '4', sender: 'tutor', text: 'The formula is: ∫f(x)g(x)dx = f(x)∫g(x)dx - ∫f\'(x)(∫g(x)dx)dx', time: '10:32 AM' },
  { id: '5', sender: 'me', text: 'Thank you! That makes sense now.', time: '10:35 AM' },
  { id: '6', sender: 'tutor', text: 'Great! See you in the next session!', time: '10:36 AM' },
];

export default function MessagesPage() {
  const [selectedContact, setSelectedContact] = useState(CONTACTS[0]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredContacts = CONTACTS.filter(contact => 
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSend = () => {
    if (newMessage.trim()) {
      console.log('Sending:', newMessage);
      setNewMessage('');
    }
  };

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
            <Link href="/community" className="text-[#44474F] hover:text-[#1B3A6B]">Community</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-8">
        <div className="bg-surface-container-lowest rounded-2xl border border-[#E5E7EB] overflow-hidden h-[calc(100vh-200px)]">
          <div className="grid grid-cols-1 md:grid-cols-3 h-full">
            {/* Contacts List */}
            <div className="border-r border-[#E5E7EB] flex flex-col">
              <div className="p-4 border-b border-[#E5E7EB]">
                <h2 className="text-lg font-semibold text-[#191c1d] mb-3">Messages</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#44474F]" size={18} />
                  <input
                    type="text"
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-[#C4C6D0]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/20 text-sm"
                  />
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto">
                {filteredContacts.map((contact) => (
                  <button
                    key={contact.id}
                    onClick={() => setSelectedContact(contact)}
                    className={`w-full p-4 flex items-center gap-3 border-b border-[#E5E7EB] hover:bg-surface-container-low transition-colors ${
                      selectedContact.id === contact.id ? 'bg-surface-container-low' : ''
                    }`}
                  >
                    <div className="relative">
                      <div className="w-12 h-12 rounded-full bg-[#1B3A6B] flex items-center justify-center text-white font-semibold">
                        {contact.avatar}
                      </div>
                      {contact.online && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#10B981] rounded-full border-2 border-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-[#191c1d] truncate">{contact.name}</p>
                        <span className="text-xs text-[#44474F]">{contact.time}</span>
                      </div>
                      <p className="text-sm text-[#44474F] truncate">{contact.lastMessage}</p>
                    </div>
                    {contact.unread > 0 && (
                      <div className="w-5 h-5 bg-[#BA1A1A] rounded-full flex items-center justify-center">
                        <span className="text-white text-xs">{contact.unread}</span>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="col-span-2 flex flex-col">
              {/* Chat Header */}
              <div className="p-4 border-b border-[#E5E7EB] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-[#1B3A6B] flex items-center justify-center text-white font-semibold">
                      {selectedContact.avatar}
                    </div>
                    {selectedContact.online && (
                      <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#10B981] rounded-full border-2 border-white" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-[#191c1d]">{selectedContact.name}</p>
                    <p className="text-sm text-[#44474F]">{selectedContact.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-[#44474F] hover:bg-surface-container-low rounded-lg">
                    <Phone size={20} />
                  </button>
                  <button className="p-2 text-[#44474F] hover:bg-surface-container-low rounded-lg">
                    <Video size={20} />
                  </button>
                  <button className="p-2 text-[#44474F] hover:bg-surface-container-low rounded-lg">
                    <Info size={20} />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {MESSAGES.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[70%] rounded-2xl px-4 py-2 ${
                      message.sender === 'me'
                        ? 'bg-[#1B3A6B] text-white'
                        : 'bg-surface-container-low text-[#191c1d]'
                    }`}>
                      <p>{message.text}</p>
                      <div className={`flex items-center gap-1 mt-1 text-xs ${
                        message.sender === 'me' ? 'text-white/70' : 'text-[#44474F]'
                      }`}>
                        <span>{message.time}</span>
                        {message.sender === 'me' && (
                          <CheckCheck size={14} className={selectedContact.online ? '' : 'opacity-70'} />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-[#E5E7EB]">
                <div className="flex items-center gap-3">
                  <button className="p-2 text-[#44474F] hover:bg-surface-container-low rounded-lg">
                    <Paperclip size={20} />
                  </button>
                  <input
                    type="text"
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    className="flex-1 px-4 py-2 border border-[#C4C6D0]/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/20"
                  />
                  <button
                    onClick={handleSend}
                    className="p-2 bg-[#1B3A6B] text-white rounded-lg hover:bg-[#002452] transition-colors"
                  >
                    <Send size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
