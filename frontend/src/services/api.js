
import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:8080",
    headers: {
        "Content-Type": "application/json"
    }
});

// Attach JWT token to protected API requests
API.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");

        // Do not attach an old token to authentication requests
        if (
            token &&
            config.url !== "/auth/signin" &&
            config.url !== "/auth/signup"
        ) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default API;
