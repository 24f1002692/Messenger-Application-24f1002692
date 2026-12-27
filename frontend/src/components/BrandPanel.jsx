import Brand from "./Brand.jsx";

const headlines = {
    "/signin": ["Welcome back!", "Your people", "are waiting."],
    "/signup": ["Say hello.", "Make a friend.", "Start here."],
};
const features = ["Real-time messages", "Find friends by username", "Simple, clean and fast"];
const rings = [300, 480, 660, 840];

export default function BrandPanel({ pathname, closed }) {
    const lines = headlines[pathname] ?? [];

    return (
        <aside className="sticky top-3 m-3 hidden h-[calc(100vh-1.5rem)] min-w-0 overflow-hidden rounded-3xl bg-[radial-gradient(120%_80%_at_0_0,var(--color-brand-light),var(--color-brand-dark))] text-white lg:block">
            {rings.map((size) => (
                <span
                    key={size}
                    className="absolute rounded-full border border-white/15"
                    style={{ width: size, height: size, top: -size / 2, right: -size / 2 }}
                />
            ))}

            <div className="absolute left-4 top-6 xl:left-6">
                <Brand inverted compact={closed} />
            </div>

            <div key={pathname} className={`flex h-full w-[40vw] flex-col justify-center p-12 transition-opacity duration-300 ${closed ? "opacity-0" : "opacity-100"}`}>
                <h2 className="text-4xl font-bold leading-tight xl:text-5xl">
                    {lines.map((line, i) => (
                        <span key={line} className="block animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>{line}</span>
                    ))}
                </h2>
                <p className="mt-5 opacity-80">Stay close to the people you love.</p>
                <ul className="mt-8 space-y-3">
                    {features.map((f) => <li key={f}>✓ {f}</li>)}
                </ul>
            </div>
        </aside>
    );
}