import { useState } from "react";
import { CloseIcon, LockIcon, ChevronDownIcon, CheckIcon } from "../Icons";

const MAX = 50;
const presets = ["🟢 Ready to talk", "📚 In study mode", "💻 Busy coding", "🎧 Listening to music", "😴 Will reply later"];
const durations = [["1 hour", 1], ["8 hours", 8], ["1 day", 24], ["1 week", 168]];

export default function AboutForm({ draft, onChange, onAudience, onClose, onSave }) {
    const [now] = useState(() => Date.now());
    const until = new Date(now + draft.hours * 3600000).toLocaleString([], { weekday: "long", hour: "numeric", minute: "2-digit" });

    return (
        <form onSubmit={(e) => { e.preventDefault(); onSave(); }}>
            <header className="flex items-center gap-3 p-5">
                <button 
                    type="button" aria-label="Close" onClick={onClose}
                    className="cursor-pointer p-2 rounded-full hover:bg-zinc-100"
                >
                    <CloseIcon />
                </button>
                <h2 className="text-md font-medium">About</h2>
            </header>
            <div className="px-7">
                <div className="relative">
                    <input
                        value={draft.text} maxLength={MAX}
                        onChange={(e) => onChange({ text: e.target.value })}
                        placeholder="Share a thought"
                        aria-label="About"
                        className="w-full border border-zinc-300 rounded-xl py-3 pr-11 pl-4 outline-none focus:border-brand-dark"
                    />
                    {draft.text && (
                        <button
                            type="button"
                            aria-label="Clear"
                            onClick={() => onChange({ text: "" })}
                            className="absolute top-3.5 right-3 cursor-pointer text-zinc-500"
                        >
                            <CloseIcon />
                        </button>
                    )}
                </div>
                <p className="mt-1.25 mr-2.5 text-right text-xs text-zinc-500">{draft.text.length}/{MAX}</p>
                <p className="my-3 flex items-center gap-3 text-sm text-zinc-600 ml-1">
                    <LockIcon /> Visible to:
                    <button
                        type="button"
                        onClick={onAudience}
                        className="cursor-pointer font-semibold text-brand"
                    >
                        {draft.audience} ›
                    </button>
                </p>

                <label className="block text-xs text-zinc-500">
                    <div className="ml-1.5">Duration</div>
                    <span className="relative mt-1 block">
                        <select
                            value={draft.hours}
                            onChange={(e) => onChange({ hours: Number(e.target.value) })}
                            className="w-full appearance-none pr-11 border border-zinc-300 p-3 rounded-xl cursor-pointer text-sm bg-white text-zinc-900 outline-none focus:border-brand-dark"
                        >
                            {durations.map(([label, hours]) => (
                                <option key={hours} value={hours}>{label}</option>
                            ))}
                        </select>
                        <span className="pointer-events-none absolute inset-y-0 right-3.5 flex items-center text-zinc-800">
                            <ChevronDownIcon />
                        </span>
                    </span>
                </label>
                <p className="mt-1.25 ml-1.5 text-xs text-zinc-500">Until {until}</p>
            </div>

            <div className="mt-4 border-t border-zinc-200 py-2">
                {presets.map((preset) => {
                    return (
                        <button
                            key={preset}
                            type="button"
                            onClick={() => onChange({ text: preset })}
                            className="block w-full cursor-pointer px-7 py-3 text-left text-sm hover:bg-zinc-100"
                        >
                            {preset}
                        </button>
                    );
                })}
            </div>
            <div className="flex justify-end bg-zinc-50 px-7 py-4">
                <button
                    type="submit" aria-label="Save" title="Save"
                    disabled={!draft.text.trim()}
                    className={`flex h-12 w-12 cursor-pointer items-center justify-center 
                        rounded-full bg-brand text-white transition hover:bg-brand-dark 
                        disabled:cursor-not-allowed disabled:bg-zinc-200 disabled:text-zinc-400
                    `}
                >
                    <CheckIcon />
                </button>
            </div>
        </form>
    );
}