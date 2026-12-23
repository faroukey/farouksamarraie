"use client";
import React, { useSyncExternalStore } from "react";
import { MdLightbulbOutline, MdLightbulb } from 'react-icons/md';

type Theme = 'light' | 'dark';

// The "dark" class on <html> is the source of truth; layout.tsx sets it before first paint.
function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
}

const getTheme = (): Theme => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');
const getServerTheme = (): Theme | null => null;

function setTheme(theme: Theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
        window.localStorage.setItem('theme', theme);
    } catch {
        // Storage can be blocked; the theme still changes for this page.
    }
}

export default function ThemeToggle() {
    const theme = useSyncExternalStore<Theme | null>(subscribe, getTheme, getServerTheme);

    if (!theme) return null;

    return (
        <button
            aria-label="Toggle Dark Mode"
            className={`ml-4 w-12 h-7 flex items-center rounded-full border border-black/20 dark:border-white/30 bg-white dark:bg-black transition-colors duration-500 relative focus:outline-none`}
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
            <span
                className={`absolute left-1 top-1 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-500 shadow-md
                    ${theme === 'dark' ? 'translate-x-5 bg-neutral-900' : 'translate-x-0 bg-yellow-400'}`}
            >
                {theme === 'dark' ? (
                    <MdLightbulb className="w-4 h-4 text-yellow-300" />
                ) : (
                    <MdLightbulbOutline className="w-4 h-4 text-yellow-500" />
                )}
            </span>
        </button>
    );
}
