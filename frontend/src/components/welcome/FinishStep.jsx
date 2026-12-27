import StepHeader from "./StepHeader.jsx";

export default function FinishStep({ username, email }) {
    return (
        <>
            <StepHeader step={2} icon="✓" title="You’re all set" text="Create your account, then sign in." />
            <div className="rounded-2xl border border-zinc-200 p-4">
                <p className="font-semibold">{username}</p>
                <p className="text-sm text-zinc-500">{email}</p>
            </div>
        </>
    );
}