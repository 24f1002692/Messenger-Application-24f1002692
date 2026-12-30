import { useState } from "react";
import ProfileField from "./ProfileField";
import { PencilIcon } from "../Icons";
import { signupSchema } from "../../validators/authSchema.js";
import {useToast} from "../../hooks/useToast.js";

export default function UsernameField({ value, onSave }){
    const [draft, setDraft] = useState(null);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);
    const toast = useToast();

    if(draft === null){
        return (
            <ProfileField 
                label="Username" value={value}
                actionLabel="Edit username"
                icon={PencilIcon}
                onAction={() => setDraft(value)}
            />
        );
    }

    function close() {
        setDraft(null);
        setError("");
    }

    async function handleSubmit(e) {
        e.preventDefault();
        const result = signupSchema.shape.username.safeParse(draft);
        if(!result.success) {
            return setError(result.error.issues[0].message);
        }

        if(result.data === value){
            return close();
        }

        setError("");
        setSaving(true);
        try{
            await onSave(result.data);
            toast.success("Username updated");
            close();
        } catch(err) {
            setError(err.fieldErrors?.username?.[0] || err.message);
        }finally{
            setSaving(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="px-6 py-4">
            <label htmlFor="new-username" className="text-sm text-brand">Username</label>
            <input
                id="new-username"
                value={draft}
                autoFocus
                onChange={(e) => setDraft(e.target.value)}
                className="border-b-2 border-brand w-full py-1 outline-none text-zinc-900 pl-1"
            />

            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
            <div className="mt-2 flex justify-end gap-4 text-sm font-semibold">
                <button
                    type="button"
                    onClick={close}
                    disabled={saving}
                    className="cursor-pointer text-zinc-500"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={saving}
                    className="cursor-pointer text-brand disabled:opacity-50"
                >
                    {saving ? "Saving..." : "Save"}
                </button>
            </div>
        </form>
    );
}