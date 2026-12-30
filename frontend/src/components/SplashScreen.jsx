import Brand from "./Brand.jsx";

export default function SplashScreen() {
    return (
        <div role="status" aria-label="Loading Halo" className="fixed inset-0 z-50 flex flex-col justify-center items-center gap-10 bg-white">
            <div className="scale-150"><Brand /></div>
            <span className="h-1 w-54 bg-brand/15 rounded-full overflow-hidden">
                <span className="h-full w-1/2 block animate-loader rounded-full bg-brand"></span>
            </span>
        </div>
    );
}