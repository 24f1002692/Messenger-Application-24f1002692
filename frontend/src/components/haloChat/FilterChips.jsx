const filters = ["All", "Unread", "Favourites", "Groups"];

export default function FilterChips() {
    return (
        <div className="flex gap-2 overflow-x-auto">
            {filters.map((name, i) => {
                return <button 
                    key={name} type="button"
                    className={`cursor-pointer rounded-full border px-4 py-1.5 text-sm 
                        ${i === 0 ? "border-brand bg-brand/10 font-semibold text-brand" : "border-zinc-200 text-zinc-600 hover:bg-zinc-100"}`}>
                    {name}
                </button>
            })}
        </div>
    );
}