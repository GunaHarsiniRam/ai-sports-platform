import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.put('/auth/profile', data)
};

export const testService = {
  getAllTests: () => api.get('/tests'),
  getTestById: (id) => api.get(`/tests/${id}`),
  seedTests: () => api.post('/tests/seed')
};

export const uploadService = {
  uploadVideo: (formData) => api.post('/upload/video', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getUploadStatus: (id) => api.get(`/upload/status/${id}`)
};

export const resultService = {
  getUserResults: () => api.get('/results'),
  getResultById: (id) => api.get(`/results/${id}`),
  getLeaderboard: (params) => api.get('/results/leaderboard', { params })
};

export const adminService = {
  getAllAthletes: () => api.get('/admin/athletes'),
  getAllResults: (params) => api.get('/admin/results', { params }),
  updateResultStatus: (id, data) => api.put(`/admin/results/${id}`, data),
  getStatistics: () => api.get('/admin/statistics')
};

export default api;
