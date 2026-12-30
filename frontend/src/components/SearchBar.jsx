import { SearchIcon } from "./Icons.jsx";

export default function SearchBar() {
    return (
        <label className="flex items-center gap-2 bg-zinc-100 text-zinc-400 px-4 py-2.5 focus-within:ring-1 focus-within:ring-brand rounded-xl">
            <span className="text-zinc-500">
                <SearchIcon />
            </span>
            <input
                type="search"
                placeholder="Search or start a new chat"
                aria-label="Search chats"
                className="w-full bg-transparent text-sm text-zinc-800 outline-none placeholder:text-zinc-500 [&::-webkit-search-cancel-button]:cursor-pointer" 
            />
        </label>
    );
}