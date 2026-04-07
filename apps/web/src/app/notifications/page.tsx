'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  Bell, Settings, Trash2, Check, CheckCheck, Clock, 
  BookOpen, Video, MessageSquare, Award, Calendar, CreditCard,
  ChevronRight, Search, Filter
} from 'lucide-react';

const NOTIFICATIONS = [
  {
    id: '1',
    type: 'session',
    title: 'Session Starting Soon',
    message: 'Your Mathematics session with Prof. Priya Sharma starts in 30 minutes',
    time: '30 min ago',
    read: false,
    actionUrl: '/sessions/1/live',
  },
  {
    id: '2',
    type: 'achievement',
    title: 'Achievement Unlocked!',
    message: 'Congratulations! You earned the "Math Wizard" badge',
    time: '2 hours ago',
    read: false,
    actionUrl: '/achievements',
  },
  {
    id: '3',
    type: 'message',
    title: 'New Message',
    message: 'Prof. Rahul Verma sent you a message about your upcoming Physics class',
    time: 'Yesterday',
    read: true,
    actionUrl: '/community',
  },
  {
    id: '4',
    type: 'payment',
    title: 'Payment Successful',
    message: 'Your payment of ₹500 for the Premium plan was successful',
    time: '2 days ago',
    read: true,
    actionUrl: '/payment/success',
  },
  {
    id: '5',
    type: 'reminder',
    title: 'Daily Reminder',
    message: 'Don\'t forget to maintain your 7-day streak! Complete a lesson today.',
    time: '2 days ago',
    read: true,
    actionUrl: '/courses',
  },
  {
    id: '6',
    type: 'session',
    title: 'Session Recording Available',
    message: 'Recording for your Chemistry session is now available',
    time: '3 days ago',
    read: true,
    actionUrl: '/sessions/5',
  },
  {
    id: '7',
    type: 'leaderboard',
    title: 'You Moved Up!',
    message: 'You\'re now Rank #15 in your class. Keep it up!',
    time: '4 days ago',
    read: true,
    actionUrl: '/leaderboard',
  },
  {
    id: '8',
    type: 'offer',
    title: 'Special Offer',
    message: 'Get 20% off on JEE Test Series. Limited time only!',
    time: '5 days ago',
    read: true,
    actionUrl: '/tests',
  },
];

const NOTIFICATION_TYPES = [
  { id: 'all', name: 'All', icon: Bell },
  { id: 'session', name: 'Sessions', icon: Video },
  { id: 'achievement', name: 'Achievements', icon: Award },
  { id: 'message', name: 'Messages', icon: MessageSquare },
  { id: 'payment', name: 'Payments', icon: CreditCard },
  { id: 'reminder', name: 'Reminders', icon: Calendar },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'session': return Video;
    case 'achievement': return Award;
    case 'message': return MessageSquare;
    case 'payment': return CreditCard;
    case 'reminder': return Calendar;
    case 'offer': return Award;
    default: return Bell;
  }
};

const getTypeColor = (type: string) => {
  switch (type) {
    case 'session': return 'bg-[#D7E2FF] text-[#1B3A6B]';
    case 'achievement': return 'bg-[#FEF3C7] text-[#D97706]';
    case 'message': return 'bg-[#E9D5FF] text-[#7C3AED]';
    case 'payment': return 'bg-[#DCFCE7] text-[#10B981]';
    case 'reminder': return 'bg-[#FED7AA] text-[#EA580C]';
    case 'offer': return 'bg-[#FCE7F3] text-[#DB2777]';
    default: return 'bg-[#E5E7EB] text-[#44474F]';
  }
};

export default function NotificationsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const filteredNotifications = notifications.filter((notification) => {
    const matchesSearch = notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         notification.message.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === 'all' || notification.type === selectedType;
    const matchesUnread = !showUnreadOnly || !notification.read;
    return matchesSearch && matchesType && matchesUnread;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(n => n.id !== id));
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
            <Link href="/profile" className="text-[#44474F] hover:text-[#1B3A6B]">Profile</Link>
          </nav>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">Notifications</h1>
            <p className="text-[#44474F]">
              {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={markAllAsRead}
              className="flex items-center gap-2 px-4 py-2 text-[#1B3A6B] hover:bg-surface-container-low rounded-lg transition-colors"
            >
              <CheckCheck size={18} />
              Mark all read
            </button>
            <Link
              href="/profile"
              className="p-2 text-[#44474F] hover:bg-surface-container-low rounded-lg transition-colors"
            >
              <Settings size={20} />
            </Link>
          </div>
        </div>

        <div className="bg-surface-container-low rounded-xl p-4 mb-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#44474F]" size={18} />
              <input
                type="text"
                placeholder="Search notifications..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-[#C4C6D0]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1B3A6B]/20"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => setShowUnreadOnly(!showUnreadOnly)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                  showUnreadOnly
                    ? 'bg-[#1B3A6B] text-white'
                    : 'bg-surface-container-high text-[#44474F]'
                }`}
              >
                <Filter size={16} />
                Unread Only
              </button>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap mt-4">
            {NOTIFICATION_TYPES.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-colors ${
                  selectedType === type.id
                    ? 'bg-[#1B3A6B] text-white'
                    : 'bg-surface-container-high text-[#44474F] hover:bg-surface-container-low'
                }`}
              >
                <type.icon size={14} />
                {type.name}
              </button>
            ))}
          </div>
        </div>

        {filteredNotifications.length > 0 ? (
          <div className="space-y-2">
            {filteredNotifications.map((notification) => {
              const Icon = getTypeIcon(notification.type);
              return (
                <div
                  key={notification.id}
                  className={`relative rounded-xl p-4 transition-all ${
                    notification.read
                      ? 'bg-surface-container-low border border-[#E5E7EB]'
                      : 'bg-surface-container-lowest border-l-4 border-l-[#1B3A6B]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${getTypeColor(notification.type)}`}>
                      <Icon size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="font-medium text-[#191c1d]">{notification.title}</h3>
                          <p className="text-sm text-[#44474F] mt-1">{notification.message}</p>
                        </div>
                        <span className="text-xs text-[#44474F] whitespace-nowrap flex items-center gap-1">
                          <Clock size={12} />
                          {notification.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mt-3">
                        <Link
                          href={notification.actionUrl}
                          className="flex items-center gap-1 text-sm text-[#1B3A6B] hover:underline"
                        >
                          View
                          <ChevronRight size={14} />
                        </Link>
                        {!notification.read && (
                          <button
                            onClick={() => markAsRead(notification.id)}
                            className="flex items-center gap-1 text-sm text-[#44474F] hover:text-[#1B3A6B]"
                          >
                            <Check size={14} />
                            Mark read
                          </button>
                        )}
                        <button
                          onClick={() => deleteNotification(notification.id)}
                          className="flex items-center gap-1 text-sm text-[#44474F] hover:text-[#BA1A1A]"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16">
            <Bell className="mx-auto mb-4 text-[#44474F]" size={48} />
            <h3 className="text-xl font-semibold text-[#191c1d] mb-2">No notifications</h3>
            <p className="text-[#44474F]">You're all caught up!</p>
          </div>
        )}
      </main>
    </div>
  );
}
