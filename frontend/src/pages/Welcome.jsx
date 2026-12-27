import { useState } from "react";
import { Navigate, useNavigate, useOutletContext } from "react-router";
import { useToast } from "../hooks/useToast.js";
import { signup } from "../lib/authApi.js";

import VerifyStep from "../components/welcome/VerifyStep.jsx";
import ProfileStep from "../components/welcome/ProfileStep.jsx";
import FinishStep from "../components/welcome/FinishStep.jsx";
import SubmitButton from "../components/SubmitButton.jsx";

export default function Welcome() {
    const navigate = useNavigate();
    const toast = useToast();
    const { draft } = useOutletContext();
    const [step, setStep] = useState(0);
    const [photo, setPhoto] = useState(null);
    const [loading, setLoading] = useState(false);

    if (!draft) return <Navigate to="/signup" replace />;

    async function handleSubmit(e) {
        e.preventDefault();
        if(step < 2) return setStep(step+1);

        setLoading(true);
        try {
            await signup(draft);
            toast.success("Account created. Please sign in");
            navigate("/signin");
        } catch(err){
            toast.error(err.message || "Something went wrong");
            navigate("/signup", { state: { fieldErrors: err.fieldErrors } });
        }finally{
            setLoading(false);
        }
    }

    function skipPhoto() {
        setPhoto(null);
        setStep(2);
    }

    return (
        <form key={step} onSubmit={handleSubmit} className="w-full max-w-sm animate-fade-up space-y-5">
            {step === 0 && <VerifyStep />}
            {step === 1 && <ProfileStep photo={photo} onPhotoChange={setPhoto} />}
            {step === 2 && <FinishStep username={draft.username} email={draft.email} />}

            <SubmitButton loading={loading}>
                {step < 2 ? "Continue" : "Create Account"}
            </SubmitButton>

            {step === 1 && (
                <button type="button" onClick={skipPhoto} className="w-full cursor-pointer text-sm font-semibold text-zinc-600 underline">
                    Skip for now
                </button>
            )}
        </form>
    );
}