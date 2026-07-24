import axios from 'axios';

function getApiBase(): string {
  if (import.meta.env.DEV) return '/api';
  const rawUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000').trim().replace(/\/+$/, '');
  return rawUrl.endsWith('/api') ? rawUrl : `${rawUrl}/api`;
}

const API_BASE = getApiBase();

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

export async function ensureCsrfToken(): Promise<void> {
  const csrfResp = await api.get('/auth/csrf-token');
  api.defaults.headers.common['x-csrf-token'] = csrfResp.data.csrfToken;
}

// Auto-inject JWT token from localStorage on requests
api.interceptors.request.use(
  async (config) => {
    const method = config.method?.toUpperCase();
    if (method && ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)) {
      if (!config.headers['x-csrf-token'] && !api.defaults.headers.common['x-csrf-token']) {
        await ensureCsrfToken();
      }
    }

    const token = localStorage.getItem('estatehub_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;
