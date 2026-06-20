"use client";

import { howItWorks } from "@/lib/data";

export default function HowItWorks() {
    return (
        <section className="py-16 md:py-24" style={{ backgroundColor: "var(--color-surface)" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>كيف تعمل الخدمة؟</h2>
                    <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
                        خطوات بسيطة وواضحة لبدء حملتك الإعلانية
                    </p>
                </div>

                {/* Desktop: Horizontal Timeline */}
                <div className="hidden md:block relative">
                    <div className="absolute top-12 left-0 right-0 h-0.5" style={{ background: `linear-gradient(to left, var(--color-soft-accent), var(--color-primary-action), var(--color-soft-accent))` }} />
                    <div className="grid grid-cols-6 gap-4">
                        {howItWorks.map((step, i) => (
                            <div key={i} className="relative text-center">
                                <div className="absolute top-12 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full z-10 shadow" style={{ backgroundColor: "var(--color-primary-action)", border: "4px solid var(--color-surface)" }} />
                                <div className="pt-28">
                                    <div className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow" style={{ border: "1px solid var(--color-border)" }}>
                                        <div className="text-xs font-bold mb-1" style={{ color: "var(--color-primary-action)" }}>الخطوة {step.step}</div>
                                        <h3 className="text-sm font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>{step.title}</h3>
                                        <p className="text-xs leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{step.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Mobile: Vertical Timeline */}
                <div className="md:hidden space-y-6">
                    {howItWorks.map((step, i) => (
                        <div key={i} className="relative flex gap-4 pr-8">
                            <div className="absolute right-0 top-0 bottom-0 w-0.5" style={{ backgroundColor: "var(--color-soft-accent)" }} />
                            <div className="absolute right-[-5px] top-1 w-3 h-3 rounded-full z-10" style={{ backgroundColor: "var(--color-primary-action)", border: "2px solid var(--color-surface)" }} />
                            <div className="bg-white rounded-xl p-4 flex-1" style={{ border: "1px solid var(--color-border)" }}>
                                <div className="text-xs font-bold mb-1" style={{ color: "var(--color-primary-action)" }}>الخطوة {step.step}</div>
                                <h3 className="font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>{step.title}</h3>
                                <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{step.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}