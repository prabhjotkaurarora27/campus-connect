import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to attach JWT token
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

// Auth
export const loginUser = (credentials) => api.post('/auth/login', credentials);
export const registerUser = (userData) => api.post('/auth/register', userData);
export const getMe = () => api.get('/auth/me');
export const getAmbassadors = () => api.get('/auth/ambassadors');

// Tasks
export const fetchTasks = () => api.get('/tasks');
export const createTask = (taskData) => api.post('/tasks', taskData);
export const submitTask = (id, proof) => api.post(`/tasks/${id}/submit`, proof);
export const approveTask = (id) => api.post(`/tasks/${id}/approve`);
export const rejectTask = (id, reason) => api.post(`/tasks/${id}/reject`, { reason });
export const getTaskStats = () => api.get('/tasks/stats');
export const generateDemoTasks = () => api.post('/tasks/demo/generate');
export const submitSampleTask = (taskId) => api.post('/tasks/demo/submit-sample', { taskId });

// Leaderboard
export const fetchLeaderboard = () => api.get('/leaderboard');

export default api;
