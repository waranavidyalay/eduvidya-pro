'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { authApi } from '@/lib/api';

export default function ForgotPasswordPage() {
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await authApi.forgotPassword(phone);
      setSent(true);
      toast.success('OTP sent to your phone number');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-surface">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">EduVidya Pro</h1>
          <p className="text-[#44474F]">Reset your password</p>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl shadow-lg p-8">
          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-5">
              <p className="text-[#44474F] text-sm">
                Enter your phone number and we'll send you an OTP to reset your password.
              </p>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-[#191c1d] mb-1.5">
                  Phone Number
                </label>
                <div className="flex">
                  <span className="inline-flex items-center px-4 rounded-l-lg bg-surface-container-high text-[#44474F] border border-r-0 border-[#C4C6D0]/20">
                    +91
                  </span>
                  <input
                    type="tel"
                    id="phone"
                    maxLength={10}
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    className="flex-1 px-4 py-3 rounded-r-lg bg-surface-container-low border border-[#C4C6D0]/20 focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/20 outline-none transition-all"
                    placeholder="9876543210"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading || phone.length !== 10}
                className="w-full py-3 px-4 bg-[#904D00] hover:bg-[#6e3900] text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Sending...
                  </>
                ) : (
                  'Send OTP'
                )}
              </button>
            </form>
          ) : (
            <div className="text-center">
              <div className="w-16 h-16 bg-[#10B981]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-[#10B981]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-[#191c1d] mb-2">OTP Sent!</h2>
              <p className="text-[#44474F] mb-4">
                We sent an OTP to +91 {phone}
              </p>
              <p className="text-sm text-[#44474F] mb-6">
                Check your phone and enter the OTP to reset your password.
              </p>
              <Link
                href={`/auth/reset-password?phone=${phone}`}
                className="inline-block w-full py-3 px-4 bg-[#904D00] hover:bg-[#6e3900] text-white font-semibold rounded-lg transition-colors"
              >
                Continue to Reset Password
              </Link>
            </div>
          )}

          <div className="mt-6 text-center">
            <Link href="/auth/login" className="text-[#1B3A6B] font-semibold hover:underline">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
