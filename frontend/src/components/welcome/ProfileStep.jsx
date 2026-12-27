import StepHeader from "./StepHeader.jsx";
import { inputClass } from "./inputClass.js";
import PhotoUpload from "./PhotoUpload.jsx";

export default function ProfileStep({ photo, onPhotoChange }) {
    return (
        <>
            <StepHeader step={1} title="Set up your profile" text="Add a photo. It isn’t saved yet." />
            <PhotoUpload photo={photo} onChange={onPhotoChange} />
            <input className={inputClass} placeholder="Set about you / Bio" aria-label="About you" />
        </>
    );
}