import Avatar from "../profile/Avatar.jsx";
import Brand from "../Brand.jsx";
import { useToast } from "../../hooks/useToast.js";
import { 
    ChatsIcon, CallIcon, StatusIcon,
    ChannelIcon, ArchiveIcon, LockIcon
} from "../Icons.jsx";

const mainItems = [
    { label: "Chats", icon: ChatsIcon },
    { label: "Calls", icon: CallIcon },
    { label: "Status", icon: StatusIcon },
    { label: "Channels", icon: ChannelIcon },
    { label: "Archived", icon: ArchiveIcon },
    { label: "Locked chats", icon: LockIcon },
];

function RailButton({ label, icon: Icon, active, onClick, children }) {
    return (
        <button
            type="button"
            title={label} aria-label={label}
            onClick={onClick}
            className={`
                flex h-11 w-11 justify-center items-center rounded-xl transition cursor-pointer
                ${active ? "bg-brand text-white" : "text-zinc-500 hover:bg-brand/10 hover:text-brand"}
            `}
        >
            { children ?? <Icon /> }
        </button>
    );
}

export default function NavRail({ user, view, onViewChange }) {
    const toast = useToast();
    const soon = (label) => {
        toast.info(`${label} is under development`);
    }

    return (
        <nav className="flex flex-col w-16 shrink-0 items-center gap-2 border-r border-zinc-200 bg-zinc-50 py-4">
            <div className="mb-3"><Brand compact /></div>
            {mainItems.map((item) => (
                <RailButton 
                    key={item.label} {...item} 
                    active={item.label === "Chats" && view === "chats"}
                    onClick={item.label === "Chats" ? () => onViewChange("chats") : () => soon(item.label)}
                />
            ))}
            <div className="mt-auto">
                <RailButton 
                    label="Profile" 
                    onClick={() => onViewChange("profile")} 
                >
                    <Avatar 
                        name={user.username} src={user.avatarUrl}
                        className={`h-9 w-9 text-sm rounded-full ${view === "profile" ? "ring-2 ring-brand ring-offset-2" : ""}`}
                    />
                </RailButton>
            </div>
        </nav>
    );
}