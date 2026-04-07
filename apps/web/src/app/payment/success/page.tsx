'use client';

import Link from 'next/link';
import { CheckCircle, ArrowRight, Home, Calendar, BookOpen, Sparkles, GraduationCap } from 'lucide-react';

export default function PaymentSuccessPage() {
  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl border border-[#C4C6D0]/20 p-8 text-center">
          <div className="w-20 h-20 bg-[#E8FFE8] rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-[#10B981]" />
          </div>
          
          <h1 className="text-2xl font-bold text-[#1B3A6B] mb-2">Payment Successful!</h1>
          <p className="text-[#44474F] mb-6">
            Thank you for subscribing to EduVidya Pro. Your premium features are now active.
          </p>

          <div className="bg-surface-container-low rounded-lg p-4 mb-6 text-left">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-[#44474F]">Plan</span>
              <span className="font-medium text-[#191c1d]">Premium</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="text-sm text-[#44474F]">Amount Paid</span>
              <span className="font-medium text-[#191c1d]">₹707</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-[#44474F]">Next Billing</span>
              <span className="font-medium text-[#191c1d]">April 15, 2026</span>
            </div>
          </div>

          <div className="space-y-3">
            <Link
              href="/dashboard/student"
              className="flex items-center justify-center gap-2 w-full py-3 bg-[#904D00] hover:bg-[#6e3900] text-white font-semibold rounded-lg transition-colors"
            >
              Go to Dashboard <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/vidyabot"
              className="flex items-center justify-center gap-2 w-full py-3 border border-[#1B3A6B] text-[#1B3A6B] font-semibold rounded-lg hover:bg-[#1B3A6B] hover:text-white transition-colors"
            >
              <Sparkles className="w-5 h-5" /> Try VidyaBot AI
            </Link>
          </div>

          <div className="mt-6 pt-6 border-t border-[#C4C6D0]/20">
            <div className="flex justify-center gap-6 text-sm text-[#44474F]">
              <Link href="/dashboard/student" className="flex items-center gap-1 hover:text-[#1B3A6B]">
                <Home className="w-4 h-4" /> Dashboard
              </Link>
              <Link href="/courses" className="flex items-center gap-1 hover:text-[#1B3A6B]">
                <BookOpen className="w-4 h-4" /> Courses
              </Link>
              <Link href="/sessions" className="flex items-center gap-1 hover:text-[#1B3A6B]">
                <Calendar className="w-4 h-4" /> Sessions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}