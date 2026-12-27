import { request } from "./apiClient.js";

export const signup = (fields) => {
    return request("POST", "/auth/signup", fields);
}

export const signin = (identifier, password) => {
    return request('POST', '/auth/signin', { identifier, password });
}

export const signout = () => {
    return request("POST", "/auth/signout");
}

export const getMe = () => {
    return request("GET", "/auth/me");
}

export const updateUsername = (username) => {
    return request("PATCH", "/auth/me", { username });
}

export const deleteAccount = (password) => {
    return request("DELETE", "/auth/me", { password });
}