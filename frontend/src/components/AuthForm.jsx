export default function AuthForm({ title, subtitle, footer, children }) {
    return (
        <div className="animate-fade-up w-full max-w-sm">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">
                {title}
            </h1>
            {subtitle && <p className="mt-2 text-sm text-zinc-500">{subtitle}</p>}
            <div className="mt-7">{children}</div>
            {footer && <p className="mt-6 text-center text-sm text-zinc-600">{footer}</p>}
        </div>
    );
}