export type PackageType = 'bronze' | 'gold' | 'diamond'
export type GoalType = 'inquiries' | 'visits' | 'connecting'

export interface PackageInfo {
  id: PackageType
  name: string
  color: string
  prices: Record<number, number>
  durations: number[]
  features: string[]
  popular?: boolean
}

export const packages: PackageInfo[] = [
  {
    id: 'bronze',
    name: 'الباقة البرونزية',
    color: '#3f3f3f',
    prices: { 7: 85, 10: 130, 15: 180, 20: 255, 30: 350 },
    durations: [7, 10, 15, 20, 30],
    features: [
      'إعلان ممول واحد',
      'تصميم جرافيكي واحد',
      'تقرير أداء أساسي',
      'دعم عبر واتساب',
    ],
  },
  {
    id: 'gold',
    name: 'الباقة الذهبية',
    color: '#ff6b00',
    prices: { 3: 80, 7: 135, 10: 250, 15: 350, 20: 500, 30: 650 },
    durations: [3, 7, 10, 15, 20, 30],
    features: [
      '3 إعلانات ممولة',
      '3 تصاميم جرافيكية',
      'كتابة محتوى للإعلانات',
      'تقرير أداء مفصل',
      'دعم مباشر عبر واتساب',
      'استشارة تسويقية',
    ],
    popular: true,
  },
  {
    id: 'diamond',
    name: 'الباقة الماسية',
    color: '#1a1a1a',
    prices: { 3: 135, 7: 250, 10: 335, 20: 850, 30: 1200 },
    durations: [3, 7, 10, 20, 30],
    features: [
      '7 إعلانات ممولة',
      '7 تصاميم جرافيكية',
      'كتابة محتوى احترافية',
      'تصوير دعائي للمنتجات',
      'تقارير أداء أسبوعية',
      'دعم م priority عبر واتساب',
      'استشارات تسويقية شهرية',
    ],
  },
]

export const goalLabels: Record<GoalType, string> = {
  inquiries: 'زيادة الاستفسارات',
  visits: 'زيارة المزيد من الزوار',
  connecting: 'تواصل وتفاعل مع المنشورات',
}

export const paymentMethodLabels: Record<string, string> = {
  bank: 'تحويل بنكي',
  cash_driver: 'كاش عبر سائق',
}

export const pageStatusLabels: Record<string, string> = {
  has_contract: 'نعم يوجد عقد',
  no_contract: 'لا يوجد عقد',
  unknown: 'لا أعرف',
}

export const businessTypes = [
  'مطعم',
  'متجر ملابس',
  'متجر إلكترونيات',
  'صالون تجميل',
  'صالة رياضية',
  'صيدلية',
  'مكتب عقارات',
  'مقدم خدمات',
  'أخرى',
]

export const libyanCities = [
  'طرابلس',
  'بنغازي',
  'مصراتة',
  'الزاوية',
  'سبها',
  'البيضاء',
  'درنة',
  'سرت',
  'الخمس',
  'زليتن',
  'غدامس',
  'تاورغاء',
  'المرج',
  'أجدابيا',
  'الزنتان',
  'غريان',
  'يفرن',
  'الكفرة',
  'هون',
  'سبها',
  'أخرى',
]

export const budgetRanges = [
  'أقل من 100 د.ل',
  '100 - 300 د.ل',
  '300 - 500 د.ل',
  '500 - 1000 د.ل',
  'أكثر من 1000 د.ل',
]

export function calculatePrice(
  packageType: PackageType,
  duration: number
): number | null {
  const pkg = packages.find((p) => p.id === packageType)
  if (!pkg) return null
  return pkg.prices[duration] ?? null
}
