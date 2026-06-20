"use client";

import { whyChooseUs } from "@/lib/data";

export default function WhyChooseUs() {
    return (
        <section className="py-16 md:py-24" style={{ backgroundColor: "var(--color-surface)" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>لماذا أورانوس؟</h2>
                    <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
                        نتميز عن غيرنا بفهمنا العميق للسوق الليبي
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {whyChooseUs.map((item, i) => (
                        <div key={i} className="text-center p-6">
                            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: "color-mix(in srgb, var(--color-primary-action) 10%, transparent)" }}>
                                <svg className="w-7 h-7" style={{ color: "var(--color-primary-action)" }} fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-bold mb-2" style={{ color: "var(--color-text-primary)" }}>{item.title}</h3>
                            <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}