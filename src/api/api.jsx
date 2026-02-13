import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8000/api/v1",
    withCredentials: true,
    headers: {
        Accept: "application/json",
    },
});

// CSRF auto
api.interceptors.request.use((config) => {
    const token = document.cookie
        .split("; ")
        .find((row) => row.startsWith("XSRF-TOKEN="))
        ?.split("=")[1];

    if (token) {
        config.headers["X-XSRF-TOKEN"] = decodeURIComponent(token);
    }

    return config;
});

export default api;
