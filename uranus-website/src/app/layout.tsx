import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/lib/ThemeContext";
import PaletteSwitcher from "@/components/PaletteSwitcher";

export const metadata: Metadata = {
  title: "أورانوس للخدمات الإلكترونية | إعلانات فيسبوك الممولة في ليبيا",
  description: "نساعد الشركات والمتاجر الليبية على زيادة الوصول والتفاعل والحصول على المزيد من العملاء من خلال حملات إعلانية ممولة مدروسة على فيسبوك.",
  keywords: "إعلانات فيسبوك, إعلانات ممولة, تسويق إلكتروني, ليبيا, أورانوس, دعاية وإعلان",
  openGraph: {
    title: "أورانوس للخدمات الإلكترونية",
    description: "حملات إعلانية ممولة على فيسبوك في ليبيا",
    locale: "ar_LY",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&family=Cairo:wght@300;400;500;600;700;800&family=Noto+Kufi+Arabic:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;500;600;700;800&family=Rubik:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <ThemeProvider>
          {children}
          <PaletteSwitcher />
        </ThemeProvider>
      </body>
    </html>
  );
}