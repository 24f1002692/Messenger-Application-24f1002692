import StepHeader from "./StepHeader.jsx";
import { inputClass } from "./inputClass.js";
import { MailIcon } from "../Icons.jsx";

export default function VerifyStep() {
    return (
        <>
            <StepHeader step={0} icon={<MailIcon/>} title="Verify your email" text="Email codes are coming soon. Just continue." />
            <input className={`${inputClass} text-center tracking-[0.6em]`} inputMode="numeric" maxLength={6} placeholder="••••••" aria-label="6-digit code" />
        </>
    );
}