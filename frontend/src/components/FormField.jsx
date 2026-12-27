import { useState } from "react";

export default function FormField({ label, id, error, required, icon, type="text", ...inputProps }) {
    const [show, setShow] = useState(false);
    const isPassword = type === "password";

    return (
        <div>
            <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-zinc-800">
                {label}{required && <span className="ml-0.5 text-red-500">*</span>}
            </label>
            <div className="relative">
                {error && (
                    <div id={`${id}-error`} role="alert"
                        className={`animate-pop pointer-events-none absolute bottom-full right-0 z-20 
                            mb-2.5 max-w-[16rem] rounded-lg bg-red-600 px-3 py-1.5 text-xs font-medium text-white
                            shadow-lg shadow-red-600/20`
                        }
                    >
                        {error}
                        <span className="absolute -bottom-1 right-5 h-2.5 w-2.5 rotate-45 rounded-xs bg-red-600" />
                    </div>
                )}

                {icon && (
                    <span className={`pointer-events-none absolute inset-y-0 left-3.5 flex items-center ${error ? "text-red-400" : "text-zinc-500"}`}>
                        {icon}
                    </span>
                )}

                <input id={id} name={id} type={isPassword && show ? "text" : type}
                    aria-required={required} aria-invalid={error ? "true" : undefined}
                    className={`w-full rounded-xl border bg-white py-3 text-sm text-zinc-900 placeholder:text-zinc-500 outline-none transition
                            read-only:bg-zinc-50 read-only:text-zinc-500
                        ${icon ? "pl-11" : "pl-4"} ${isPassword ? "pr-16" : "pr-4"}
                        ${error
                            ? "border-red-500 focus:ring-4 focus:ring-red-500/10"
                            : "border-zinc-300 hover:border-zinc-400 focus:border-brand focus:ring-1 focus:ring-brand"}`}
                    {...inputProps}
                />

                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShow((s) => !s)}
                        className="absolute inset-y-0 right-3.5 text-xs font-medium text-zinc-500 hover:text-zinc-900 cursor-pointer"
                    >
                        {show ? "Hide" : "Show"}
                    </button>
                )}
            </div>
        </div>
    );
}