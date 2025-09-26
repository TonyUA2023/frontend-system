// src/api/axiosInstance.ts
import axios from 'axios';

// URL base de tu backend (Asegúrate que coincida con el puerto de Express)
const API_BASE_URL = 'http://localhost:3000/api';

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor: Adjunta el JWT a cada solicitud saliente
axiosInstance.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('userToken');
        if (token) {
            // Formato estándar para JWT: Authorization: Bearer <token>
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Opcional: Interceptor para manejar tokens expirados (redirigir al login)
axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response && error.response.status === 401) {
            // 401: No autorizado (Token expirado o inválido)
            localStorage.removeItem('userToken');
            localStorage.removeItem('userRole');
            window.location.href = '/login'; // Redirige al login
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;