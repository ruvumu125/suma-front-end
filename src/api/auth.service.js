import api from "./api";

export const authService = {
    csrf: () => api.get("/../../sanctum/csrf-cookie"),

    login: (email, password) =>
        api.post("/login", { email, password }),

    logout: () => api.post("/logout"),

    me: () => api.get("/me"),
};
