export default function ChatListItem({ name, message, time, unread }) {
    return (
        <li>
            <button type="button" className="flex items-center gap-3 p-3 text-left rounded-xl hover:bg-zinc-100 w-full cursor-pointer">
                <span className="flex h-12 w-12 shrink-0 justify-center items-center bg-brand/10 text-brand text-lg font-semibold rounded-full">{name[0]}</span>
                <span className="min-w-0 flex-1">
                    <span className="flex justify-between gap-2">
                        <span className="truncate font-semibold text-zinc-900">{name}</span>
                        <span className="shrink-0 text-xs text-zinc-500">{time}</span>
                    </span>
                    <span className="flex justify-between gap-2">
                        <span className="truncate text-sm text-zinc-500">{message}</span>
                        {unread > 0 && <span className="bg-brand px-2 text-xs leading-5 text-white rounded-full">{unread}</span>}
                    </span>
                </span>
            </button>
        </li>
    );
}