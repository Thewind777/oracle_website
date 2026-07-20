import { z } from 'zod'

export const campaignFormSchema = z.object({
  businessName: z.string().min(2, 'اسم النشاط التجاري مطلوب'),
  ownerName: z.string().min(2, 'اسم صاحب النشاط مطلوب'),
  phone: z.string().min(8, 'رقم هاتف صالح مطلوب'),
  facebookLink: z.string().optional(),
  materialLink: z.string().optional(),
  businessType: z.string().min(1, 'نوع النشاط مطلوب'),
  city: z.string().min(1, 'المدينة مطلوبة'),
  description: z.string().min(10, 'وصف مختصر مطلوب (10 أحرف على الأقل)'),
  targetAudience: z.string().optional(),
  campaignDuration: z.string().regex(/^\d+$/, 'مدة الحملة مطلوبة'),
  goal: z.enum(['inquiries', 'visits', 'connecting']),
  budget: z.string().min(1, 'الميزانية المتوقعة مطلوبة'),
  package: z.enum(['bronze', 'gold', 'diamond']),
  pageStatus: z.enum(['has_contract', 'no_contract', 'unknown']),
  paymentMethod: z.enum(['bank', 'cash_driver']),
})

export type CampaignFormData = z.infer<typeof campaignFormSchema>

export interface Service {
  id: string
  title: string
  description: string
  icon: string
}

export interface TimelineStep {
  number: string
  title: string
  description: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface SuccessStory {
  id: string
  name: string
  type: string
  result: string
  image: string
}

export interface TrustItem {
  text: string
}
