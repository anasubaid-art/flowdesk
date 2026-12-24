import { useEffect } from "react";
import { useLocation } from "react-router";

export default function ScrollToHash() {
    const {hash, key} = useLocation();
    useEffect(() => {
        if (!hash) return;
        const element = document.getElementById(hash.slice(1));

        if (element) {
            element.scrollIntoView({
                behavior: window.matchMedia(
                    '(prefers-reduced-motion: reduce)'
                ).matches ? 'instant' : 'smooth',
                block: 'start',
            });
        }
    }, [hash, key]);
    return null;
}