import { useEffect, useState } from "react";

export function useTheme() {
    const [isDark, setIsDark] = useState(() => {
        const saved = localStorage.getItem("theme");
        return saved === "dark";
    });

    useEffect(() => {
        const root = document.documentElement; // <html>
        if (isDark) root.classList.add("dark");
        else root.classList.remove("dark");

        localStorage.setItem("theme", isDark ? "dark" : "light");
    }, [isDark]);

    return { isDark, toggle: () => setIsDark((v) => !v), setIsDark };
}
