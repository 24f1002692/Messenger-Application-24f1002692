export default function SubmitButton({ loading, children }){
    return (
        <button type="submit" disabled={loading}
            className={`group mt-2 flex w-full items-center justify-center gap-2 rounded-xl cursor-pointer
                bg-brand px-4 py-3 text-sm font-semibold text-white shadow-sm transition
                hover:bg-brand-dark hover:shadow-lg active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60`
            }
        >
            {loading ? (
                <>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity="0.25" />
                        <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    please wait...
                </>
            ) : (
                <>
                    {children}
                    <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </>
            )}
        </button>
    );
}