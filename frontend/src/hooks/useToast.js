import { useContext } from "react";
import { ToastContext } from "../contexts/toastContext.js";

export function useToast() {
    return useContext(ToastContext);
}