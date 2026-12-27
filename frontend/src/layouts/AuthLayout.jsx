import { useState } from "react";
import { Outlet, useLocation } from "react-router";
import Brand from "../components/Brand.jsx";
import BrandPanel from "../components/BrandPanel.jsx";

export default function AuthLayout(){
    const { pathname } = useLocation();
    const [draft, setDraft] = useState(null);

    const closed = pathname === "/welcome";
    if(pathname === "/signin" && draft) setDraft(null);

    return (
        <div className={`min-h-screen bg-white lg:grid transition-[grid-template-columns] duration-900 ease-in-out motion-reduce:transition-none ${closed ? "lg:grid-cols-[7%_93%]" : "lg:grid-cols-[44%_56%]"}`}>
            <BrandPanel pathname={pathname} closed={closed} />
            <main className="flex min-h-screen min-w-0 flex-col px-6 py-6 sm:px-10">
                <div className="lg:hidden"><Brand /></div>
                <div className="flex flex-1 items-center justify-center py-8">
                    <Outlet context={{ draft, setDraft }} />
                </div>
            </main>
        </div>
    );
}