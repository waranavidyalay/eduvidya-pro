import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const roleRoutes: Record<string, string[]> = {
  '/dashboard/student': ['STUDENT'],
  '/dashboard/tutor': ['TUTOR'],
  '/dashboard/parent': ['PARENT'],
  '/dashboard/school': ['SCHOOL'],
  '/admin': ['ADMIN'],
};

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const publicRoutes = ['/auth/login', '/auth/register', '/auth/forgot-password', '/auth/otp-verify', '/', '/courses', '/tests', '/tutors', '/vidyabot', '/leaderboard', '/profile', '/sessions', '/library', '/community', '/checkout', '/achievements', '/schedule', '/my-courses', '/rewards', '/notifications', '/help', '/analytics', '/live-quiz', '/study-groups', '/practice', '/parent-portal', '/bookmarks', '/messages', '/referral', '/settings', '/exam-prep', '/about', '/pricing', '/mock-test', '/study-materials', '/discussion', '/assignments', '/progress', '/certificate', '/exam-calendar', '/tutoring-session', '/quiz-arena', '/homework-help', '/resource-download'];
  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  const token = request.cookies.get('accessToken')?.value || 
                request.headers.get('authorization')?.replace('Bearer ', '');

  // Allow demo mode tokens
  const demoToken = request.cookies.get('demoMode')?.value;
  if (demoToken === 'true' || (token && token.startsWith('demo-'))) {
    return NextResponse.next();
  }

  if (!token) {
    if (pathname.startsWith('/dashboard') || pathname.startsWith('/admin')) {
      return NextResponse.redirect(new URL('/auth/login', request.url));
    }
    return NextResponse.next();
  }

  try {
    const tokenParts = token.split('.');
    if (tokenParts.length !== 3) {
      throw new Error('Invalid token format');
    }

    const payload = JSON.parse(atob(tokenParts[1]));
    const userRole = payload.role;

    for (const [route, allowedRoles] of Object.entries(roleRoutes)) {
      if (pathname.startsWith(route)) {
        if (!allowedRoles.includes(userRole)) {
          const redirectMap: Record<string, string> = {
            STUDENT: '/dashboard/student',
            TUTOR: '/dashboard/tutor',
            PARENT: '/dashboard/parent',
            SCHOOL: '/dashboard/school',
            ADMIN: '/admin',
          };
          return NextResponse.redirect(new URL(redirectMap[userRole] || '/', request.url));
        }
      }
    }
  } catch {
    return NextResponse.redirect(new URL('/auth/login', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/admin/:path*',
    '/auth/:path*',
  ],
};



