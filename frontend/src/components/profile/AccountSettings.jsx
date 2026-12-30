import { ChevronRightIcon, TrashIcon } from "../Icons";
import PanelHeader from "./PanelHeader";

export default function AccountSettings({ onBack, onDelete }){
    return (
        <>
            <PanelHeader title="Account" onBack={onBack} />
            <div className="px-2">
                <button
                    type="button"
                    onClick={onDelete}
                    className="w-full flex items-center gap-4 px-5 py-3 text-left text-red-600 hover:bg-red-50 rounded-xl cursor-pointer"
                >
                    <TrashIcon />
                    <span className="flex-1 font-medium">Delete account</span>
                    <ChevronRightIcon />
                </button>
            </div>
        </>
    );
}