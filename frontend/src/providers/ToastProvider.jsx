import { useCallback, useMemo, useState } from "react";
import { ToastContext } from "../contexts/toastContext.js";

const SHOW_MS = 3000;
const EXIT_MS = 300;
let nextId = 1;

const STYLES = {
    error: { bar: "bg-red-500", icon: "text-red-500" },
    success: { bar: "bg-emerald-500", icon: "text-emerald-500" },
    info: { bar: "bg-blue-500", icon: "text-blue-500" },
};

function ToastIcon({ type }) {
    const common = {
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLineCap: "round",
        strokeLinejoin: "round",
        className: `h-5 w-5 shrink-0 ${STYLES[type].icon}`,
        "aria-hidden": true
    }

    if(type === "success"){
        return <svg {...common}>
            <circle cx="12" cy="12" r="9" />
            <path d="m8 12 3 3 5-6" />
        </svg>
    }

    if(type === "info"){
        return <svg {...common}>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 11v5M12 8h.01" />
        </svg>
    }

    return <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 8v5M12 16h.01" />
    </svg>
}

export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const dismiss = useCallback((id) => {
        setToasts((list) => {
            return list.map((t) => {
                return t.id === id ? {...t, leaving: true} : t
            });
        });

        setTimeout(() => {
            setToasts((list) => {
                return list.filter((t) => t.id !== id)
            });
        }, EXIT_MS);
    }, []);

    const show = useCallback((type, message) => {
        const id = nextId++;
        setToasts((list) => {
            return [...list, { id, type, message, leaving: false }]
        });
        setTimeout(() => dismiss(id), SHOW_MS);
    }, [dismiss]);

    const api = useMemo(() => ({
        error: (message) => show("error", message),
        success: (message) => show("success", message),
        info: (message) => show("info", message)
    }), [show]);

    return (
        <ToastContext.Provider value={api}>
            {children}
            <div className="pointer-events-none fixed right-4 top-4 z-50 flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3">
                {toasts.map((t) => (
                    <div 
                        key={t.id} role={t.type === "error" ? "alert" : "status"}
                        className={`pointer-events-auto relative flex items-start gap-3
                            overflow-hidden rounded-xl border border-zinc-200 bg-white 
                            py-3.5 pl-5 pr-3 shadow-xl shadow-zinc-900/10 ${t.leaving ? "animate-toast-out" : "animate-toast-in"}
                        `}
                    >
                        <span className={`absolute inset-y-0 left-0 w-1.5 ${STYLES[t.type].bar}`} />
                        <ToastIcon type={t.type} />
                        <p className="flex-1 text-sm font-medium text-zinc-800">
                            {t.message}
                        </p>
                        <button
                            type="button"
                            onClick={() => dismiss(t.id)}
                            aria-label="Close"
                            className="rounded-md p-1 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 cursor-pointer"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                className="h-4 w-4"
                            >
                                <path d="M6 6l12 12M18 6 6 18" />
                            </svg>
                        </button>
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
}