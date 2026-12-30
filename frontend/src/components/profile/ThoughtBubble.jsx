import { randomThought } from "../../data/thoughts.js";

export default function ThoughtBubble({ text, onClick }){
    return (
        <button type="button" onClick={onClick} aria-label="Set about"
            className={`absolute bottom-full left-1/2 z-10 -mb-3 w-max max-w-64 -translate-x-1/2 
                bg-white cursor-pointer rounded-3xl px-6 py-3 text-sm text-zinc-500 
                shadow-[0_4px_24px_rgb(0_0_0/0.14)] transition hover:scale-105
            `}
        >
            <span className="block truncate">{text || randomThought }</span>
            <span className="absolute -bottom-2 left-8 h-4.5 w-4.5 rounded-full bg-white" />
            <span className="absolute -bottom-4 left-12 h-2.25 w-2.25 rounded-full bg-white"/>
        </button>
    );
}