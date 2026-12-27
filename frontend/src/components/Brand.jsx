export default function Brand({ inverted=false, compact=false}) {
    const back = inverted ? "#fff" : "var(--color-brand)";
    const front = inverted ? "var(--color-brand-dark)" : "#fff";

    return (
        <div className="flex items-center gap-2.5">
            <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
                <path d="M22 6h20a16 16 0 0 1 16 16v14a16 16 0 0 1-16 16H27l-12 9v-11A16 16 0 0 1 6 36V22A16 16 0 0 1 22 6z" fill={back} />
                <rect x="20" y="17" width="6" height="24" rx="3" fill={front} />
                <rect x="38" y="17" width="6" height="24" rx="3" fill={front} />
                <rect x="23" y="26" width="18" height="6" rx="3" fill={front} />
            </svg>
            {!compact && <span className={`text-xl font-bold tracking-tight ${inverted ? "text-white": "text-zinc-900"}`}>Halo</span>}
        </div>
    );
}