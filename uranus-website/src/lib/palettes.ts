export interface Palette {
    id: string;
    name: string;
    nameEn: string;
    font: string;
    fontUrl: string;
    fontFamily: string;
    colors: {
        primaryDark: string;
        primaryAction: string;
        accent: string;
        softAccent: string;
        background: string;
        textPrimary: string;
        textSecondary: string;
        border: string;
        surface: string;
        success: string;
        warning: string;
    };
    cssVars: Record<string, string>;
}

export const palettes: Palette[] = [
    {
        id: "premium-corporate",
        name: "شركة رسمية",
        nameEn: "Premium Corporate",
        font: "Cairo",
        fontUrl: "https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700;800&display=swap",
        fontFamily: "'Cairo', 'Tajawal', sans-serif",
        colors: {
            primaryDark: "#3D1202",
            primaryAction: "#BA3D03",
            accent: "#E58423",
            softAccent: "#E8C581",
            background: "#FFFDF8",
            textPrimary: "#2D1202",
            textSecondary: "#5A3A2A",
            border: "#E8D5C8",
            surface: "#FFF9F0",
            success: "#2D7D46",
            warning: "#E58423",
        },
        cssVars: {},
    },
    {
        id: "modern-premium",
        name: "عصري فاخر",
        nameEn: "Modern Premium",
        font: "Tajawal",
        fontUrl: "https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&display=swap",
        fontFamily: "'Tajawal', sans-serif",
        colors: {
            primaryDark: "#1F2937",
            primaryAction: "#C2410C",
            accent: "#EA580C",
            softAccent: "#FFF7ED",
            background: "#FFFFFF",
            textPrimary: "#1F2937",
            textSecondary: "#6B7280",
            border: "#E5E7EB",
            surface: "#FFF7ED",
            success: "#059669",
            warning: "#EA580C",
        },
        cssVars: {},
    },
    {
        id: "marketing-energy",
        name: "تسويقي قوي",
        nameEn: "Marketing Energy",
        font: "Noto Kufi Arabic",
        fontUrl: "https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@300;400;500;600;700;800&display=swap",
        fontFamily: "'Noto Kufi Arabic', sans-serif",
        colors: {
            primaryDark: "#111827",
            primaryAction: "#F97316",
            accent: "#F59E0B",
            softAccent: "#FED7AA",
            background: "#FFFFFF",
            textPrimary: "#111827",
            textSecondary: "#4B5563",
            border: "#E5E7EB",
            surface: "#FFF7ED",
            success: "#16A34A",
            warning: "#F97316",
        },
        cssVars: {},
    },
    {
        id: "luxury-gold",
        name: "ذهبي فاخر",
        nameEn: "Luxury Gold",
        font: "Playfair Display",
        fontUrl: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;800&family=Cairo:wght@300;400;500;600;700&display=swap",
        fontFamily: "'Playfair Display', 'Cairo', serif",
        colors: {
            primaryDark: "#18181B",
            primaryAction: "#A16207",
            accent: "#D97706",
            softAccent: "#F5E6C8",
            background: "#FFFBF2",
            textPrimary: "#18181B",
            textSecondary: "#52525B",
            border: "#E4D5B7",
            surface: "#FFFBF2",
            success: "#854D0E",
            warning: "#D97706",
        },
        cssVars: {},
    },
    {
        id: "friendly-business",
        name: "ودود نظيف",
        nameEn: "Friendly Business",
        font: "Rubik",
        fontUrl: "https://fonts.googleapis.com/css2?family=Rubik:wght@300;400;500;600;700;800&display=swap",
        fontFamily: "'Rubik', 'Tajawal', sans-serif",
        colors: {
            primaryDark: "#374151",
            primaryAction: "#F97316",
            accent: "#FB923C",
            softAccent: "#FFF7ED",
            background: "#FFFFFF",
            textPrimary: "#374151",
            textSecondary: "#6B7280",
            border: "#E5E7EB",
            surface: "#FFF7ED",
            success: "#059669",
            warning: "#F97316",
        },
        cssVars: {},
    },
];

export const defaultPalette = palettes[1]; // Modern Premium Orange