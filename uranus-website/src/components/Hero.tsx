"use client";

export default function Hero() {
    const scrollTo = (id: string) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section id="hero" className="relative min-h-screen pt-24 md:pt-28" style={{ backgroundColor: "var(--color-background)" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight" style={{ color: "var(--color-text-primary)" }}>
                                حول متابعيك إلى
                                <span className="block" style={{ color: "var(--color-primary-action)" }}>عملاء حقيقيين</span>
                            </h1>
                            <p className="text-lg md:text-xl leading-relaxed max-w-xl" style={{ color: "var(--color-text-secondary)" }}>
                                نساعد الشركات والمتاجر الليبية على زيادة الوصول والتفاعل والحصول على المزيد من الرسائل والعملاء من خلال حملات إعلانية ممولة مدروسة على فيسبوك.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => scrollTo("wizard")}
                                className="px-8 py-4 text-white rounded-xl text-lg font-semibold transition-all duration-200 shadow-lg hover:shadow-xl"
                                style={{ backgroundColor: "var(--color-primary-action)" }}
                            >
                                ابدأ حملتك الآن
                            </button>
                            <a
                                href="https://wa.me/218923332345"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 border-2 rounded-xl text-lg font-semibold transition-all duration-200 text-center"
                                style={{
                                    borderColor: "var(--color-primary-action)",
                                    color: "var(--color-primary-action)",
                                }}
                            >
                                تواصل عبر واتساب
                            </a>
                        </div>

                        <div className="flex items-center gap-4 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                            <div className="flex -space-x-2">
                                {[1, 2, 3, 4].map((i) => (
                                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold text-white" style={{ backgroundColor: "var(--color-soft-accent)" }}>
                                        {i}
                                    </div>
                                ))}
                            </div>
                            <span>أكثر من <strong>50+</strong> حملة ناجحة</span>
                        </div>
                    </div>

                    {/* Right Side - Campaign Visual */}
                    <div className="relative">
                        <div className="bg-white rounded-2xl shadow-xl p-6 space-y-6" style={{ border: "1px solid var(--color-border)" }}>
                            {/* Before Campaign */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-sm font-medium" style={{ color: "var(--color-text-secondary)" }}>
                                    <div className="w-2 h-2 rounded-full bg-red-400"></div>
                                    قبل الحملة
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    {["150", "12", "3"].map((val, i) => (
                                        <div key={i} className="bg-gray-50 rounded-xl p-3 text-center">
                                            <div className="text-lg font-bold text-gray-400">{val}</div>
                                            <div className="text-xs text-gray-400">{["متابع", "تفاعل", "رسالة"][i]}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Arrow */}
                            <div className="relative flex items-center justify-center">
                                <div className="w-full h-px" style={{ background: `linear-gradient(to right, transparent, var(--color-primary-action), transparent)` }}></div>
                                <div className="absolute text-white px-4 py-1.5 rounded-full text-xs font-bold" style={{ backgroundColor: "var(--color-primary-action)" }}>
                                    إعلان ممول
                                </div>
                            </div>

                            {/* After Campaign */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 text-sm font-medium" style={{ color: "var(--color-text-primary)" }}>
                                    <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                    بعد الحملة
                                </div>
                                <div className="grid grid-cols-3 gap-3">
                                    {[
                                        { val: "2.5k+", label: "متابع" },
                                        { val: "850+", label: "تفاعل" },
                                        { val: "200+", label: "رسالة" },
                                    ].map((item, i) => (
                                        <div key={i} className="rounded-xl p-3 text-center" style={{
                                            backgroundColor: "var(--color-surface)",
                                            border: "1px solid color-mix(in srgb, var(--color-soft-accent) 30%, transparent)",
                                        }}>
                                            <div className="text-lg font-bold" style={{ color: "var(--color-primary-action)" }}>{item.val}</div>
                                            <div className="text-xs" style={{ color: "var(--color-text-secondary)" }}>{item.label}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Growth indicator */}
                            <div className="bg-gradient-to-l from-green-50 to-transparent rounded-xl p-4 border border-green-100">
                                <div className="text-sm font-medium text-green-700">نمو في التفاعل +700%</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}