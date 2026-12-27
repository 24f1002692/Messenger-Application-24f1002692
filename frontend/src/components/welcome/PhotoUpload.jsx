import { useEffect, useRef } from "react";

export default function PhotoUpload({ photo, onChange }) {
    const imgRef = useRef(null);

    useEffect(() => {
        if(!photo) return;
        const url = URL.createObjectURL(photo);
        imgRef.current.src = url;

        return () => URL.revokeObjectURL(url);
    }, [photo]);

    return (
        <label className="relative mx-auto flex h-24 w-24 cursor-pointer items-center justify-center rounded-full bg-brand/10 text-4xl text-brand ring-8 ring-brand/5 focus-within:ring-brand/30">
            {photo ? <img ref={imgRef} alt="Preview" className="h-full w-full rounded-full object-cover" /> : "+"}
            <input 
                type="file" accept="image/*" required={!photo} aria-label="Profile picture"
                className="sr-only"
                onChange={(e) => onChange(e.target.files[0] ?? null)}
            />
        </label>
    );
}