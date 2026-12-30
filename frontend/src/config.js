export const API_BASE_URL = (import.meta.env.VITE_API_URL || (import.meta.env.DEV ? 'http://localhost:5000' : 'https://vitalconnect-api.onrender.com')).replace(/\/+$/, '');
export const API_ROOT = API_BASE_URL + '/api';
