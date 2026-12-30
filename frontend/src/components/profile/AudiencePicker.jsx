import { BackIcon } from "../Icons.jsx";

const audiences = ["Everyone", "My contacts", "My contacts except...", "Nobody"];

export default function AudiencePicker({ value, onChange, onBack }){
    return (
        <>
            <header className="flex items-center gap-3 p-5">
                <button
                    type="button" aria-label="Back" onClick={onBack}
                    className="cursor-pointer rounded-full p-2 hover:bg-zinc-100"
                >
                    <BackIcon />
                </button>
                <h2 className="text-md font-medium">About</h2>
            </header>
            <fieldset className="px-7 pb-8">
                <legend className="mb-2 text-sm text-zinc-700">Who can see my about</legend>
                {audiences.map((name) => {
                    return (
                        <label key={name} className="flex items-center gap-4 py-3 cursor-pointer text-zinc-800 text-md font-medium">
                            <input 
                                type="radio" name="audience" checked={value === name}
                                onChange={() => onChange(name)} 
                                className="h-5 w-5 accent-brand cursor-pointer"
                            />
                            {name}
                        </label>
                    )
                })}
            </fieldset>
        </>
    );
}