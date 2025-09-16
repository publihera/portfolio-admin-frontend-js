// API Configuration for Portfolio Admin Frontend

// Get the API base URL from environment variables
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// API endpoints configuration
export const API_CONFIG = {
  baseURL: API_BASE_URL,
  endpoints: {
    // Authentication
    auth: {
      login: '/api/auth/login',
      register: '/api/auth/register',
      me: '/api/auth/me',
      verify: '/api/auth/verify'
    },
    // Projects
    projects: {
      list: '/api/projects',
      detail: (id) => `/api/projects/${id}`,
      create: '/api/projects',
      update: (id) => `/api/projects/${id}`,
      delete: (id) => `/api/projects/${id}`
    },
    // Images
    images: {
      upload: '/api/upload',
      uploadMultiple: '/api/upload-multiple',
      list: '/api/images',
      delete: (id) => `/api/images/${id}`,
      serve: (filename) => `/api/images/${filename}`
    },
    // Users
    users: {
      list: '/api/users',
      detail: (id) => `/api/users/${id}`,
      update: (id) => `/api/users/${id}`,
      changePassword: (id) => `/api/users/${id}/password`,
      delete: (id) => `/api/users/${id}`
    },
    // Homepage
    homepage: {
      get: '/api/homepage',
      update: '/api/homepage',
      stats: '/api/homepage/stats'
    },
    // Health check
    health: '/api/health'
  }
};

// Helper function to build full URL
export const buildApiUrl = (endpoint) => {
  return `${API_CONFIG.baseURL}${endpoint}`;
};

// Helper function for making API requests
export const apiRequest = async (endpoint, options = {}) => {
  const url = buildApiUrl(endpoint);
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers
    }
  };

  // Add authorization header if token exists
  const token = localStorage.getItem('authToken');
  if (token) {
    defaultOptions.headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...defaultOptions,
    ...options
  });

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  return response.json();
};

export default API_CONFIG;

