import { 
    UserIcon, LogoutIcon, 
    KeyIcon, LockIcon, ChatsIcon,
    BellIcon, HelpIcon 
} from "../Icons";
import Avatar from "./Avatar.jsx";
import ThoughtBubble from "./ThoughtBubble.jsx";

const options = [
    // { title: "Account", text: "Security and account info", icon: KeyIcon },
    { title: "Privacy", text: "Blocked contacts", icon: LockIcon },
    { title: "Chats", text: "Theme and wallpaper", icon: ChatsIcon },
    { title: "Notifications", text: "Messages and sounds", icon: BellIcon },
    { title: "Help", text: "Support and feedback", icon: HelpIcon },
];

function Row({ title, text, icon: Icon, onClick, danger }){
    return (
        <button 
            type="button" onClick={onClick}
            className={`flex w-full items-center gap-4 rounded-xl px-5 py-3 text-left cursor-pointer
                ${danger ? "text-red-600 hover:bg-red-50" : "text-zinc-800 hover:bg-zinc-100"}`}
        >
            <Icon />
            <span>
                <span className="block font-medium">{title}</span>
                {text && <span className="block text-sm text-zinc-500">{text}</span>}
            </span>
        </button>
    );
}

export default function ProfileMenu({ user, about, onEdit, onAccount, onOpenAbout, onLogout }){
    return (
        <>
            <h1 className="p-4 text-2xl font-bold text-zinc-900">{user.username}</h1>
            <div className="flex-1 overflow-y-auto px-2 pb-4">
                <div className="flex justify-center pt-14 pb-6">
                    <div className="relative">
                        <ThoughtBubble text={about} onClick={onOpenAbout} />
                        <Avatar name={user.username} src={user.avatarUrl} className="h-32 w-32 text-5xl" />
                    </div>
                </div>
                <Row title="Profile" text="About, username, phone" icon={UserIcon} onClick={onEdit} />
                <Row title="Account" text="Security and account info" icon={KeyIcon} onClick={onAccount} />
                {options.map((option) => <Row key={option.title} {...option} />)}
                {/* {options.map((option) => (
                    <Row key={option.title} {...option} onClick={option.title === "Account" ? onAccount : undefined} />
                ))} */}
                <Row title="Logout" icon={LogoutIcon} onClick={onLogout} danger />
            </div>
        </>
    );
}