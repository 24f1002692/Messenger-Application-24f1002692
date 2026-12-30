import Brand from "../Brand.jsx";
import { AddContactIcon, NewChatIcon } from "../Icons.jsx";

const actions = [
    { label: "Add contact", icon: AddContactIcon },
    { label: "New chat", icon: NewChatIcon },
];

export default function EmptyChatPanel() {
    return (
        <main className="hidden flex-1 flex-col items-center justify-center gap-4 bg-zinc-50 p-8 text-center md:flex">
            <Brand compact />
            <h2 className="text-2xl font-bold text-zinc-900">Welcome to HaloChat</h2>
            <p className="text-sm text-zinc-500">Select a chat, or add a contact to start one.</p>
            <div className="mt-4 flex gap-8">
                {actions.map(({ label, icon: Icon }) => (
                    <button key={label} type="button"
                        className="group flex flex-col items-center gap-2 text-sm text-zinc-700 cursor-pointer">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand group-hover:bg-brand/20">
                            <Icon />
                        </span>
                        {label}
                    </button>
                ))}
            </div>
        </main>
    );
}