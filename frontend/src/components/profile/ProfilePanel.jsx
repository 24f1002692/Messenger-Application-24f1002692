import { useAuth } from "../../hooks/useAuth.js";
import { useState } from "react";
import EditProfile from "./EditProfile.jsx";
import ProfileMenu from "./ProfileMenu.jsx";
import AccountSettings from "./AccountSettings.jsx";
import DeleteAccount from "./DeleteAccount.jsx";
import AboutModal from "./AboutModal.jsx";

export default function ProfilePanel({ user, status, onStatusChange }) {
    const { signout, updateUsername, deleteAccount } = useAuth();
    const [screen, setScreen] = useState("profile_menu");
    const [aboutOpen, setAboutOpen] = useState(false);

    const openAbout = () => setAboutOpen(true);
    const about = status.text;

    return (
        <section className="flex flex-col min-w-0 flex-1 border-r border-zinc-200 md:w-96 md:flex-none">
            {screen === "profile_menu" && (
                <ProfileMenu
                    user={user}
                    about={about}
                    onEdit={() => setScreen("edit_profile")}
                    onAccount={() => setScreen("account")}
                    onOpenAbout={openAbout} onLogout={signout}
                />
            )}

            {screen === "edit_profile" && (
                <EditProfile
                    user={user}
                    about={about}
                    onBack={() => setScreen("profile_menu")}
                    onOpenAbout={openAbout}
                    onUsername={updateUsername}
                />
            )}

            {screen === "account" && (
                <AccountSettings
                    onBack={() => setScreen("profile_menu")}
                    onDelete={() => setScreen("delete")}
                />
            )}
            {screen === "delete" && (
                <DeleteAccount
                    onBack={() => setScreen("account")}
                    onConfirm={deleteAccount}
                />
            )}

            {aboutOpen && (
                <AboutModal
                    initial={status}
                    onCloseAbout={() => setAboutOpen(false)}
                    onSaveAbout={(value) => { onStatusChange(value); setAboutOpen(false); }}
                />
            )}
        </section>
    );
}