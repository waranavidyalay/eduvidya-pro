'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Eye, EyeOff, Loader2, User, GraduationCap, Users, School } from 'lucide-react';
import { toast } from 'sonner';
import { authApi } from '@/lib/api';
import { useAuthStore } from '@/store';

const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

const DEMO_USERS = {
  student: {
    id: 'demo-student-001',
    email: 'student@demo.com',
    name: 'Rahul Sharma',
    phone: '9876543210',
    role: 'STUDENT' as const,
    avatarUrl: undefined,
    accessToken: 'demo-token-student',
    refreshToken: 'demo-refresh-student',
  },
  tutor: {
    id: 'demo-tutor-001',
    email: 'tutor@demo.com',
    name: 'Prof. Anjali Desai',
    phone: '9876543211',
    role: 'TUTOR' as const,
    avatarUrl: undefined,
    accessToken: 'demo-token-tutor',
    refreshToken: 'demo-refresh-tutor',
  },
  parent: {
    id: 'demo-parent-001',
    email: 'parent@demo.com',
    name: 'Suresh Patel',
    phone: '9876543212',
    role: 'PARENT' as const,
    avatarUrl: undefined,
    accessToken: 'demo-token-parent',
    refreshToken: 'demo-refresh-parent',
  },
  school: {
    id: 'demo-school-001',
    email: 'school@demo.com',
    name: 'Shree Warana Vidyalaya',
    phone: '9876543213',
    role: 'SCHOOL' as const,
    avatarUrl: undefined,
    accessToken: 'demo-token-school',
    refreshToken: 'demo-refresh-school',
  },
};

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuthStore();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);
    try {
      const response = await authApi.login(data.email, data.password);
      login(response.user, response.accessToken, response.refreshToken);

      localStorage.setItem('accessToken', response.accessToken);
      localStorage.setItem('refreshToken', response.refreshToken);

      toast.success('Login successful!');

      const redirectMap: Record<string, string> = {
        STUDENT: '/dashboard/student',
        TUTOR: '/dashboard/tutor',
        PARENT: '/dashboard/parent',
        SCHOOL: '/dashboard/school',
        ADMIN: '/admin',
      };

      router.push(redirectMap[response.user.role] || '/dashboard/student');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Login failed');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = (userType: 'student' | 'tutor' | 'parent' | 'school') => {
    const demoUser = DEMO_USERS[userType];
    if (!demoUser) return;
    login(demoUser as any, demoUser.accessToken, demoUser.refreshToken);
    localStorage.setItem('accessToken', demoUser.accessToken);
    localStorage.setItem('refreshToken', demoUser.refreshToken);
    localStorage.setItem('demoMode', 'true');
    
    // Set cookie for middleware
    document.cookie = 'demoMode=true; path=/; max-age=86400';
    document.cookie = `accessToken=${demoUser.accessToken}; path=/; max-age=86400`;
    
    toast.success(`Logged in as ${demoUser.name} (Demo)`);
    
    const redirectMap: Record<string, string> = {
      STUDENT: '/dashboard/student',
      TUTOR: '/dashboard/tutor',
      PARENT: '/dashboard/parent',
      SCHOOL: '/dashboard/school',
      ADMIN: '/admin',
    };
    
    router.push(redirectMap[demoUser.role]);
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#1B3A6B] to-[#002452] p-12 flex-col justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white mb-2">EduVidya Pro</h1>
          <p className="text-[#89A5DD] text-lg">Enterprise Multilingual Online Tutoring Platform</p>
        </div>

        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🎓</span>
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">Expert Tutors</h3>
              <p className="text-[#89A5DD]">Learn from verified, qualified educators across India</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">🤖</span>
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">AI-Powered Learning</h3>
              <p className="text-[#89A5DD]">VidyaBot provides 24/7 doubt resolution in Marathi & Hindi</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">📱</span>
            </div>
            <div>
              <h3 className="text-white font-semibold text-lg">Study Anywhere</h3>
              <p className="text-[#89A5DD]">Access lessons on mobile, tablet or desktop</p>
            </div>
          </div>
        </div>

        <p className="text-[#89A5DD]">© 2026 EduVidya Pro. All rights reserved.</p>
      </div>

      <div className="flex-1 flex items-center justify-center p-8 bg-surface">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-8 text-center">
            <h1 className="text-3xl font-bold text-[#1B3A6B] mb-2">EduVidya Pro</h1>
            <p className="text-[#44474F]">Enterprise Multilingual Online Tutoring Platform</p>
          </div>

          <div className="bg-surface-container-lowest rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-[#191c1d] mb-2">Welcome back!</h2>
            <p className="text-[#44474F] mb-6">Enter the world of education</p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
                <label htmlFor="password" className="block text-sm font-medium text-[#191c1d] mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <input
                    {...register('password')}
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    className="w-full px-4 py-3 pr-12 rounded-lg bg-surface-container-low border border-[#C4C6D0]/20 focus:border-[#1B3A6B] focus:ring-2 focus:ring-[#1B3A6B]/20 outline-none transition-all"
                    placeholder="••••••••"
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

              <div className="flex justify-end">
                <Link
                  href="/auth/forgot-password"
                  className="text-sm text-[#1B3A6B] hover:underline"
                >
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 px-4 bg-[#904D00] hover:bg-[#6e3900] text-white font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Logging in...
                  </>
                ) : (
                  'Login'
                )}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-[#44474F]">
                Don't have an account?{' '}
                <Link href="/auth/register" className="text-[#1B3A6B] font-semibold hover:underline">
                  Register
                </Link>
              </p>
            </div>

            {/* Demo Login Section */}
            <div className="mt-8 pt-6 border-t border-[#C4C6D0]/20">
              <p className="text-center text-sm text-[#44474F] mb-4">Try Demo Accounts</p>
              <div className="grid grid-cols-4 gap-3">
                <button
                  type="button"
                  onClick={() => handleDemoLogin('student')}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg border border-[#C4C6D0]/20 hover:bg-[#E8F4FD] hover:border-[#1B3A6B]/30 transition-colors"
                >
                  <User className="w-6 h-6 text-[#1B3A6B]" />
                  <span className="text-xs font-medium text-[#1B3A6B]">Student</span>
                  <span className="text-[10px] text-[#44474F]">rahul@demo</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin('tutor')}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg border border-[#C4C6D0]/20 hover:bg-[#FFF4E6] hover:border-[#904D00]/30 transition-colors"
                >
                  <GraduationCap className="w-6 h-6 text-[#904D00]" />
                  <span className="text-xs font-medium text-[#904D00]">Tutor</span>
                  <span className="text-[10px] text-[#44474F]">anjali@demo</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin('parent')}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg border border-[#C4C6D0]/20 hover:bg-[#E8FFE8] hover:border-[#10B981]/30 transition-colors"
                >
                  <Users className="w-6 h-6 text-[#10B981]" />
                  <span className="text-xs font-medium text-[#10B981]">Parent</span>
                  <span className="text-[10px] text-[#44474F]">suresh@demo</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDemoLogin('school')}
                  className="flex flex-col items-center gap-2 p-3 rounded-lg border border-[#C4C6D0]/20 hover:bg-[#F3E8FF] hover:border-[#7C3AED]/30 transition-colors"
                >
                  <School className="w-6 h-6 text-[#7C3AED]" />
                  <span className="text-xs font-medium text-[#7C3AED]">School</span>
                  <span className="text-[10px] text-[#44474F]">warana@demo</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
