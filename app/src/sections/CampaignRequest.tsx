import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Send, HelpCircle, ExternalLink } from 'lucide-react'
import { campaignFormSchema, type CampaignFormData } from '@/types'
import { businessTypes, libyanCities, budgetRanges, goalLabels, paymentMethodLabels, pageStatusLabels } from '@/lib/pricing'
import { getWhatsAppLink } from '@/lib/utils'

// === CONFIGURATION ===
const WHATSAPP_PHONE = '2180923332345'
const ACCOUNT_LINK = 'https://www.facebook.com/share/1Byf2UmET9/?mibextid=wwXIfr'

export function CampaignRequest() {
  const [selectedGoal, setSelectedGoal] = useState<string>('inquiries')
  const [selectedPackage, setSelectedPackage] = useState<string>('gold')

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CampaignFormData>({
    resolver: zodResolver(campaignFormSchema),
    defaultValues: {
      goal: 'inquiries',
      package: 'gold',
    },
  })

  const watchedPayment = watch('paymentMethod')
  const watchedBudget = watch('budget')

  const packageLabels: Record<string, string> = {
    bronze: 'برونزية',
    gold: 'ذهبية',
    diamond: 'ماسية',
  }

  // Calculate fee (15%)
  const calculateTotal = (budget: string): string | null => {
    const match = budget.match(/(\d+[.,]?\d*)/)
    if (!match) return null
    const num = parseFloat(match[1].replace(',', ''))
    if (isNaN(num)) return null
    const fee = Math.round(num * 0.15)
    const total = num + fee
    return `${num.toLocaleString('ar-LY')} + ${fee.toLocaleString('ar-LY')} (15%) = ${total.toLocaleString('ar-LY')} د.ل`
  }

  const buildWaMessage = (data: CampaignFormData) => {
    return (
      `🚀 طلب حملة إعلانية جديدة من أورانوس\n` +
      `\n` +
      `📌 الاسم التجاري: ${data.businessName}\n` +
      `👤 صاحب النشاط: ${data.ownerName}\n` +
      `📞 الهاتف: ${data.phone}\n` +
      `🔗 صفحة فيسبوك: ${data.facebookLink || '—'}\n` +
      `📎 رابط المادة الدعائية: ${data.materialLink || '—'}\n` +
      `🏪 نوع النشاط: ${data.businessType}\n` +
      `📍 المدينة: ${data.city}\n` +
      `📝 وصف المنتج/الخدمة: ${data.description}\n` +
      `👥 الجمهور المستهدف: ${data.targetAudience || '—'}\n` +
      `🎯 الهدف: ${goalLabels[data.goal]}\n` +
      `📆 المدة: ${data.campaignDuration} يوم\n` +
      `💰 الميزانية: ${data.budget}\n` +
      `📦 الباقة: ${packageLabels[data.package]}\n` +
      `📋 حالة العقد: ${pageStatusLabels[data.pageStatus]}\n` +
      `💳 طريقة الدفع: ${paymentMethodLabels[data.paymentMethod]}`
    )
  }

  const onSubmit = async (data: CampaignFormData) => {
    const waMessage = buildWaMessage(data)
    const waUrl = getWhatsAppLink(WHATSAPP_PHONE, waMessage)
    window.location.href = waUrl
  }

  return (
    <section id="campaign-request" className="py-16 md:py-24 bg-uranus-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            اطلب حملتك الإعلانية
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto">
            يمكنك إرسال رسالة مباشرة عبر واتساب أو تعبئة النموذج التالي لتسريع بدء الحملة.
          </p>
          <p className="text-uranus-orange text-sm mt-2 italic">
            عند تعبئة النموذج نحصل على كل المعلومات المطلوبة مسبقًا مما يساعدنا على إعداد حملتك بشكل أسرع.
          </p>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="border border-uranus-gray/30 rounded-sm p-6 md:p-8 bg-uranus-dark/50"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* ====== BUSINESS INFO (2-COL GRID) ====== */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  اسم النشاط التجاري <span className="text-uranus-orange">*</span>
                </label>
                <input
                  {...register('businessName')}
                  className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-transparent text-white placeholder-white/30 focus:border-uranus-orange focus:outline-none transition-colors"
                  placeholder="مثال: مطعم الشام"
                />
                {errors.businessName && (
                  <p className="text-red-400 text-xs mt-1">{errors.businessName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  اسم صاحب النشاط <span className="text-uranus-orange">*</span>
                </label>
                <input
                  {...register('ownerName')}
                  className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-transparent text-white placeholder-white/30 focus:border-uranus-orange focus:outline-none transition-colors"
                  placeholder="الاسم الكامل"
                />
                {errors.ownerName && (
                  <p className="text-red-400 text-xs mt-1">{errors.ownerName.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  رقم الهاتف <span className="text-uranus-orange">*</span>
                </label>
                <input
                  {...register('phone')}
                  type="tel"
                  className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-transparent text-white placeholder-white/30 focus:border-uranus-orange focus:outline-none transition-colors"
                  placeholder="09xxxxxxxx"
                />
                {errors.phone && (
                  <p className="text-red-400 text-xs mt-1">{errors.phone.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  رابط صفحة فيسبوك
                </label>
                <input
                  {...register('facebookLink')}
                  type="url"
                  className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-transparent text-white placeholder-white/30 focus:border-uranus-orange focus:outline-none transition-colors"
                  placeholder="https://facebook.com/..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  رابط أو صورة المادة الدعائية
                </label>
                <input
                  {...register('materialLink')}
                  type="url"
                  className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-transparent text-white placeholder-white/30 focus:border-uranus-orange focus:outline-none transition-colors"
                  placeholder="رابط المنشور أو صورة المادة"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  نوع النشاط <span className="text-uranus-orange">*</span>
                </label>
                <select
                  {...register('businessType')}
                  className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-uranus-dark text-white focus:border-uranus-orange focus:outline-none transition-colors"
                >
                  <option value="">اختر نوع النشاط</option>
                  {businessTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
                {errors.businessType && (
                  <p className="text-red-400 text-xs mt-1">{errors.businessType.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  المدينة <span className="text-uranus-orange">*</span>
                </label>
                <select
                  {...register('city')}
                  className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-uranus-dark text-white focus:border-uranus-orange focus:outline-none transition-colors"
                >
                  <option value="">اختر المدينة</option>
                  {libyanCities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
                {errors.city && (
                  <p className="text-red-400 text-xs mt-1">{errors.city.message}</p>
                )}
              </div>

              {/* Campaign Duration */}
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  مدة الحملة (أيام) <span className="text-uranus-orange">*</span>
                </label>
                <input
                  {...register('campaignDuration')}
                  type="number"
                  min={1}
                  max={60}
                  className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-transparent text-white placeholder-white/30 focus:border-uranus-orange focus:outline-none transition-colors"
                  placeholder="مثال: 7"
                />
                {errors.campaignDuration && (
                  <p className="text-red-400 text-xs mt-1">{errors.campaignDuration.message}</p>
                )}
              </div>
            </div>

            {/* ====== DESCRIPTION & TARGET ====== */}
            <div>
              <label className="block text-sm font-medium text-white mb-1.5">
                وصف مختصر للخدمة أو المنتج <span className="text-uranus-orange">*</span>
              </label>
              <textarea
                {...register('description')}
                rows={3}
                className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-transparent text-white placeholder-white/30 focus:border-uranus-orange focus:outline-none transition-colors resize-none"
                placeholder="صف منتجك أو خدمتك باختصار..."
              />
              {errors.description && (
                <p className="text-red-400 text-xs mt-1">{errors.description.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-white mb-1.5">
                الجمهور المستهدف
              </label>
              <textarea
                {...register('targetAudience')}
                rows={3}
                className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-transparent text-white placeholder-white/30 focus:border-uranus-orange focus:outline-none transition-colors resize-none"
                placeholder="مثال: رجال ونساء 25-45 سنة، سكان طرابلس، مهتمون بالتجميل"
              />
            </div>

            {/* ====== GOAL ====== */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                الهدف من الحملة <span className="text-uranus-orange">*</span>
              </label>
              <p className="text-white/50 text-xs mb-3">
                💡 ملاحظة: كل 1$ ≈ 1000 مشاهدة تقريباً
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {Object.entries(goalLabels).map(([key, label]) => (
                  <label
                    key={key}
                    className={`flex items-center justify-center gap-2 px-3 py-3 rounded-sm cursor-pointer transition-all duration-200 text-sm ${
                      selectedGoal === key
                        ? 'bg-uranus-orange text-white'
                        : 'bg-uranus-gray/20 text-white/70 hover:bg-uranus-orange/20'
                    }`}
                  >
                    <input
                      type="radio"
                      {...register('goal')}
                      value={key}
                      checked={selectedGoal === key}
                      onChange={() => setSelectedGoal(key)}
                      className="sr-only"
                    />
                    <span className="text-sm font-medium">{label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* ====== BUDGET & PACKAGE ====== */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  الميزانية المتوقعة <span className="text-uranus-orange">*</span>
                </label>
                <select
                  {...register('budget')}
                  className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-uranus-dark text-white focus:border-uranus-orange focus:outline-none transition-colors"
                >
                  <option value="">اختر الميزانية</option>
                  {budgetRanges.map((range) => (
                    <option key={range} value={range}>{range}</option>
                  ))}
                </select>
                {errors.budget && (
                  <p className="text-red-400 text-xs mt-1">{errors.budget.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  الباقة المطلوبة <span className="text-uranus-orange">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['bronze', 'gold', 'diamond'] as const).map((pkg) => (
                    <label
                      key={pkg}
                      className={`flex items-center justify-center px-2 py-2.5 rounded-sm cursor-pointer transition-all duration-200 text-sm ${
                        selectedPackage === pkg
                          ? 'bg-uranus-orange text-white'
                          : 'bg-uranus-gray/20 text-white/70 hover:bg-uranus-orange/20'
                      }`}
                    >
                      <input
                        type="radio"
                        {...register('package')}
                        value={pkg}
                        checked={selectedPackage === pkg}
                        onChange={() => setSelectedPackage(pkg)}
                        className="sr-only"
                      />
                      {pkg === 'bronze' ? 'برونزية' : pkg === 'gold' ? 'ذهبية' : 'ماسية'}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* ====== PAGE STATUS ====== */}
            <div className="border border-uranus-orange/20 rounded-sm p-4 bg-uranus-orange/5">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  📋 حالة الصفحة <span className="text-uranus-orange">*</span>
                </label>
                <p className="text-white/50 text-xs mb-3">
                  هل تملك الصفحة عقد إعلانات ممولة مع فيسبوك؟
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {Object.entries(pageStatusLabels).map(([key, label]) => (
                    <label
                      key={key}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-sm cursor-pointer transition-all duration-200 bg-uranus-gray/20 text-white/70 hover:bg-uranus-orange/20 has-[:checked]:bg-uranus-orange has-[:checked]:text-white"
                    >
                      <input
                        type="radio"
                        {...register('pageStatus')}
                        value={key}
                        className="sr-only"
                      />
                      <span className="text-sm">{label}</span>
                    </label>
                  ))}
                </div>
                {errors.pageStatus && (
                  <p className="text-red-400 text-xs mt-1">{errors.pageStatus.message}</p>
                )}
              </div>
            </div>

            {/* ====== PAYMENT METHOD ====== */}
            <div className="border border-uranus-orange/20 rounded-sm p-4 bg-uranus-orange/5">
              <div>
                <label className="block text-sm font-medium text-white mb-2">
                  💳 طريقة الدفع <span className="text-uranus-orange">*</span>
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {Object.entries(paymentMethodLabels).map(([key, label]) => (
                    <label
                      key={key}
                      className="flex items-center gap-2 px-3 py-2.5 rounded-sm cursor-pointer transition-all duration-200 bg-uranus-gray/20 text-white/70 hover:bg-uranus-orange/20 has-[:checked]:bg-uranus-orange has-[:checked]:text-white"
                    >
                      <input
                                              type="radio"
                                              {...register('paymentMethod')}
                                              value={key}
                                              className="sr-only"
                                            />
                      <span className="text-sm">{label}</span>
                    </label>
                  ))}
                </div>
                {errors.paymentMethod && (
                  <p className="text-red-400 text-xs mt-1">{errors.paymentMethod.message}</p>
                )}
              </div>

              {/* Receipt / notices — shown based on selected payment */}
              {watchedPayment === 'bank' && watchedBudget && (
                <div className="mt-3 p-3 bg-uranus-dark/50 border border-uranus-orange/20 rounded-sm">
                  <p className="text-white/90 text-sm font-medium mb-1">
                    🧾 إيصال الدفع المقترح:
                  </p>
                  <p className="text-uranus-orange text-base font-bold" dir="ltr">
                    {calculateTotal(watchedBudget) || watchedBudget}
                  </p>
                  <p className="text-white/50 text-xs mt-1">
                    * يشمل 15% رسوم تحويل بنكي
                  </p>
                </div>
              )}

              {watchedPayment === 'cash_driver' && (
                <div className="mt-3 p-3 bg-yellow-900/20 border border-yellow-600/30 rounded-sm">
                  <p className="text-yellow-400 text-sm">
                    ⚠️ إذا كنت ستدفع عبر التوصيل، لا تدفع أي مبلغ إلا بعد أن يقدم لك السائق الإيصال الرسمي للدفع. تأكد من مراجعة الإيصال جيداً للتأكد من صحته.
                  </p>
                </div>
              )}
            </div>

            {/* ====== HOW TO ADD SOMEONE TO YOUR PAGE ====== */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-uranus-gray/30 rounded-sm p-4 bg-uranus-dark/30"
            >
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-uranus-orange shrink-0 mt-0.5" />
                <div>
                  <p className="text-white text-sm font-medium mb-1">
                    تحتاج إضافة فريق أورانوس لإدارة صفحتك؟
                  </p>
                  <p className="text-white/60 text-xs leading-relaxed mb-2">
                    أضف الحساب التالي كمسؤول في صفحتك ليتمكن فريقنا من بدء العمل على حملتك فوراً:
                  </p>
                  <div className="bg-uranus-dark rounded-sm p-2.5 border border-uranus-gray/30 space-y-1">
                    <p className="text-white/80 text-xs">
                      🆔 <span className="text-uranus-orange font-mono">61581750503326</span>
                    </p>
                    <a
                      href={ACCOUNT_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-uranus-orange text-xs hover:underline flex items-center gap-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      {ACCOUNT_LINK}
                    </a>
                  </div>
                  <p className="text-white/50 text-xs mt-2">
                    شاهد الفيديو أعلاه لمعرفة طريقة إضافة شخص جديد إلى الصفحة خطوة بخطوة.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* ====== SUBMIT ====== */}
            <button
              type="submit"
              className="w-full bg-gradient-to-l from-uranus-orange to-uranus-dark text-white py-4 rounded-sm font-bold text-lg hover:shadow-orange-glow-lg transition-all duration-300 hover:scale-[1.01] flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              إرسال طلب الحملة
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}