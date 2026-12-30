export default function ProfileField({ label, value, actionLabel, onAction, icon: Icon }){
    return (
        <div className="px-6 py-4">
            <p className="text-sm text-zinc-500">{label}</p>
            <div className="flex items-center justify-between">
                <p className="truncate text-zinc-900">{value}</p>
                {Icon && (
                    <button
                        type="button"
                        aria-label={actionLabel}
                        onClick={onAction}
                        className="text-zinc-700 hover:bg-zinc-100 cursor-pointer rounded-full px-1"
                    >
                        <Icon />
                    </button>
                )}
            </div>
        </div>
    );
}