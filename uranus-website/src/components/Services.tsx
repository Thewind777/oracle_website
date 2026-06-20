"use client";

import { services } from "@/lib/data";

export default function Services() {
    return (
        <section id="services" className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12 md:mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>خدماتنا</h2>
                    <p className="text-lg" style={{ color: "var(--color-text-secondary)" }} max-w-2xl mx-auto>
                        نقدم مجموعة متكاملة من الخدمات الإعلانية والتسويقية لتعزيز وجودك الرقمي
                    </p>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <div
                            key={i}
                            className="group rounded-2xl p-6 hover:shadow-lg transition-all duration-300"
                            style={{
                                backgroundColor: "var(--color-surface)",
                                border: "1px solid var(--color-border)",
                            }}
                        >
                            <div className="w-full aspect-square max-w-[100px] mx-auto mb-4 rounded-xl overflow-hidden bg-black/90 flex items-center justify-center p-3">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                            <h3 className="text-lg font-bold mb-2 text-center" style={{ color: "var(--color-text-primary)" }}>{service.title}</h3>
                            <p className="text-sm text-center leading-relaxed" style={{ color: "var(--color-text-secondary)" }}>{service.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}