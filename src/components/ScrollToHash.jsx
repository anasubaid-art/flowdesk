import { useEffect } from "react";
import { useLocation } from "react-router";

export default function ScrollToHash() {
    const {hash, key} = useLocation();
    useEffect(() => {
        if (!hash) {
            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'instant',
            });
            return;
        }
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