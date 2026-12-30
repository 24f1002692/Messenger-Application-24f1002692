import {BackIcon} from "../Icons.jsx";

export default function PanelHeader({ title, onBack }) {
    return (
        <header className="flex items-center gap-3 p-4">
            <button
                type="button"
                aria-label="Back"
                onClick={onBack}
                className="cursor-pointer rounded-full p-2 hover:bg-zinc-100"
            >
                <BackIcon />
            </button>
            <h1 className="text-lg text-zinc-900">{title}</h1>
        </header>
    );
}