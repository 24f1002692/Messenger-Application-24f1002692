export default function StepHeader({ step, icon, title, text }) {
    return (
        <div className="text-center">
            <div className="mb-6 flex justify-center gap-1.5">
                {[0,1,2].map((i) => (
                    <span key={i} className={`h-1.5 w-10 rounded ${i <= step ? "bg-brand" : "bg-zinc-200"}`} />
                ))}
            </div>
            {icon && <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-brand/10 text-3xl text-brand ring-8 ring-brand/5">{icon}</div>}
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">{title}</h1>
            <p className="mt-2 text-sm text-zinc-500">{text}</p>
        </div>
    );
}