/**
 * API client for CarksonTech frontend.
 * Uses Axios with base configuration and interceptors.
 */

import axios, { AxiosError, AxiosInstance, AxiosRequestConfig, InternalAxiosRequestConfig } from 'axios';

// Get API base URL from environment
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - add auth token if available
api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('access_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// Response interceptor - handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

    // Handle 401 Unauthorized - try to refresh token
    if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refresh_token');
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/token/refresh/`, {
            refresh: refreshToken,
          });

          const { access } = response.data;
          localStorage.setItem('access_token', access);

          // Retry original request with new token
          if (originalRequest.headers) {
            originalRequest.headers.Authorization = `Bearer ${access}`;
          }
          return api(originalRequest);
        }
      } catch (refreshError) {
        // Refresh failed - clear tokens and redirect to login
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

// API endpoints
export const endpoints = {
  // Company
  company: {
    info: () => api.get('/company/info/'),
    team: (params?: object) => api.get('/company/team/', { params }),
    teamMember: (slug: string) => api.get(`/company/team/${slug}/`),
    values: () => api.get('/company/values/'),
    testimonials: (params?: object) => api.get('/company/testimonials/', { params }),
    featuredTestimonials: () => api.get('/company/testimonials/featured/'),
  },

  // Services
  services: {
    list: (params?: object) => api.get('/services/', { params }),
    detail: (slug: string) => api.get(`/services/${slug}/`),
    featured: () => api.get('/services/featured/'),
    categories: () => api.get('/services/categories/'),
  },

  // Portfolio
  portfolio: {
    projects: (params?: object) => api.get('/portfolio/projects/', { params }),
    project: (slug: string) => api.get(`/portfolio/projects/${slug}/`),
    featuredProjects: () => api.get('/portfolio/projects/featured/'),
    categories: () => api.get('/portfolio/categories/'),
    category: (slug: string) => api.get(`/portfolio/categories/${slug}/`),
    industries: (params?: object) => api.get('/portfolio/industries/', { params }),
    industry: (slug: string) => api.get(`/portfolio/industries/${slug}/`),
    featuredIndustries: () => api.get('/portfolio/industries/featured/'),
  },

  // Products
  products: {
    list: (params?: object) => api.get('/products/', { params }),
    detail: (slug: string) => api.get(`/products/${slug}/`),
    featured: () => api.get('/products/?featured=true'),
    categories: () => api.get('/products/categories/'),
    category: (slug: string) => api.get(`/products/categories/${slug}/`),
  },

  // Blog
  blog: {
    articles: (params?: object) => api.get('/blog/articles/', { params }),
    article: (slug: string) => api.get(`/blog/articles/${slug}/`),
    relatedArticles: (slug: string) => api.get(`/blog/articles/${slug}/related/`),
    featuredArticles: () => api.get('/blog/articles/featured/'),
    latestArticles: () => api.get('/blog/articles/latest/'),
    categories: () => api.get('/blog/categories/'),
    category: (slug: string) => api.get(`/blog/categories/${slug}/`),
    tags: () => api.get('/blog/tags/'),
    tag: (slug: string) => api.get(`/blog/tags/${slug}/`),
    comments: (articleSlug: string, params?: object) =>
      api.get(`/blog/articles/${articleSlug}/comments/`, { params }),
    createComment: (articleSlug: string, data: object) =>
      api.post(`/blog/articles/${articleSlug}/comments/`, data),
  },

  // Enquiries
  enquiries: {
    create: (data: object) => api.post('/enquiries/enquiries/', data),
    list: (params?: object) => api.get('/enquiries/enquiries/', { params }),
    detail: (id: string) => api.get(`/enquiries/enquiries/${id}/`),
  },

  // Newsletter
  newsletter: {
    subscribe: (data: object) => api.post('/enquiries/newsletter/', data),
    list: (params?: object) => api.get('/enquiries/newsletter/', { params }),
  },

  // Auth
  auth: {
    login: (email: string, password: string) =>
      api.post('/auth/login/', { email, password }),
    logout: () => api.post('/auth/logout/'),
    refresh: (refreshToken: string) =>
      api.post('/auth/token/refresh/', { refresh: refreshToken }),
    me: () => api.get('/auth/me/'),
    register: (data: object) => api.post('/auth/register/', data),
    passwordReset: (email: string) =>
      api.post('/auth/password/reset/', { email }),
    passwordResetConfirm: (uid: string, token: string, newPassword: string) =>
      api.post('/auth/password/reset/confirm/', { uid, token, new_password: newPassword }),
    djangoSessionAuth: (sessionKey: string) =>
      api.post('/auth/django-session-auth/', { session_key: sessionKey }),
  },

  // Health check
  health: () => api.get('/health/'),

  // Chatbot
  chatbot: {
    settings: () => api.get('/chatbot/settings/'),
    conversations: {
      create: (data: object) => api.post('/chatbot/conversations/', data),
      list: (params?: object) => api.get('/chatbot/conversations/', { params }),
      detail: (id: string) => api.get(`/chatbot/conversations/${id}/`),
      sendMessage: (id: string, data: FormData | object) => {
        const isFormData = data instanceof FormData;
        return api.post(`/chatbot/conversations/${id}/messages/`, data, {
          headers: isFormData ? { 'Content-Type': 'multipart/form-data' } : undefined,
        });
      },
      requestHumanSupport: (id: string, data: object) => api.post(`/chatbot/conversations/${id}/human_support/`, data),
      close: (id: string) => api.post(`/chatbot/conversations/${id}/close/`),
      switchToAI: (id: string) => api.post(`/chatbot/conversations/${id}/switch_to_ai/`),
    },
    // Admin endpoints
    admin: {
      conversations: {
        list: (params?: object) => api.get('/chatbot/admin/chatbot/conversations/', { params }),
        pending: (params?: object) => api.get('/chatbot/admin/chatbot/conversations/pending/', { params }),
        active: (params?: object) => api.get('/chatbot/admin/chatbot/conversations/active/', { params }),
        detail: (id: string) => api.get(`/chatbot/admin/chatbot/conversations/${id}/`),
        messages: (id: string) => api.get(`/chatbot/admin/chatbot/conversations/${id}/messages/`),
        reply: (id: string, message: string, attachments?: File[]) => {
          const formData = new FormData();
          formData.append('message', message);
          if (attachments) {
            attachments.forEach(file => formData.append('attachments', file));
          }
          return api.post(`/chatbot/admin/chatbot/conversations/${id}/reply/`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          });
        },
        close: (id: string) => api.post(`/chatbot/admin/chatbot/conversations/${id}/close/`),
      },
      settings: {
        detail: () => api.get('/chatbot/admin/chatbot/settings/'),
        update: (data: object) => api.patch('/chatbot/admin/chatbot/settings/', data),
      },
    },
  },
};

export default api;