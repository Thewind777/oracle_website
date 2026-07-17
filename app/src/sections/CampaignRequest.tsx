import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Send, Check, Loader2 } from 'lucide-react'
import { campaignFormSchema, type CampaignFormData } from '@/types'
import { businessTypes, libyanCities, budgetRanges, goalLabels, paymentMethodLabels } from '@/lib/pricing'
import { getWhatsAppLink } from '@/lib/utils'

// === CONFIGURATION ===
// Replace CLOUDFLARE_WORKER_URL with your actual Cloudflare Worker URL
const CLOUDFLARE_WORKER_URL = 'https://your-worker.your-subdomain.workers.dev'
const WHATSAPP_PHONE = '2180923332345'

export function CampaignRequest() {
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [selectedGoal, setSelectedGoal] = useState<string>('messages')
  const [selectedPackage, setSelectedPackage] = useState<string>('gold')

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CampaignFormData>({
    resolver: zodResolver(campaignFormSchema),
    defaultValues: {
      goal: 'messages',
      package: 'gold',
    },
  })

  const packageLabels: Record<string, string> = {
    bronze: 'برونزية',
    gold: 'ذهبية',
    diamond: 'ماسية',
  }

  const buildWaMessage = (data: CampaignFormData) => {
    return (
      `🚀 طلب حملة إعلانية جديدة من أورانوس\n` +
      `\n` +
      `📌 الاسم التجاري: ${data.businessName}\n` +
      `👤 صاحب النشاط: ${data.ownerName}\n` +
      `📞 الهاتف: ${data.phone}\n` +
      `🔗 صفحة فيسبوك: ${data.facebookLink || '—'}\n` +
      `📎 رابط المنشور: ${data.facebookPostUrl || '—'}\n` +
      `🏪 نوع النشاط: ${data.businessType}\n` +
      `📍 المدينة: ${data.city}\n` +
      `📝 وصف المنتج/الخدمة: ${data.description}\n` +
      `👥 الجمهور المستهدف: ${data.targetAudience || '—'}\n` +
      `🎯 الهدف: ${goalLabels[data.goal]}\n` +
      `📆 المدة: ${data.campaignDuration} يوم\n` +
      `💰 الميزانية: ${data.budget}\n` +
      `📦 الباقة: ${packageLabels[data.package]}\n` +
      `💳 طريقة الدفع: ${paymentMethodLabels[data.paymentMethod]}`
    )
  }

  const onSubmit = async (data: CampaignFormData) => {
    setSubmitting(true)

    try {
      // 1. Send data to Cloudflare Worker — Google Sheets
      const response = await fetch(CLOUDFLARE_WORKER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (!response.ok) {
        throw new Error('فشل إرسال النموذج')
      }

      // 2. Build WhatsApp message in Arabic
      const waMessage = buildWaMessage(data)
      const waUrl = getWhatsAppLink(WHATSAPP_PHONE, waMessage)

      // 3. Show success, then redirect to WhatsApp
      setSubmitted(true)
      setSubmitting(false)

      setTimeout(() => {
        window.location.href = waUrl
      }, 1500)
    } catch (err) {
      console.error('Error submitting form:', err)
      setSubmitting(false)

      // Fallback: redirect directly to WhatsApp with the pre-filled message
      const waMessage = buildWaMessage(data)
      const waUrl = getWhatsAppLink(WHATSAPP_PHONE, waMessage)
      window.location.href = waUrl
    }
  }

  if (submitted) {
    return (
      <section id="campaign-request" className="py-16 md:py-24 bg-uranus-dark">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-uranus-dark border border-uranus-orange/30 rounded-sm p-12"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-uranus-orange/20 flex items-center justify-center">
              <Check className="w-10 h-10 text-uranus-orange" />
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              تم إرسال طلبك بنجاح!
            </h3>
            <p className="text-white/70 text-lg">
              سيتم توجيهك إلى واتساب لإرسال الطلب...
            </p>
          </motion.div>
        </div>
      </section>
    )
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Business Name */}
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

              {/* Owner Name */}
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

              {/* Phone */}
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

              {/* Facebook Page Link */}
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

              {/* Facebook Post URL */}
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  رابط المنشور المراد الترويج له
                </label>
                <input
                  {...register('facebookPostUrl')}
                  type="url"
                  className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-transparent text-white placeholder-white/30 focus:border-uranus-orange focus:outline-none transition-colors"
                  placeholder="https://facebook.com/post/..."
                />
              </div>

              {/* Business Type */}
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
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
                {errors.businessType && (
                  <p className="text-red-400 text-xs mt-1">{errors.businessType.message}</p>
                )}
              </div>

              {/* City */}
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
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
                {errors.city && (
                  <p className="text-red-400 text-xs mt-1">{errors.city.message}</p>
                )}
              </div>
            </div>

            {/* Description — what the product/service is */}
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

            {/* Target Audience */}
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

            {/* Goal */}
            <div>
              <label className="block text-sm font-medium text-white mb-2">
                الهدف من الحملة <span className="text-uranus-orange">*</span>
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                {Object.entries(goalLabels).map(([key, label]) => (
                  <label
                    key={key}
                    className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-sm cursor-pointer transition-all duration-200 ${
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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

              {/* Budget */}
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
                    <option key={range} value={range}>
                      {range}
                    </option>
                  ))}
                </select>
                {errors.budget && (
                  <p className="text-red-400 text-xs mt-1">{errors.budget.message}</p>
                )}
              </div>

              {/* Package */}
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

              {/* Payment Method */}
              <div>
                <label className="block text-sm font-medium text-white mb-1.5">
                  طريقة الدفع <span className="text-uranus-orange">*</span>
                </label>
                <select
                  {...register('paymentMethod')}
                  className="w-full px-4 py-3 border-2 border-uranus-gray/40 rounded-sm bg-uranus-dark text-white focus:border-uranus-orange focus:outline-none transition-colors"
                >
                  <option value="">اختر طريقة الدفع</option>
                  <option value="bank">تحويل بنكي</option>
                  <option value="cash_driver">كاش عبر سائق</option>
                  <option value="in_person">دفع حضوري</option>
                </select>
                {errors.paymentMethod && (
                  <p className="text-red-400 text-xs mt-1">{errors.paymentMethod.message}</p>
                )}
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-gradient-to-l from-uranus-orange to-uranus-dark text-white py-4 rounded-sm font-bold text-lg hover:shadow-orange-glow-lg transition-all duration-300 hover:scale-[1.01] flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  جاري الإرسال...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  إرسال طلب الحملة
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}