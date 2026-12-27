import {Navigate, Outlet } from "react-router";
import { useAuth } from "../hooks/useAuth.js";

function Splash() {
    return <div>Loading…</div>;
}

export function ProtectedRoute() {
    const { user, loading } = useAuth();
    if (loading) return <Splash />;
    return user ? <Outlet /> : <Navigate to="/signin" replace />;
}

export function PublicOnlyRoute() {
    const { user, loading } = useAuth();
    if (loading) return <Splash />;
    return user ? <Navigate to="/" replace /> : <Outlet />;
}