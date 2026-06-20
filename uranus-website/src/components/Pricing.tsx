"use client";

import { useState } from "react";
import { packages } from "@/lib/data";

export default function Pricing() {
    const [activeTab, setActiveTab] = useState(0);
    const pkg = packages[activeTab];

    const scrollToWizard = () => {
        const el = document.getElementById("wizard");
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section id="pricing" className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>باقاتنا</h2>
                    <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
                        اختر الباقة المناسبة لاحتياجاتك وميزانيتك
                    </p>
                </div>

                <div className="flex justify-center mb-10">
                    <div className="inline-flex rounded-xl p-1.5" style={{ backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)" }}>
                        {packages.map((p, i) => (
                            <button
                                key={p.id}
                                onClick={() => setActiveTab(i)}
                                className="px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200"
                                style={{
                                    backgroundColor: activeTab === i ? "white" : "transparent",
                                    color: activeTab === i ? "var(--color-text-primary)" : "var(--color-text-secondary)",
                                    boxShadow: activeTab === i ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                                }}
                            >
                                {p.name}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="max-w-3xl mx-auto">
                    <div className="rounded-2xl overflow-hidden" style={{ backgroundColor: "var(--color-surface)", border: "1px solid var(--color-border)" }}>
                        <div className="p-6" style={{ borderBottom: "1px solid var(--color-border)", backgroundColor: "var(--color-surface)" }}>
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="text-2xl">{pkg.icon}</span>
                                    <h3 className="text-xl font-bold mt-1" style={{ color: "var(--color-text-primary)" }}>{pkg.name}</h3>
                                </div>
                                <button onClick={scrollToWizard} className="px-4 py-2 text-white rounded-lg text-sm font-medium" style={{ backgroundColor: "var(--color-primary-action)" }}>
                                    اطلب الباقة
                                </button>
                            </div>
                        </div>

                        <div className="divide-y" style={{ borderColor: "var(--color-border)" }}>
                            {pkg.options.map((option, i) => (
                                <div key={i} className="flex items-center justify-between p-4 md:px-6" style={{ borderColor: "color-mix(in srgb, var(--color-border) 30%, transparent)" }}>
                                    <div className="flex items-center gap-4 md:gap-8">
                                        <div className="text-sm font-bold w-16" style={{ color: "var(--color-text-primary)" }}>{option.days} يوم</div>
                                        <div className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{option.impressions} ظهور</div>
                                    </div>
                                    <div className="text-lg font-bold" style={{ color: "var(--color-primary-action)" }}>{option.price} د.ل</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}