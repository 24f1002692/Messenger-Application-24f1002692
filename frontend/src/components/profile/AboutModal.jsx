import { useRef, useState, useEffect } from "react";
import AboutForm from "./AboutForm";
import AudiencePicker from "./AudiencePicker";

export default function AboutModal({ initial, onSaveAbout, onCloseAbout }){
    const [draft, setDraft] = useState(initial);
    const [picking, setPicking] = useState(false);
    const ref = useRef(null);

    const change = (patch) => {
        return setDraft((old) => (
            {...old, ...patch}
        ))
    };

    useEffect(() => {
        ref.current.showModal();
    }, []);

    function save(){
        onSaveAbout({
            ...draft,
            text: draft.text.trim(),
            expiresAt: Date.now() + draft.hours * 3600000
        });
    }

    return (
        <dialog ref={ref} onClose={onCloseAbout} className="m-auto max-h-[94vh] w-[min(31rem,94vw)] overflow-y-auto bg-white rounded-3xl shadow-2xl backdrop:bg-black/40">
            {picking ? (
                <AudiencePicker 
                    value={draft.audience}
                    onChange={(audience) => change({ audience })}
                    onBack={() => setPicking(false)}
                />
            ): (
                <AboutForm 
                    draft={draft} onChange={change} 
                    onAudience={() => setPicking(true)}
                    onClose={onCloseAbout}
                    onSave={save}
                />
            )}
        </dialog>
    )
}