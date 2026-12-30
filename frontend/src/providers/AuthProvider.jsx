import { useEffect, useState } from "react";
import * as authApi from "../lib/authApi.js";
import { AuthContext } from "../contexts/authContext.js";

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        authApi.getMe().then((data) => {
            setUser(data.user);
        }).catch(() => {
            setUser(null);
        }).finally(() => {
            setLoading(false);
        });
    }, []);

    async function signin(identifier, password) {
        const data = await authApi.signin(identifier, password);
        setUser(data.user);
    }

    async function signout() {
        try {
            await authApi.signout();
        } finally {
            setUser(null);
        }
    }

    async function updateUsername(username) {
        const data = await authApi.updateUsername(username);
        setUser(data.user);
    }

    // deleting the user account, ProtectedRoute send the browser to /signin
    async function deleteAccount(password) {
        await authApi.deleteAccount(password);
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, loading, signin, signout, updateUsername, deleteAccount }}>
            {children}
        </AuthContext.Provider>
    );
}