"use client";

import { useState } from "react";
import { packages, businessTypes, campaignGoals, followerRanges, pageActivityLevels, companyInfo } from "@/lib/data";

type FormStep = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

interface FormState {
    fullName: string; phone: string; whatsapp: string; city: string;
    businessName: string; businessType: string; facebookUrl: string; businessDescription: string;
    followersCount: string; pageActivity: string;
    campaignGoal: string; additionalNotes: string;
    selectedPackage: string; selectedDuration: number;
    hasCreativeAssets: string;
    paymentMethod: string; preferredBranch: string;
    needsAccessHelp: string;
}

const initialForm: FormState = {
    fullName: "", phone: "", whatsapp: "", city: "",
    businessName: "", businessType: "", facebookUrl: "", businessDescription: "",
    followersCount: "", pageActivity: "",
    campaignGoal: "", additionalNotes: "",
    selectedPackage: "bronze", selectedDuration: 7,
    hasCreativeAssets: "",
    paymentMethod: "", preferredBranch: "",
    needsAccessHelp: "",
};

const stepLabels = [
    "معلومات الاتصال", "معلومات النشاط", "حالة الصفحة", "هدف الحملة",
    "اختيار الباقة", "المواد الإعلانية", "طريقة الدفع", "صلاحيات الصفحة"
];

