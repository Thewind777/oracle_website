"use client";

import { useTheme } from "@/lib/ThemeContext";
import { palettes } from "@/lib/palettes";

export default function PaletteSwitcher() {
    const { currentPalette, setPalette, isOpen, setIsOpen } = useTheme();

    return (
        <>
            {/* Floating button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-[60] w-12 h-12 rounded-full shadow-lg flex items-center justify-center transition-all duration-200 hover:scale-105"
                style={{ backgroundColor: currentPalette.colors.primaryAction }}
                aria-label="تغيير الألوان"
            >
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                </svg>
            </button>

            {/* Panel */}
            {isOpen && (
                <>
                    <div className="fixed inset-0 z-[61]" onClick={() => setIsOpen(false)} />
                    <div className="fixed bottom-24 right-6 z-[62] bg-white rounded-2xl shadow-2xl border p-4 w-72 max-h-[70vh] overflow-y-auto">
                        <h3 className="text-sm font-bold mb-3" style={{ color: currentPalette.colors.textPrimary }}>
                            اختر لوحة الألوان
                        </h3>
                        <div className="space-y-2">
                            {palettes.map((p) => {
                                const isActive = currentPalette.id === p.id;
                                return (
                                    <button
                                        key={p.id}
                                        onClick={() => setPalette(p.id)}
                                        className={`w-full text-right p-3 rounded-xl border-2 transition-all ${isActive ? "border-opacity-100" : "border-transparent hover:border-gray-200"
                                            }`}
                                        style={{
                                            borderColor: isActive ? p.colors.primaryAction : undefined,
                                            backgroundColor: p.colors.surface,
                                        }}
                                    >
                                        <div className="flex items-center gap-3">
                                            {/* Color dots */}
                                            <div className="flex gap-1">
                                                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: p.colors.primaryDark }} />
                                                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: p.colors.primaryAction }} />
                                                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: p.colors.accent }} />
                                                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: p.colors.softAccent }} />
                                            </div>
                                            <div className="flex-1">
                                                <div className="text-xs font-bold" style={{ color: p.colors.textPrimary }}>
                                                    {p.name}
                                                </div>
                                                <div className="text-[10px]" style={{ color: p.colors.textSecondary }}>
                                                    {p.font}
                                                </div>
                                            </div>
                                            {isActive && (
                                                <svg className="w-4 h-4" style={{ color: p.colors.primaryAction }} fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                            )}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}
        </>
    );
}