import axios, { AxiosInstance, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { toast } from 'sonner';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api/v1';

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
  meta?: {
    page?: number;
    limit?: number;
    total?: number;
    totalPages?: number;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  role: 'STUDENT' | 'TUTOR' | 'PARENT' | 'SCHOOL' | 'ADMIN';
  avatarUrl?: string;
}

export interface Session {
  id: string;
  tutorId: string;
  tutorName: string;
  studentId: string;
  studentName: string;
  subject: string;
  topic?: string;
  type: 'ONE_ON_ONE' | 'GROUP' | 'WEBINAR';
  status: 'SCHEDULED' | 'LIVE' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  scheduledAt: string;
  duration: number;
  price: number;
  meetingUrl?: string;
}

export interface SessionBooking {
  id: string;
  sessionId: string;
  studentId: string;
  status: 'CONFIRMED' | 'CANCELLED' | 'COMPLETED';
  bookedAt: string;
}

export interface Conversation {
  id: string;
  userId: string;
  subject: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

function subscribeTokenRefresh(callback: (token: string) => void) {
  refreshSubscribers.push(callback);
}

function onTokenRefreshed(token: string) {
  refreshSubscribers.forEach((callback) => callback(token));
  refreshSubscribers = [];
}

async function getNewToken(): Promise<string | null> {
  try {
    const refreshToken = localStorage.getItem('refreshToken');
    if (!refreshToken) return null;

    const response = await axios.post<ApiResponse<{ accessToken: string; refreshToken: string }>>(
      `${API_BASE_URL}/auth/refresh`,
      { refreshToken }
    );

    if (response.data.success && response.data.data) {
      const { accessToken, refreshToken: newRefreshToken } = response.data.data;
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', newRefreshToken);
      return accessToken;
    }
    return null;
  } catch {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    window.location.href = '/auth/login';
    return null;
  }
}

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('accessToken');
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiResponse<unknown>>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh((token: string) => {
            if (originalRequest.headers) {
              originalRequest.headers.Authorization = `Bearer ${token}`;
            }
            resolve(api(originalRequest));
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const newToken = await getNewToken();
        isRefreshing = false;

        if (newToken) {
          onTokenRefreshed(newToken);
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${newToken}`;
          }
          return api(originalRequest);
        }
      } catch {
        isRefreshing = false;
      }
    }

    if (error.response?.data) {
      const errorMessage = error.response.data.error?.message || 'An error occurred';
      
      if (typeof window !== 'undefined') {
        if (error.response.status !== 401) {
          toast.error(errorMessage);
        }
      }
    } else if (error.request) {
      if (typeof window !== 'undefined') {
        toast.error('Network error. Please check your connection.');
      }
    }

    return Promise.reject(error);
  }
);

export async function get<T>(url: string, params?: Record<string, unknown>): Promise<T> {
  const response = await api.get<ApiResponse<T>>(url, { params });
  if (!response.data.success) {
    throw new Error(response.data.error?.message || 'Request failed');
  }
  return response.data.data as T;
}

export async function post<T>(url: string, data?: unknown): Promise<T> {
  const response = await api.post<ApiResponse<T>>(url, data);
  if (!response.data.success) {
    throw new Error(response.data.error?.message || 'Request failed');
  }
  return response.data.data as T;
}

export async function put<T>(url: string, data?: unknown): Promise<T> {
  const response = await api.put<ApiResponse<T>>(url, data);
  if (!response.data.success) {
    throw new Error(response.data.error?.message || 'Request failed');
  }
  return response.data.data as T;
}

export async function del<T>(url: string): Promise<T> {
  const response = await api.delete<ApiResponse<T>>(url);
  if (!response.data.success) {
    throw new Error(response.data.error?.message || 'Request failed');
  }
  return response.data.data as T;
}

export const authApi = {
  login: (email: string, password: string) => 
    post<LoginResponse>('/auth/login', { email, password }),
  
  register: (data: { name: string; email: string; phone: string; password: string; role: string }) =>
    post<{ userId: string; message: string }>('/auth/register', data),
  
  verifyOtp: (phone: string, otp: string) =>
    post<{ message: string }>('/auth/verify-otp', { phone, otp }),
  
  refreshToken: (refreshToken: string) =>
    post<{ accessToken: string; refreshToken: string }>('/auth/refresh', { refreshToken }),
  
  logout: () => post<void>('/auth/logout'),
  
  forgotPassword: (phone: string) =>
    post<{ message: string }>('/auth/forgot-password', { phone }),
  
  resetPassword: (phone: string, otp: string, newPassword: string) =>
    post<{ message: string }>('/auth/reset-password', { phone, otp, newPassword }),
  
  getMe: () => get<User>('/auth/me'),
};

export const sessionApi = {
  getUpcoming: (limit = 3) => get<Session[]>('/sessions/upcoming', { limit }),
  getSession: (id: string) => get<Session>(`/sessions/${id}`),
  bookSession: (sessionId: string) => post<SessionBooking>(`/sessions/${sessionId}/book`),
  getHistory: (page = 1, limit = 20) => get<PaginatedResponse<Session>>('/sessions/history', { page, limit }),
};

export const paymentApi = {
  createOrder: (amount: number, type: string, referenceId?: string) =>
    post<{ orderId: string; amount: number; currency: string; keyId: string }>('/payments/create-order', {
      amount,
      currency: 'INR',
      type,
      referenceId,
    }),
  verifyPayment: (orderId: string, paymentId: string, signature: string, paymentDbId: string) =>
    post<{ success: boolean; invoiceUrl: string | null }>('/payments/verify', {
      razorpayOrderId: orderId,
      razorpayPaymentId: paymentId,
      razorpaySignature: signature,
      paymentDbId,
    }),
};

export const aiApi = {
  askDoubt: (question: string, subject: string, board?: string, grade?: number, language = 'ENGLISH') =>
    post<{ response: string; tokensUsed: number; doubtsRemaining: number | null; conversationId: string }>(
      '/ai/doubt',
      { question, subject, board, grade, language }
    ),
  photoSolve: async (image: File, subject?: string, board?: string, grade?: number) => {
    const formData = new FormData();
    formData.append('image', image);
    if (subject) formData.append('subject', subject);
    if (board) formData.append('board', board);
    if (grade) formData.append('grade', grade.toString());

    const response = await api.post<ApiResponse<{
      response: string;
      detectedSubject: string | null;
      detectedBoard: string | null;
      tokensUsed: number;
    }>>('/ai/photo-solve', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });

    if (!response.data.success) {
      throw new Error(response.data.error?.message || 'Photo solve failed');
    }
    return response.data.data!;
  },
  getConversations: (userId: string, page = 1, subject?: string) =>
    get<{ conversations: Conversation[]; pagination: Pagination }>(`/ai/conversation/${userId}`, { page, subject }),
};

export default api;
