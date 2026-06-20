"use client";

import { companyInfo } from "@/lib/data";

export default function Contact() {
    return (
        <section id="contact" className="py-16 md:py-24" style={{ backgroundColor: "var(--color-surface)" }}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "var(--color-text-primary)" }}>تواصل معنا</h2>
                    <p className="text-lg" style={{ color: "var(--color-text-secondary)" }}>
                        فريقنا جاهز للإجابة على جميع استفساراتك
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    <div className="space-y-6">
                        {[
                            { label: "الهاتف", value: companyInfo.phone, href: `tel:+218${companyInfo.phone}`, icon: "phone" },
                            { label: "واتساب", value: "0923332345", href: companyInfo.whatsapp, icon: "chat" },
                            { label: "البريد الإلكتروني", value: companyInfo.email, href: `mailto:${companyInfo.email}`, icon: "mail" },
                            { label: "الموقع", value: companyInfo.location, icon: "location" },
                        ].map((item, i) => {
                            const paths = {
                                phone: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
                                chat: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
                                mail: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                                location: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z",
                            };
                            return (
                                <div key={i} className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: "color-mix(in srgb, var(--color-primary-action) 10%, transparent)" }}>
                                        <svg className="w-5 h-5" style={{ color: "var(--color-primary-action)" }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={paths[item.icon as keyof typeof paths]} />
                                        </svg>
                                    </div>
                                    <div>
                                        <div className="text-sm" style={{ color: "var(--color-text-secondary)" }}>{item.label}</div>
                                        {item.href ? (
                                            <a href={item.href} target="_blank" rel="noopener noreferrer" className="font-medium transition-colors" style={{ color: "var(--color-text-primary)" }}>
                                                {item.value}
                                            </a>
                                        ) : (
                                            <div className="font-medium" style={{ color: "var(--color-text-primary)" }}>{item.value}</div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}

                        <a
                            href={companyInfo.facebook}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-3 p-4 rounded-xl transition-colors"
                            style={{ backgroundColor: "color-mix(in srgb, #1877F2 5%, transparent)", border: "1px solid color-mix(in srgb, #1877F2 20%, transparent)" }}
                        >
                            <svg className="w-6 h-6 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M9.198 21.5h4v-8.01h3.604l.396-3.98h-4V7.5a1 1 0 011-1h3v-4h-3a5 5 0 00-5 5v2.01h-2l-.396 3.98h2.396v8.01z" />
                            </svg>
                            <span className="font-medium" style={{ color: "var(--color-text-primary)" }}>تابعنا على فيسبوك</span>
                        </a>
                    </div>

                    <div className="bg-white rounded-2xl p-6" style={{ border: "1px solid var(--color-border)" }}>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13717.5!2d13.0667742!3d32.8334018!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13a8e90072f85aad%3A0xad25c5be88b2e852!2z2KfZhNix2YrYp9i52YjYr9mKINmF2YjZhNmK2KfYqti5INmF2YjZhNmK2KfYqti5INin2YTYs9mK2KfYudiM!5e0!3m2!1sen!2sly!4v1"
                            width="100%"
                            height="250"
                            style={{ border: 0, borderRadius: "12px" }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="موقع أورانوس"
                        />
                        <div className="mt-4 text-center text-sm" style={{ color: "var(--color-text-secondary)" }}>
                            {companyInfo.location}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}