export default function CampaignWizard() {
    const [step, setStep] = useState<FormStep>(1);
    const [form, setForm] = useState<FormState>(initialForm);
    const [submitted, setSubmitted] = useState(false);
    const [requestId, setRequestId] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const update = (field: keyof FormState, value: string | number) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const getPrice = () => {
        const pkg = packages.find(p => p.id === form.selectedPackage);
        if (!pkg) return 0;
        const opt = pkg.options.find(o => o.days === form.selectedDuration);
        return opt?.price || 0;
    };

    const canProceed = () => {
        switch (step) {
            case 1: return form.fullName && form.phone && form.whatsapp;
            case 2: return form.businessName && form.businessType;
            case 3: return form.followersCount && form.pageActivity;
            case 4: return form.campaignGoal;
            case 5: return form.selectedPackage && form.selectedDuration;
            case 6: return true;
            case 7: return form.paymentMethod;
            case 8: return true;
            default: return false;
        }
    };

    const nextStep = () => {
        if (step < 8 && canProceed()) setStep((step + 1) as FormStep);
    };
    const prevStep = () => { if (step > 1) setStep((step - 1) as FormStep); };

    const handleSubmit = async () => {
        setSubmitting(true);
        const id = `URN-${new Date().getFullYear()}-${String(Math.floor(Math.random() * 999999)).padStart(6, "0")}`;

        try {
            const payload = {
                requestId: id, fullName: form.fullName, phone: form.phone, whatsapp: form.whatsapp, city: form.city,
                businessName: form.businessName, businessType: form.businessType, facebookUrl: form.facebookUrl,
                followersCount: form.followersCount, pageActivity: form.pageActivity, campaignGoal: form.campaignGoal,
                selectedPackage: form.selectedPackage, selectedDuration: form.selectedDuration, price: getPrice(),
                paymentMethod: form.paymentMethod, preferredBranch: form.preferredBranch, notes: form.additionalNotes,
            };
            await fetch("/api/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });
        } catch (e) {
            console.error("Submit error:", e);
        }

        setRequestId(id);
        setSubmitted(true);
        setSubmitting(false);
    };

    if (submitted) {
        return (
            <section id="wizard" className="py-16 md:py-24" style={{ backgroundColor: "var(--color-surface)" }}>
                <div className="max-w-2xl mx-auto px-4 text-center">
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>
                    <h2 className="text-3xl font-bold mb-2" style={{ color: "var(--color-text-primary)" }}>تم استلام طلبك بنجاح</h2>
                    <p className="text-lg font-bold mb-6" style={{ color: "var(--color-primary-action)" }}>رقم الطلب: {requestId}</p>
                    <div className="bg-white rounded-2xl p-6 mb-8 text-right" style={{ border: "1px solid var(--color-border)" }}>
                        <h3 className="font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>الخطوات التالية:</h3>
                        <ul className="space-y-3">
                            {["مراجعة الطلب", "التواصل معك", "تجهيز الحملة", "إطلاق الإعلان"].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-sm" style={{ color: "var(--color-text-secondary)" }}>
                                    <div className="w-6 h-6 rounded-full flex items-center justify-center" style={{ backgroundColor: "color-mix(in srgb, var(--color-primary-action) 10%, transparent)" }}>
                                        <svg className="w-3 h-3" style={{ color: "var(--color-primary-action)" }} fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                        <p className="mt-4 text-sm p-3 rounded-lg" style={{ backgroundColor: "var(--color-surface)", color: "var(--color-text-secondary)" }}>
                            سيتم التواصل معك خلال 24 ساعة
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                        <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="px-6 py-3 bg-[#25D366] text-white rounded-xl font-medium hover:bg-[#20BD5A] transition-colors">
                            تواصل عبر واتساب
                        </a>
                        <button onClick={() => { setSubmitted(false); setStep(1); setForm(initialForm); }} className="px-6 py-3 rounded-xl font-medium transition-colors text-white" style={{ backgroundColor: "var(--color-primary-action)" }}>
                            العودة للرئيسية
                        </button>
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section id="wizard" className="py-16 md:py-24" style={{ backgroundColor: "var(--color-surface)" }}>
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-8">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>اطلب حملتك الآن</h2>
                    <p className="text-sm max-w-xl mx-auto" style={{ color: "var(--color-text-secondary)" }}>
                        يمكنك التواصل معنا مباشرة عبر واتساب، أو تعبئة النموذج التالي لتسريع بدء الحملة وتجهيز جميع المعلومات المطلوبة مسبقاً.
                    </p>
                </div>

                <div className="mb-8">
                    <div className="flex items-center justify-between mb-2">
                        {stepLabels.map((label, i) => (
                            <div key={i} className="hidden md:block text-xs font-medium" style={{
                                color: step > i + 1 ? "var(--color-primary-action)" : step === i + 1 ? "var(--color-text-primary)" : "#D1D5DB"
                            }}>
                                {label}
                            </div>
                        ))}
                    </div>
                    <div className="w-full rounded-full h-2" style={{ backgroundColor: "color-mix(in srgb, var(--color-border) 30%, transparent)" }}>
                        <div className="h-2 rounded-full transition-all duration-500" style={{ backgroundColor: "var(--color-primary-action)", width: `${(step / 8) * 100}%` }} />
                    </div>
                    <div className="text-left mt-1 text-xs" style={{ color: "var(--color-text-secondary)" }}>الخطوة {step} من 8</div>
                </div>

                <div className="bg-white rounded-2xl p-6 md:p-8" style={{ border: "1px solid var(--color-border)" }}>
                    {step === 1 && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>معلومات الاتصال</h3>
                            <Input label="الاسم الكامل" value={form.fullName} onChange={v => update("fullName", v)} />
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="رقم الهاتف" value={form.phone} onChange={v => update("phone", v)} type="tel" />
                                <Input label="رقم الواتساب" value={form.whatsapp} onChange={v => update("whatsapp", v)} type="tel" />
                            </div>
                            <Input label="المدينة" value={form.city} onChange={v => update("city", v)} />
                        </div>
                    )}

                    {step === 2 && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>معلومات النشاط التجاري</h3>
                            <Input label="اسم النشاط التجاري" value={form.businessName} onChange={v => update("businessName", v)} />
                            <Select label="نوع النشاط" value={form.businessType} onChange={v => update("businessType", v)} options={businessTypes} placeholder="اختر نوع النشاط" />
                            <Input label="رابط صفحة فيسبوك" value={form.facebookUrl} onChange={v => update("facebookUrl", v)} placeholder="https://www.facebook.com/..." />
                            <Textarea label="وصف النشاط" value={form.businessDescription} onChange={v => update("businessDescription", v)} />
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>حالة الصفحة</h3>
                            <Select label="عدد المتابعين" value={form.followersCount} onChange={v => update("followersCount", v)} options={followerRanges} placeholder="اختر عدد المتابعين" />
                            <Select label="نشاط الصفحة" value={form.pageActivity} onChange={v => update("pageActivity", v)} options={pageActivityLevels} placeholder="اختر مستوى النشاط" />
                        </div>
                    )}

                    {step === 4 && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>هدف الحملة</h3>
                            <Select label="الهدف الأساسي" value={form.campaignGoal} onChange={v => update("campaignGoal", v)} options={campaignGoals} placeholder="اختر هدف الحملة" />
                            <Textarea label="ملاحظات إضافية" value={form.additionalNotes} onChange={v => update("additionalNotes", v)} />
                        </div>
                    )}

                    {step === 5 && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>اختيار الباقة</h3>
                            <div className="grid grid-cols-3 gap-3">
                                {packages.map(p => (
                                    <button key={p.id} onClick={() => update("selectedPackage", p.id)} className="p-4 rounded-xl border-2 text-center transition-all" style={{
                                        borderColor: form.selectedPackage === p.id ? "var(--color-primary-action)" : "var(--color-border)",
                                        backgroundColor: form.selectedPackage === p.id ? "var(--color-surface)" : "white",
                                    }}>
                                        <span className="text-2xl block mb-1">{p.icon}</span>
                                        <div className="text-sm font-bold" style={{ color: "var(--color-text-primary)" }}>{p.name}</div>
                                    </button>
                                ))}
                            </div>
                            {form.selectedPackage && (
                                <div>
                                    <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text-primary)" }}>المدة</label>
                                    <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                                        {packages.find(p => p.id === form.selectedPackage)?.options.map((opt, i) => (
                                            <button key={i} onClick={() => update("selectedDuration", opt.days)} className="p-3 rounded-lg border text-center transition-all" style={{
                                                borderColor: form.selectedDuration === opt.days ? "var(--color-primary-action)" : "var(--color-border)",
                                                backgroundColor: form.selectedDuration === opt.days ? "var(--color-surface)" : "white",
                                            }}>
                                                <div className="text-xs font-bold" style={{ color: "var(--color-text-primary)" }}>{opt.days} يوم</div>
                                                <div className="font-bold text-sm mt-1" style={{ color: "var(--color-primary-action)" }}>{opt.price} د.ل</div>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {form.selectedPackage && form.selectedDuration && (
                                <div className="rounded-xl p-4" style={{ backgroundColor: "var(--color-surface)", border: "1px solid color-mix(in srgb, var(--color-soft-accent) 30%, transparent)" }}>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm" style={{ color: "var(--color-text-secondary)" }}>التكلفة المتوقعة للحملة</span>
                                        <span className="text-2xl font-bold" style={{ color: "var(--color-primary-action)" }}>{getPrice()} د.ل</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {step === 6 && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>المواد الإعلانية</h3>
                            <div className="space-y-3">
                                <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text-primary)" }}>هل لديك مواد إعلانية جاهزة؟</label>
                                <div className="flex gap-3">
                                    {["نعم", "لا"].map(opt => (
                                        <button key={opt} onClick={() => update("hasCreativeAssets", opt)} className="px-6 py-3 rounded-xl border-2 transition-all" style={{
                                            borderColor: form.hasCreativeAssets === opt ? "var(--color-primary-action)" : "var(--color-border)",
                                            backgroundColor: form.hasCreativeAssets === opt ? "var(--color-surface)" : "white",
                                        }}>
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            {form.hasCreativeAssets === "نعم" && (
                                <div className="rounded-xl p-6 border-2 border-dashed text-center" style={{ backgroundColor: "var(--color-surface)", borderColor: "var(--color-soft-accent)" }}>
                                    <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>يمكنك إرفاق الملفات بعد تقديم الطلب</p>
                                </div>
                            )}
                            {form.hasCreativeAssets === "لا" && (
                                <div className="rounded-xl p-4" style={{ backgroundColor: "var(--color-surface)", border: "1px solid color-mix(in srgb, var(--color-soft-accent) 30%, transparent)" }}>
                                    <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>يمكن لفريقنا مساعدتك في إعداد المحتوى اللازم للحملة.</p>
                                </div>
                            )}
                        </div>
                    )}

                    {step === 7 && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>طريقة الدفع</h3>
                            <div className="space-y-3">
                                <label className="block text-sm font-medium mb-2" style={{ color: "var(--color-text-primary)" }}>اختر طريقة الدفع</label>
                                <div className="grid grid-cols-2 gap-3">
                                    {[
                                        { value: "cash", label: "الدفع نقداً" },
                                        { value: "transfer", label: "التحويل المالي" },
                                    ].map(opt => (
                                        <button key={opt.value} onClick={() => update("paymentMethod", opt.value)} className="p-4 rounded-xl border-2 text-center transition-all" style={{
                                            borderColor: form.paymentMethod === opt.value ? "var(--color-primary-action)" : "var(--color-border)",
                                            backgroundColor: form.paymentMethod === opt.value ? "var(--color-surface)" : "white",
                                        }}>
                                            <div className="text-sm font-bold" style={{ color: "var(--color-text-primary)" }}>{opt.label}</div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {form.paymentMethod === "cash" && (
                                <div className="space-y-3">
                                    <label className="block text-sm font-medium" style={{ color: "var(--color-text-primary)" }}>طريقة الدفع النقدي</label>
                                    <div className="flex gap-3">
                                        {["في المكتب", "مندوب"].map(opt => (
                                            <button key={opt} onClick={() => update("preferredBranch", opt)} className="px-6 py-3 rounded-xl border-2 transition-all" style={{
                                                borderColor: form.preferredBranch === opt ? "var(--color-primary-action)" : "var(--color-border)",
                                                backgroundColor: form.preferredBranch === opt ? "var(--color-surface)" : "white",
                                            }}>
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                    {form.preferredBranch === "في المكتب" && (
                                        <div className="rounded-xl p-4" style={{ backgroundColor: "var(--color-surface)", border: "1px solid color-mix(in srgb, var(--color-soft-accent) 30%, transparent)" }}>
                                            <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>الفرع الحالي: {companyInfo.location}</p>
                                        </div>
                                    )}
                                    {form.preferredBranch === "مندوب" && (
                                        <div className="rounded-xl p-4" style={{ backgroundColor: "var(--color-surface)", border: "1px solid color-mix(in srgb, var(--color-soft-accent) 30%, transparent)" }}>
                                            <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>سيتم التنسيق معك لتحديد رسوم التوصيل حسب موقعك.</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {form.paymentMethod === "transfer" && (
                                <div className="space-y-3">
                                    <div className="rounded-xl p-4" style={{ backgroundColor: "var(--color-surface)", border: "1px solid color-mix(in srgb, var(--color-soft-accent) 30%, transparent)" }}>
                                        <p className="text-sm font-medium mb-2" style={{ color: "var(--color-text-primary)" }}>معلومات التحويل:</p>
                                        <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>اسم الحساب: (سيتم توفيره لاحقاً)</p>
                                        <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>رقم الحساب: (سيتم توفيره لاحقاً)</p>
                                        <div className="mt-3 p-3 bg-yellow-50 rounded-lg text-xs text-yellow-800">
                                            يتم إضافة 10% على قيمة الخدمة عند الدفع عن طريق التحويل لتغطية تكاليف التحويل والاستلام النقدي.
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {step === 8 && (
                        <div className="space-y-4">
                            <h3 className="text-xl font-bold" style={{ color: "var(--color-text-primary)" }}>صلاحيات الصفحة</h3>
                            <div className="space-y-3">
                                <label className="block text-sm font-medium" style={{ color: "var(--color-text-primary)" }}>هل تحتاج مساعدة في منحنا صلاحية الوصول إلى صفحتك؟</label>
                                <div className="flex gap-3">
                                    {["نعم", "لا"].map(opt => (
                                        <button key={opt} onClick={() => update("needsAccessHelp", opt)} className="px-6 py-3 rounded-xl border-2 transition-all" style={{
                                            borderColor: form.needsAccessHelp === opt ? "var(--color-primary-action)" : "var(--color-border)",
                                            backgroundColor: form.needsAccessHelp === opt ? "var(--color-surface)" : "white",
                                        }}>
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="rounded-xl p-4" style={{ backgroundColor: "var(--color-surface)", border: "1px solid color-mix(in srgb, var(--color-soft-accent) 30%, transparent)" }}>
                                <p className="text-sm font-medium mb-2" style={{ color: "var(--color-text-primary)" }}>فيديو تعليمي</p>
                                <div className="rounded-lg h-32 flex items-center justify-center" style={{ backgroundColor: "color-mix(in srgb, var(--color-border) 30%, transparent)" }}>
                                    <p className="text-sm" style={{ color: "var(--color-text-secondary)" }}>سيتم إضافة فيديو تعليمي قريباً</p>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <button className="px-4 py-2 text-white rounded-lg text-sm font-medium" style={{ backgroundColor: "var(--color-primary-action)" }}>مشاهدة الشرح</button>
                                <button className="px-4 py-2 rounded-lg text-sm font-medium" style={{ border: "1px solid var(--color-primary-action)", color: "var(--color-primary-action)" }}>تحميل الدليل</button>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between mt-8 pt-6" style={{ borderTop: "1px solid var(--color-border)" }}>
                        <button onClick={prevStep} className={`px-6 py-3 rounded-xl font-medium transition-all ${step === 1 ? "opacity-0 pointer-events-none" : ""}`} style={{
                            border: step > 1 ? "1px solid var(--color-primary-action)" : "none",
                            color: step > 1 ? "var(--color-primary-action)" : "transparent",
                        }}>
                            السابق
                        </button>
                        {step < 8 ? (
                            <button onClick={nextStep} className="px-6 py-3 rounded-xl font-medium transition-all" style={{
                                backgroundColor: canProceed() ? "var(--color-primary-action)" : "#E5E7EB",
                                color: canProceed() ? "white" : "#9CA3AF",
                                cursor: canProceed() ? "pointer" : "not-allowed",
                            }}>
                                التالي
                            </button>
                        ) : (
                            <button onClick={handleSubmit} disabled={submitting} className="px-8 py-3 text-white rounded-xl font-medium transition-all disabled:opacity-50" style={{ backgroundColor: "var(--color-primary-action)" }}>
                                {submitting ? "جاري الإرسال..." : "إرسال الطلب"}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

function Input({ label, value, onChange, type = "text", placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string }) {
    return (
        <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--color-text-primary)" }}>{label}</label>
            <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
                className="w-full px-4 py-3 rounded-xl bg-white outline-none transition-all text-sm"
                style={{ border: "1px solid var(--color-border)" }}
                onFocus={e => e.target.style.borderColor = "var(--color-primary-action)"}
                onBlur={e => e.target.style.borderColor = "var(--color-border)"}
            />
        </div>
    );
}

function Textarea({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
    return (
        <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--color-text-primary)" }}>{label}</label>
            <textarea value={value} onChange={e => onChange(e.target.value)} rows={3}
                className="w-full px-4 py-3 rounded-xl bg-white outline-none transition-all text-sm"
                style={{ border: "1px solid var(--color-border)" }}
                onFocus={e => e.target.style.borderColor = "var(--color-primary-action)"}
                onBlur={e => e.target.style.borderColor = "var(--color-border)"}
            />
        </div>
    );
}

function Select({ label, value, onChange, options, placeholder }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; placeholder?: string }) {
    return (
        <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: "var(--color-text-primary)" }}>{label}</label>
            <select value={value} onChange={e => onChange(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white outline-none transition-all text-sm appearance-none"
                style={{ border: "1px solid var(--color-border)" }}
            >
                <option value="">{placeholder || "اختر..."}</option>
                {options.map((opt, i) => (
                    <option key={i} value={opt.value}>{opt.label}</option>
                ))}
            </select>
        </div>
    );
}