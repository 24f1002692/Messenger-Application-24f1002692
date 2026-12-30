import { useState } from "react";
import FormField from "../FormField.jsx";
import PanelHeader from "./PanelHeader.jsx";
import { useToast } from "../../hooks/useToast.js";

export default function DeleteAccount({ onBack, onConfirm }) {
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState(false);
    const toast = useToast();

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");
        setDeleting(true);
        try{
            await onConfirm(password);
            toast.success("Your account has been deleted");
        }catch(err){
            setError(err.message);
            setDeleting(false);
        }
    }

    return (
        <>
            <PanelHeader title="Delete account" onBack={onBack} />
            <form onSubmit={handleSubmit} className="px-6 pb-6 flex-1 overflow-y-auto">
                <p className="font-medium text-red-600">This cannot be undone</p>
                <p className="mt-1.25 mb-10 text-sm text-zinc-600">
                    Deleting your account removes your profile and signs you out on every device.
                </p>

                <FormField
                    label="Enter your password to confirm"
                    id="delete-password"
                    type="password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => { setPassword(e.target.value); setError(""); }}
                    error={error}
                />

                <button
                    type="submit"
                    disabled={!password || deleting}
                    className={`mt-6 w-full bg-red-600 text-white font-semibold 
                        py-3 rounded-xl cursor-pointer hover:bg-red-700 
                        disabled:cursor-not-allowed disabled:opacity-40
                    `}
                >
                    {deleting ? "Deleting" : "Delete my account"}
                </button>
            </form>
        </>
    );
}