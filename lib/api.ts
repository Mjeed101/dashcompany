import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://your-api-url.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  login: (email: string, password: string) => api.post('/auth/login', { email, password }),
};

// Dashboard APIs
export const dashboardAPI = {
  getStats: () => api.get('/dashboard/stats'),
};

// Cars APIs
export const carsAPI = {
  getAll: () => api.get('/cars'),
  getById: (id: string) => api.get(`/cars/${id}`),
  create: (data: any) => api.post('/cars', data),
  update: (id: string, data: any) => api.put(`/cars/${id}`, data),
  delete: (id: string) => api.delete(`/cars/${id}`),
};

// Invoices APIs
export const invoicesAPI = {
  getAll: () => api.get('/invoices'),
  getById: (id: string) => api.get(`/invoices/${id}`),
  create: (data: any) => api.post('/invoices', data),
  update: (id: string, data: any) => api.put(`/invoices/${id}`, data),
  delete: (id: string) => api.delete(`/invoices/${id}`),
};

// Wallet APIs
export const walletAPI = {
  getBalance: () => api.get('/wallet/balance'),
  getTransactions: () => api.get('/wallet/transactions'),
  addTransaction: (data: any) => api.post('/wallet/transactions', data),
};

// Support Tickets APIs
export const supportAPI = {
  getAll: () => api.get('/support/tickets'),
  getById: (id: string) => api.get(`/support/tickets/${id}`),
  create: (data: any) => api.post('/support/tickets', data),
  update: (id: string, data: any) => api.put(`/support/tickets/${id}`, data),
  delete: (id: string) => api.delete(`/support/tickets/${id}`),
};

// Settings APIs
export const settingsAPI = {
  getProfile: () => api.get('/settings/profile'),
  updateProfile: (data: any) => api.put('/settings/profile', data),
  changePassword: (data: any) => api.post('/settings/change-password', data),
};

export default api;
