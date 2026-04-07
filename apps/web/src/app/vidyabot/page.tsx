'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '@/store';
import { aiApi } from '@/lib/api';
import { Send, Image, Trash2, Loader2, Bot, User, ChevronDown } from 'lucide-react';
import { toast } from 'sonner';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const subjects = [
  'Mathematics', 'Physics', 'Chemistry', 'Biology', 'English',
  'Hindi', 'Marathi', 'History', 'Geography', 'Economics'
];

const languages = [
  { code: 'en', label: 'English' },
  { code: 'mr', label: 'मराठी' },
  { code: 'hi', label: 'हिंदी' },
];

export default function VidyaBotPage() {
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `नमस्ते ${user?.name?.split(' ')[0] || 'विद्यार्थी'}! 🙏\n\nमी विद्याबॉट आहे, तुमचा AI शिक्षक. तुम्हाला कोणत्या विषयात मदत हवी आहे?\n\nतुम्ही माझ्याकडे कोणतीही शंका विचारू शकता - गणित, विज्ञान, भाषा किंवा इतर कोणताही विषय!`,
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'mr' | 'hi'>('mr');
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [dailyUsage, setDailyUsage] = useState(3);
  const [maxDoubt, setMaxDoubt] = useState(5);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    if (dailyUsage >= maxDoubt && maxDoubt > 0) {
      toast.error('Daily limit reached. Upgrade to Basic for unlimited access.');
      return;
    }

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    setDailyUsage((prev) => prev + 1);

    try {
      const response = await aiApi.askDoubt(
        input,
        selectedSubject || 'General',
        undefined,
        undefined,
        selectedLanguage.toUpperCase()
      );

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      toast.error('Failed to get response. Please try again.');
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: 'माझी विनंती! कृपया पुन्हा प्रयत्न करा.',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      return;
    }

    setIsTyping(true);
    toast.info('Analyzing your question...');

    try {
      const response = await aiApi.photoSolve(file, selectedSubject);

      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: '[Photo uploaded]',
        timestamp: new Date(),
      };

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.response,
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMessage, assistantMessage]);
    } catch (error) {
      toast.error('Failed to analyze image. Please try again.');
    } finally {
      setIsTyping(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: 'चॅट साफ केले! मी पुन्हा मदत करण्यास तयार आहे.',
        timestamp: new Date(),
      },
    ]);
  };

  return (
    <div className="h-screen flex flex-col bg-surface">
      <header className="bg-surface-container-lowest border-b border-[#E5E7EB] px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center">
              <Bot className="text-white" size={24} />
            </div>
            <div>
              <h1 className="font-semibold text-[#1B3A6B]">VidyaBot</h1>
              <p className="text-xs text-[#44474F]">24/7 AI Tutor</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-3 py-1.5 text-sm rounded-lg bg-surface-container-low border border-[#C4C6D0]/20"
            >
              <option value="">All Subjects</option>
              {subjects.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>

            <div className="flex items-center gap-1 bg-surface-container-low rounded-lg p-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setSelectedLanguage(lang.code as 'en' | 'mr' | 'hi')}
                  className={`px-3 py-1 text-sm rounded-md transition-colors ${
                    selectedLanguage === lang.code
                      ? 'bg-[#1B3A6B] text-white'
                      : 'text-[#44474F] hover:bg-surface-container-high'
                  }`}
                >
                  {lang.label}
                </button>
              ))}
            </div>

            <button
              onClick={clearChat}
              className="p-2 text-[#44474F] hover:text-[#BA1A1A] hover:bg-[#FEE2E2] rounded-lg transition-colors"
              title="Clear chat"
            >
              <Trash2 size={20} />
            </button>
          </div>
        </div>
      </header>

      {maxDoubt > 0 && (
        <div className="px-4 py-2 bg-surface-container-low flex items-center justify-between text-sm">
          <span className="text-[#44474F]">
            {dailyUsage}/{maxDoubt} doubts used today
          </span>
          {dailyUsage >= maxDoubt && (
            <a href="/subscription" className="text-[#1B3A6B] font-medium hover:underline">
              Upgrade for unlimited →
            </a>
          )}
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${message.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                message.role === 'user'
                  ? 'bg-[#904D00] text-white'
                  : 'bg-[#1B3A6B] text-white'
              }`}
            >
              {message.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div
              className={`max-w-[70%] rounded-2xl px-4 py-3 ${
                message.role === 'user'
                  ? 'bg-[#904D00] text-white rounded-tr-sm'
                  : 'bg-surface-container-lowest border border-[#E5E7EB] text-[#191c1d] rounded-tl-sm'
              }`}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
              <p
                className={`text-xs mt-1 ${
                  message.role === 'user' ? 'text-white/70' : 'text-[#44474F]'
                }`}
              >
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-[#1B3A6B] text-white flex items-center justify-center">
              <Bot size={16} />
            </div>
            <div className="bg-surface-container-lowest border border-[#E5E7EB] rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex items-center gap-1">
                <span className="w-2 h-2 bg-[#44474F] rounded-full animate-bounce" />
                <span className="w-2 h-2 bg-[#44474F] rounded-full animate-bounce delay-75" />
                <span className="w-2 h-2 bg-[#44474F] rounded-full animate-bounce delay-150" />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="border-t border-[#E5E7EB] p-4 bg-surface-container-lowest">
        <div className="flex items-end gap-3">
          <input
            type="file"
            ref={fileInputRef}
            onChange={handlePhotoUpload}
            accept="image/*"
            className="hidden"
          />
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-3 text-[#44474F] hover:text-[#1B3A6B] hover:bg-surface-container-low rounded-lg transition-colors"
            title="Upload photo"
          >
            <Image size={20} />
          </button>

          <div className="flex-1 relative">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask your doubt..."
              rows={1}
              className="w-full px-4 py-3 bg-surface-container-low border border-[#C4C6D0]/20 rounded-xl resize-none focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/20 outline-none"
            />
          </div>

          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="p-3 bg-[#904D00] text-white rounded-xl hover:bg-[#6e3900] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
          </button>
        </div>

        <p className="text-xs text-[#44474F] mt-2 text-center">
          VidyaBot uses AI. Verify important information independently.
        </p>
      </div>
    </div>
  );
}
