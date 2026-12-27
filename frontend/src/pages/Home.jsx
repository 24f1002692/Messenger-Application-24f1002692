import { useAuth } from "../hooks/useAuth.js";
import Brand from "../components/Brand.jsx";

export default function Home() {
    const { user, signout } = useAuth();
    return (
        <div>
            <Brand />
            <div>
                <h1>Hi, {user.username}</h1>
                <p>{user.email}</p>
                <p>{user.phone}</p>
                <button
                    onClick={signout}
                    className="mt-6 w-full cursor-pointer rounded-xl bg-zinc-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 active:scale-[0.99]"
                >
                    Sign out
                </button>
            </div>
        </div>
    );
}