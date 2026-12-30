import {Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import SplashScreen from "./SplashScreen.jsx";

export function ProtectedRoute() {
    const { user, loading } = useAuth();
    if (loading) return <SplashScreen />;
    return user ? <Outlet /> : <Navigate to="/signin" replace />;
}

export function PublicOnlyRoute() {
    const { user, loading } = useAuth();
    if (loading) return <SplashScreen />;
    return user ? <Navigate to="/" replace /> : <Outlet />;
}