import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor to attach Clerk token if provided
export const setupAuthInterceptor = (getToken) => {
  api.interceptors.request.use(async (config) => {
    if (getToken) {
      try {
        const token = await getToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (err) {
        console.error('Failed to get Clerk auth token:', err);
      }
    }
    return config;
  });
};

// Question API endpoints
export const fetchCategories = async () => {
  const response = await api.get('/questions/categories');
  return response.data;
};

export const fetchQuestions = async (params = {}) => {
  const response = await api.get('/questions', { params });
  return response.data;
};

export const fetchQuestionById = async (id) => {
  const response = await api.get(`/questions/${id}`);
  return response.data;
};

export const createQuestion = async (questionData) => {
  const response = await api.post('/questions', questionData);
  return response.data;
};

export const updateQuestion = async (id, questionData) => {
  const response = await api.put(`/questions/${id}`, questionData);
  return response.data;
};

export const deleteQuestion = async (id) => {
  const response = await api.delete(`/questions/${id}`);
  return response.data;
};

export const uploadQuestionsCsv = async (file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post('/questions/upload-csv', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

// Results API endpoints
export const submitQuizResult = async (resultData) => {
  const response = await api.post('/results', resultData);
  return response.data;
};

export const fetchUserResults = async (userId) => {
  const response = await api.get(`/results/user/${userId}`);
  return response.data;
};

// Admin API endpoints
export const fetchAdminStats = async () => {
  const response = await api.get('/admin/stats');
  return response.data;
};

export default api;
