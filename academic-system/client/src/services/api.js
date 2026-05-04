import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json'
  }
});

// We no longer need the interceptor injecting a Bearer token from localStorage
// because we are using HTTP-only cookies which are sent automatically withCredentials.

export default api;
