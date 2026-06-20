"use client";

const items = [
    "متخصصون في السوق الليبي",
    "أسعار واضحة ومعلنة",
    "دعم مباشر عبر واتساب",
    "استهداف دقيق للعملاء",
    "إجراءات بسيطة وسريعة",
];

export default function TrustBar() {
    return (
        <section style={{ backgroundColor: "var(--color-primary-dark)" }} className="py-6 md:py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8">
                    {items.map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-white/90">
                            <svg className="w-5 h-5 flex-shrink-0" style={{ color: "var(--color-soft-accent)" }} fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                            <span className="text-sm md:text-base font-medium">{item}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}