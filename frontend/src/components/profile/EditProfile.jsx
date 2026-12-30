import { CopyIcon, PencilIcon } from "../Icons";
import Avatar from "./Avatar";
import ProfileField from "./ProfileField";
import UsernameField from "./UsernameField";
import {useToast} from "../../hooks/useToast.js";
import PanelHeader from "./PanelHeader.jsx";

export default function EditProfile({ user, about, onBack, onOpenAbout, onUsername }){
    const toast = useToast();

    function copyPhone() {
        navigator.clipboard.writeText(user.phone).then(() => {
            return toast.success("Phone number copied")
        });
    }

    return (
        <>
            <PanelHeader title="Edit Profile" onBack={onBack} />
            <div className="flex-1 overflow-y-auto">
                <div className="flex justify-center py-6">
                    <Avatar
                        name={user.username}
                        src={user.avatarUrl}
                        className="h-32 w-32 text-5xl"
                    />
                </div>
                <ProfileField 
                    label="About" value={about || "Set your mood"}
                    icon={PencilIcon}
                    actionLabel="Edit about"
                    onAction={onOpenAbout}
                />
                <UsernameField
                    value={user.username}
                    onSave={onUsername}
                />
                <ProfileField label="Email" value={user.email} />
                <ProfileField label="Phone" value={user.phone} icon={CopyIcon} actionLabel="Copy Phone number" onAction={copyPhone} />
            </div>
        </>
    );
}