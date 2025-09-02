import axios from "axios";

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_DEVBLOG_API,
    headers: {
        'Content-type': 'application/json',
    },
});

// Función para obtener el token actual
const getToken = (): string | null => {
    if (typeof window !== 'undefined') {
        // Intentar obtener de localStorage primero
        const localStorageToken = localStorage.getItem('token');
        if (localStorageToken) {
            return localStorageToken;
        }
        
        // Si no hay en localStorage, intentar desde cookies
        const tokenCookie = document.cookie
            .split('; ')
            .find(row => row.startsWith('token='))
            ?.split('=')[1];
        
        return tokenCookie || null;
    }
    return null;
};

// Interceptor para agregar el token en cada petición
api.interceptors.request.use(
    (config) => {
        const token = getToken();
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Interceptor para manejar errores de autenticación
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Si el error es 401 (no autorizado), limpiar token y redirigir
        if (error.response?.status === 401) {
            // Limpiar token
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
            
            // Redirigir a login si estamos en el navegador
            if (typeof window !== 'undefined') {
                window.location.href = '/login';
            }
        }
        return Promise.reject(error);
    }
);

export default api;