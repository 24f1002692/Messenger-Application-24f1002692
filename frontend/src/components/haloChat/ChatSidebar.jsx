import SearchBar from "../SearchBar";
import { NewChatIcon, MoreIcon } from "../Icons.jsx";
import FilterChips from "./FilterChips.jsx";
import ChatListItem from "./ChatListItem.jsx";
import { sampleChats } from "../../data/sampleChats.js";

// at or above md(768 px) chat section flex-none else flex-1 for below 768px
export default function ChatSidebar() {
    return (
        <section className="flex flex-col flex-1 min-w-0 border-r border-zinc-200 md:w-96 md:flex-none">
            <header className="space-y-4 p-4 pb-2">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold text-zinc-900">Chats</h1>
                    <div className="flex gap-2">
                        <button 
                            type="button" aria-label="More options" 
                            className={`p-2.5 text-zinc-600 hover:bg-zinc-100 rounded-xl cursor-pointer
                                outline-none focus-visible:ring-2 focus-visible:ring-brand
                            `}
                        >
                            <MoreIcon />
                        </button>
                        <button type="button" aria-label="New Chat" className="p-2.5 bg-brand text-white hover:bg-brand-dark rounded-xl cursor-pointer">
                            <NewChatIcon />
                        </button>
                    </div>
                </div>
                <SearchBar />
                <FilterChips />
            </header>
            {sampleChats.length === 0 ? (
                <p className="p-8 text-center text-sm text-zinc-500">
                    No chats yet
                </p>
            ):(
                <ul className="flex-1 overflow-y-auto px-2">
                    {sampleChats.map((chat) => {
                        return (
                            <ChatListItem key={chat.id} {...chat} />
                        )
                    })}
                </ul>
            )}
        </section>
    );
}