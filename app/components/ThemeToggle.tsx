"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { MdDarkMode, MdLightMode } from 'react-icons/md'

export default function ThemeToggle() {

    const emptySubscribe = () => () => { };

    const { resolvedTheme, setTheme } = useTheme();
    const isClient = useSyncExternalStore(
        emptySubscribe,
        () => true,
        () => false
    );

    if (!isClient) {
        return <div className="w-9 h-9" aria-hidden="true"/>;
    }

    const isDark = resolvedTheme === "dark";
    const nextTheme = isDark ? "light" : "dark";
    const label = isDark ? "change to light theme" : 'change to dark theme';

    return (
        <button
            type="button"
            onClick={() => setTheme(nextTheme)}
            aria-label={label}
            aria-pressed={isDark}
            title={label}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-xl text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
            {isDark ? (
                <MdLightMode className="text-warning" aria-hidden="true" />
            ) : (
                <MdDarkMode className="text-primary" aria-hidden="true" />
            )}
        </button>
    )
}