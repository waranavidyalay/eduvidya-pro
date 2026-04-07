'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Loader2, CheckCircle, User, GraduationCap, Users, School } from 'lucide-react';
import { toast } from 'sonner';
import { authApi } from '@/lib/api';
import { useAuthStore } from '@/store';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email format'),
  phone: z.string().min(10, 'Phone number must be 10 digits').max(10),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  role: z.enum(['STUDENT', 'TUTOR', 'PARENT', 'SCHOOL']),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

type RegisterForm = z.infer<typeof registerSchema>;

const roles = [
  { value: 'STUDENT', label: 'Student', icon: GraduationCap, desc: 'Learn from expert tutors' },
  { value: 'TUTOR', label: 'Tutor', icon: User, desc: 'Teach and earn' },
  { value: 'PARENT', label: 'Parent', icon: Users, desc: 'Monitor your child' },
  { value: 'SCHOOL', label: 'School', icon: School, desc: 'Manage your institution' },
];

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [step, setStep] = useState(1);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'STUDENT',
    },
  });

  const selectedRole = watch('role');

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    try {
      await authApi.register({
        name: data.name,
        email: data.email,
        phone: data.phone,
        password: data.password,
        role: data.role,
      });

      toast.success('Registration successful! Please verify your phone number.');

      const response = await authApi.login(data.email, data.password);
      login(response.user, response.accessToken, response.refreshToken);

      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);

      router.push(`/auth/otp-verify?phone=${data.phone}`);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Registration failed');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#1B3A6B] to-[#002452] p-12 flex-col justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">EduVidya Pro</h1>
          <p className="text-[#89A5DD] text-lg">Join thousands of learners across India</p>
        </div>

        <div className="space-y-6">
          <h3 className="text-white text-xl font-semibold">Why choose EduVidya Pro?</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <CheckCircle className="text-[#10B981]" size={24} />
              <p className="text-white">Learn in Marathi, Hindi & English</p>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="text-[#10B981]" size={24} />
              <p className="text-white">CBSE, ICSE, SSC, HSC aligned curriculum</p>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="text-[#10B981]" size={24} />
              <p className="text-white">24/7 AI tutor assistance</p>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="text-[#10B981]" size={24} />
              <p className="text-white">Starting at just ₹99/month</p>
            </div>
          </div>
        </div>

        <p className="text-[#89A5DD]">© 2026 EduVidya Pro. All rights reserved.</p>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-surface">
        <div className="w-full max-w-lg">
          <div className="lg:hidden mb-8 text-center">
            <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">Create Account</h1>
            <p className="text-[#44474F]">Start your learning journey today</p>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl shadow-lg p-8">
            <div className="flex items-center gap-2 mb-6">
              {[1, 2].map((s) => (
                <div
                  key={s}
                  className={`h-1 flex-1 rounded-full ${
                    step >= s ? 'bg-[#904D00]' : 'bg-surface-container-high'
                  }`}
                />
              ))}
            </div>

            {step === 1 && (
              <>
                <h2 className="text-xl font-bold text-[#191c1d] mb-2">Select your role</h2>
                <p className="text-[#44474F] mb-6">How will you use EduVidya Pro?</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {roles.map((role) => (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setValue('role', role.value as RegisterForm['role'])}
                      className={`p-4 rounded-xl border-2 text-left transition-all ${
                        selectedRole === role.value
                          ? 'border-[#1B3A6B] bg-[#D7E2FF]'
                          : 'border-[#C4C6D0]/20 hover:border-[#1B3A6B]/50'
                      }`}
                    >
                      <role.icon
                        className={`mb-2 ${
                          selectedRole === role.value ? 'text-[#1B3A6B]' : 'text-[#44474F]'
                        }`}
                        size={28}
                      />
                      <h3 className="font-semibold text-[#191c1d]">{role.label}</h3>
                      <p className="text-xs text-[#44474F]">{role.desc}</p>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full py-3 px-4 bg-[#904D00] hover:bg-[#6e3900] text-white font-semibold rounded-lg transition-colors"
                >
                  Continue
                </button>
              </>
            )}

            {step === 2 && (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <h2 className="text-xl font-bold text-[#191c1d] mb-2">Create Account</h2>

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-[#191c1d] mb-1.5">
                    Full Name
                  </label>
                  <input
                    {...register('name')}
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-[#C4C6D0]/20 focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/20 outline-none transition-all"
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-[#BA1A1A]">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[#191c1d] mb-1.5">
                    Email
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-[#C4C6D0]/20 focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/20 outline-none transition-all"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-[#BA1A1A]">{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[#191c1d] mb-1.5">
                    Phone Number
                  </label>
                  <div className="flex">
                    <span className="inline-flex items-center px-4 rounded-l-lg bg-surface-container-high text-[#44474F] border border-r-0 border-[#C4C6D0]/20">
                      +91
                    </span>
                    <input
                      {...register('phone')}
                      type="tel"
                      id="phone"
                      maxLength={10}
                      className="flex-1 px-4 py-3 rounded-r-lg bg-surface-container-low border border-[#C4C6D0]/20 focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/20 outline-none transition-all"
                      placeholder="9876543210"
                    />
                  </div>
                  {errors.phone && (
                    <p className="mt-1 text-sm text-[#BA1A1A]">{errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm font-medium text-[#191c1d] mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      {...register('password')}
                      type={showPassword ? 'text' : 'password'}
                      id="password"
                      className="w-full px-4 py-3 pr-12 rounded-lg bg-surface-container-low border border-[#C4C6D0]/20 focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/20 outline-none transition-all"
                      placeholder="Min 8 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#44474F] hover:text-[#191c1d]"
                    >
                      {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="mt-1 text-sm text-[#BA1A1A]">{errors.password.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#191c1d] mb-1.5">
                    Confirm Password
                  </label>
                  <input
                    {...register('confirmPassword')}
                    type="password"
                    id="confirmPassword"
                    className="w-full px-4 py-3 rounded-lg bg-surface-container-low border border-[#C4C6D0]/20 focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/20 outline-none transition-all"
                    placeholder="Re-enter password"
                  />
                  {errors.confirmPassword && (
                    <p className="mt-1 text-sm text-[#BA1A1A]">{errors.confirmPassword.message}</p>
                  )}
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 px-4 border border-[#C4C6D0]/20 text-[#191c1d] font-semibold rounded-lg hover:bg-surface-container-low transition-colors"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="flex-1 py-3 px-4 bg-[#904D00] hover:bg-[#6e3900] text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="animate-spin" size={20} />
                        Creating...
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </button>
                </div>
              </form>
            )}

            <div className="mt-6 text-center">
              <p className="text-[#44474F]">
                Already have an account?{' '}
                <Link href="/auth/login" className="text-[#1B3A6B] font-semibold hover:underline">
                  Login
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
