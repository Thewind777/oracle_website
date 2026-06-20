"use client";

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";
import { palettes, defaultPalette, Palette } from "./palettes";

interface ThemeContextType {
    currentPalette: Palette;
    setPalette: (id: string) => void;
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType>({
    currentPalette: defaultPalette,
    setPalette: () => { },
    isOpen: false,
    setIsOpen: () => { },
});

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [currentPalette, setCurrentPalette] = useState<Palette>(defaultPalette);
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const saved = localStorage.getItem("uranus-palette");
        if (saved) {
            const p = palettes.find((p) => p.id === saved);
            if (p) setCurrentPalette(p);
        }
    }, []);

    const applyPalette = useCallback((palette: Palette) => {
        const root = document.documentElement;
        const c = palette.colors;
        root.style.setProperty("--color-primary-dark", c.primaryDark);
        root.style.setProperty("--color-primary-action", c.primaryAction);
        root.style.setProperty("--color-accent", c.accent);
        root.style.setProperty("--color-soft-accent", c.softAccent);
        root.style.setProperty("--color-background", c.background);
        root.style.setProperty("--color-text-primary", c.textPrimary);
        root.style.setProperty("--color-text-secondary", c.textSecondary);
        root.style.setProperty("--color-border", c.border);
        root.style.setProperty("--color-surface", c.surface);
        root.style.setProperty("--color-success", c.success);
        root.style.setProperty("--color-warning", c.warning);
        root.style.fontFamily = palette.fontFamily;
    }, []);

    const setPalette = useCallback(
        (id: string) => {
            const p = palettes.find((p) => p.id === id);
            if (p) {
                setCurrentPalette(p);
                applyPalette(p);
                localStorage.setItem("uranus-palette", id);
            }
        },
        [applyPalette]
    );

    useEffect(() => {
        if (mounted) applyPalette(currentPalette);
    }, [mounted, currentPalette, applyPalette]);

    return (
        <ThemeContext.Provider value={{ currentPalette, setPalette, isOpen, setIsOpen }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}