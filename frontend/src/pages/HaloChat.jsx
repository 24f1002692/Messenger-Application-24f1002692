import { useEffect, useState } from "react";
import ChatSidebar from "../components/haloChat/ChatSidebar.jsx";
import ProfilePanel from "../components/profile/ProfilePanel.jsx";
import EmptyChatPanel from "../components/haloChat/EmptyChatPanel";
import NavRail from "../components/haloChat/NavRail";
import { useAuth } from "../hooks/useAuth";

export default function HaloChat() {
    const { user } = useAuth();
    const [view, setView] = useState("chats");
    const [status, setStatus] = useState({
        text: "",
        hours: 24,
        audience: "My contacts",
        expiresAt: null
    });

    // clear the about(status) when its duration ends
    useEffect(() => {
        if(!status.expiresAt) return;
        const timer = setTimeout(
            () =>
                setStatus((old) => ({
                    ...old,
                    text: "",
                    expiresAt: null,
                })),
            status.expiresAt - Date.now()
        );
        return () => clearTimeout(timer);
    }, [status.expiresAt]);

    return (
        <div className="flex h-dvh overflow-hidden bg-white">
            <NavRail user={user} view={view} onViewChange={setView} />
            {view === "profile" ? (
                <ProfilePanel user={user} status={status} onStatusChange={setStatus} />
            ):(
                <ChatSidebar />
            )}
            <EmptyChatPanel />
        </div>
    );
}