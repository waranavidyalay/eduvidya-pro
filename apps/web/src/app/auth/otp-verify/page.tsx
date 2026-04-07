'use client';

import { Suspense, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Loader2, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { authApi } from '@/lib/api';

const otpSchema = z.object({
  phone: z.string().min(10, 'Phone number must be 10 digits').max(10),
  otp: z.string().length(6, 'OTP must be 6 digits'),
});

type OtpForm = z.infer<typeof otpSchema>;

function OtpVerifyForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const phoneFromUrl = searchParams.get('phone') || '';
  const [step, setStep] = useState<'phone' | 'otp'>(phoneFromUrl ? 'otp' : 'phone');
  const [isLoading, setIsLoading] = useState(false);
  const [phone, setPhone] = useState(phoneFromUrl);

  const {
    register: registerOtp,
    handleSubmit: handleOtpSubmit,
    formState: { errors: otpErrors },
  } = useForm<OtpForm>({
    resolver: zodResolver(otpSchema),
    defaultValues: { phone: phoneFromUrl },
  });

  const sendOtp = async (phoneNumber: string) => {
    setIsLoading(true);
    try {
      await authApi.forgotPassword(phoneNumber);
      setPhone(phoneNumber);
      setStep('otp');
      toast.success('OTP sent successfully!');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to send OTP');
    } finally {
      setIsLoading(false);
    }
  };

  const verifyOtp = async (data: OtpForm) => {
    setIsLoading(true);
    try {
      await authApi.verifyOtp(data.phone, data.otp);
      toast.success('Phone verified successfully!');
      router.push('/auth/login');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Verification failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-surface-container-lowest rounded-2xl shadow-lg p-8">
      {step === 'phone' ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            sendOtp(formData.get('phone') as string);
          }}
          className="space-y-5"
        >
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-[#191c1d] mb-1.5">
              Phone Number
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-4 rounded-l-lg bg-surface-container-high text-[#44474F] border border-r-0 border-[#C4C6D0]/20">
                +91
              </span>
              <input
                name="phone"
                type="tel"
                maxLength={10}
                required
                className="flex-1 px-4 py-3 rounded-r-lg bg-surface-container-low border border-[#C4C6D0]/20 focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/20 outline-none transition-all"
                placeholder="9876543210"
              />
            </div>
            <p className="mt-2 text-sm text-[#44474F]">
              We&apos;ll send you an OTP to reset your password
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 bg-[#904D00] hover:bg-[#6e3900] text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Sending OTP...
              </>
            ) : (
              'Send OTP'
            )}
          </button>
        </form>
      ) : (
        <form onSubmit={handleOtpSubmit(verifyOtp)} className="space-y-5">
          <div className="text-center mb-4">
            <CheckCircle className="mx-auto text-[#10B981] mb-2" size={48} />
            <p className="text-[#44474F]">
              OTP sent to <strong>+91 {phone}</strong>
            </p>
            <button
              type="button"
              onClick={() => setStep('phone')}
              className="text-sm text-[#1B3A6B] hover:underline mt-1"
            >
              Change number
            </button>
          </div>

          <div>
            <label htmlFor="otp" className="block text-sm font-medium text-[#191c1d] mb-1.5">
              Enter 6-digit OTP
            </label>
            <input
              {...registerOtp('otp')}
              type="text"
              id="otp"
              maxLength={6}
              className="w-full px-4 py-3 text-center text-2xl tracking-widest rounded-lg bg-surface-container-low border border-[#C4C6D0]/20 focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/20 outline-none transition-all"
              placeholder="000000"
            />
            {otpErrors.otp && (
              <p className="mt-1 text-sm text-[#BA1A1A]">{otpErrors.otp.message}</p>
            )}
            <input type="hidden" {...registerOtp('phone')} value={phone} />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 bg-[#904D00] hover:bg-[#6e3900] text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" size={20} />
                Verifying...
              </>
            ) : (
              'Verify OTP'
            )}
          </button>

          <p className="text-center text-sm text-[#44474F]">
            Didn&apos;t receive OTP?{' '}
            <button
              type="button"
              onClick={() => sendOtp(phone)}
              className="text-[#1B3A6B] font-semibold hover:underline"
            >
              Resend
            </button>
          </p>
        </form>
      )}

      <div className="mt-6 text-center">
        <Link href="/auth/login" className="text-[#1B3A6B] font-semibold hover:underline">
          Back to Login
        </Link>
      </div>
    </div>
  );
}

function Loading() {
  return (
    <div className="bg-surface-container-lowest rounded-2xl shadow-lg p-8 flex items-center justify-center min-h-[400px]">
      <Loader2 className="animate-spin text-[#1B3A6B]" size={32} />
    </div>
  );
}

export default function OtpVerifyPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-surface">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">EduVidya Pro</h1>
          <p className="text-[#44474F]">Reset your password</p>
        </div>

        <Suspense fallback={<Loading />}>
          <OtpVerifyForm />
        </Suspense>
      </div>
    </div>
  );
}
