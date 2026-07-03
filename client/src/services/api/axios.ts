import axios from 'axios';

const API_BASE = import.meta.env.PROD
  ? `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api`
  : '/api';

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
